/* ==========================================================================
   VIEWER 3D TEMPS RÉEL — THREE.JS
   ========================================================================== */

class Scorpdye3DViewer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0c10);
    this.scene.fog = new THREE.FogExp2(0x0c0c10, 0.06);

    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 360;

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.camera.position.set(3.4, 2.3, 4.2);
    this.camera.lookAt(0, 0.8, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    this.scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 8, 5);
    this.scene.add(keyLight);

    const rimRedLight = new THREE.PointLight(0xe62e2d, 3.5, 15);
    rimRedLight.position.set(-3, 2.5, -2.5);
    this.scene.add(rimRedLight);

    const fillCoolLight = new THREE.DirectionalLight(0x60a5fa, 0.7);
    fillCoolLight.position.set(-5, 2, 4);
    this.scene.add(fillCoolLight);

    const gridHelper = new THREE.GridHelper(10, 20, 0xe62e2d, 0x22222a);
    this.scene.add(gridHelper);

    const baseGeo = new THREE.CylinderGeometry(1.6, 1.75, 0.12, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x18181f,
      metalness: 0.8,
      roughness: 0.35
    });
    const pedestal = new THREE.Mesh(baseGeo, baseMat);
    pedestal.position.y = 0.06;
    this.scene.add(pedestal);

    this.modelGroup = new THREE.Group();
    this.scene.add(this.modelGroup);

    this.wireframeMode = false;
    this.autoRotate = true;
    this.isDragging = false;
    this.prevMouse = { x: 0, y: 0 };
    this.targetRotY = 0.4;
    this.targetRotX = 0.0;
    this.zoomDist = 5.4;

    this.buildProceduralMech();
    this.bindEvents();
    this.animate();
  }

  buildProceduralMech() {
    this.clearModel();

    const yellowArmor = new THREE.MeshStandardMaterial({
      color: 0xbc9031,
      metalness: 0.55,
      roughness: 0.38
    });
    const darkSteel = new THREE.MeshStandardMaterial({
      color: 0x1f2026,
      metalness: 0.85,
      roughness: 0.3
    });
    const emissiveEye = new THREE.MeshStandardMaterial({
      color: 0xff3b3a,
      emissive: 0xe62e2d,
      emissiveIntensity: 2.2
    });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 1.25), yellowArmor);
    torso.position.y = 1.25;
    this.modelGroup.add(torso);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 1.05), darkSteel);
    hood.position.set(0, 1.82, -0.05);
    this.modelGroup.add(hood);

    const eyeRing = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.15, 16), darkSteel);
    eyeRing.rotation.x = Math.PI / 2;
    eyeRing.position.set(0, 1.32, 0.65);
    this.modelGroup.add(eyeRing);

    const eyeCore = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.17, 16), emissiveEye);
    eyeCore.rotation.x = Math.PI / 2;
    eyeCore.position.set(0, 1.32, 0.66);
    this.modelGroup.add(eyeCore);

    const legCoords = [
      [-0.75, 0.7, 0.65, -0.45, 0.45],
      [0.75, 0.7, 0.65, 0.45, 0.45],
      [-0.75, 0.7, -0.65, -0.45, -0.45],
      [0.75, 0.7, -0.65, 0.45, -0.45]
    ];

    legCoords.forEach(([x, y, z, rotZ, rotX]) => {
      const upperLeg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 0.28), yellowArmor);
      upperLeg.position.set(x, y + 0.15, z);
      upperLeg.rotation.z = rotZ;
      upperLeg.rotation.x = rotX * 0.5;
      this.modelGroup.add(upperLeg);

      const lowerLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.75, 0.22), darkSteel);
      lowerLeg.position.set(x * 1.35, 0.42, z * 1.35);
      this.modelGroup.add(lowerLeg);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.38), yellowArmor);
      foot.position.set(x * 1.35, 0.14, z * 1.35);
      this.modelGroup.add(foot);
    });

    const shoulderL = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 12), darkSteel);
    shoulderL.position.set(-0.78, 1.45, 0);
    this.modelGroup.add(shoulderL);

    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.22, 0.24), yellowArmor);
    armL.position.set(-1.15, 1.35, 0.15);
    armL.rotation.y = 0.25;
    this.modelGroup.add(armL);

    const claw1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 0.12), emissiveEye);
    claw1.position.set(-1.6, 1.42, 0.28);
    claw1.rotation.z = 0.35;
    this.modelGroup.add(claw1);

    const claw2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 0.12), darkSteel);
    claw2.position.set(-1.6, 1.24, 0.28);
    claw2.rotation.z = -0.35;
    this.modelGroup.add(claw2);

    const shoulderR = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 12), darkSteel);
    shoulderR.position.set(0.78, 1.45, 0);
    this.modelGroup.add(shoulderR);

    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.22, 0.24), yellowArmor);
    armR.position.set(1.15, 1.35, 0.15);
    armR.rotation.y = -0.25;
    this.modelGroup.add(armR);

    this.applyWireframeState();
  }

  buildProceduralWeapon() {
    this.clearModel();

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.85,
      roughness: 0.25
    });
    const gripMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      metalness: 0.2,
      roughness: 0.8
    });
    const sightRed = new THREE.MeshStandardMaterial({
      color: 0xff2a2a,
      emissive: 0xe62e2d,
      emissiveIntensity: 2.0
    });

    const slide = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 2.1), chromeMat);
    slide.position.set(0, 1.45, 0.1);
    this.modelGroup.add(slide);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.25, 16), gripMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 1.5, 0.15);
    this.modelGroup.add(barrel);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 1.95), chromeMat);
    frame.position.set(0, 1.2, 0.05);
    this.modelGroup.add(frame);

    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.05, 0.55), gripMat);
    grip.position.set(0, 0.72, -0.58);
    grip.rotation.x = -0.24;
    this.modelGroup.add(grip);

    const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.12), sightRed);
    frontSight.position.set(0, 1.66, 1.02);
    this.modelGroup.add(frontSight);

    this.applyWireframeState();
  }

  clearModel() {
    while (this.modelGroup.children.length > 0) {
      this.modelGroup.remove(this.modelGroup.children[0]);
    }
  }

  toggleWireframe() {
    this.wireframeMode = !this.wireframeMode;
    this.applyWireframeState();
    return this.wireframeMode;
  }

  applyWireframeState() {
    this.modelGroup.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.wireframe = this.wireframeMode;
      }
    });
  }

  toggleRotate() {
    this.autoRotate = !this.autoRotate;
    return this.autoRotate;
  }

  resetCamera() {
    this.targetRotY = 0.4;
    this.targetRotX = 0.0;
    this.zoomDist = 5.4;
  }

  bindEvents() {
    const dom = this.renderer.domElement;

    dom.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.prevMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.prevMouse.x;
      const dy = e.clientY - this.prevMouse.y;
      this.targetRotY += dx * 0.01;
      this.targetRotX = Math.max(-0.6, Math.min(0.6, this.targetRotX + dy * 0.008));
      this.prevMouse = { x: e.clientX, y: e.clientY };
    });

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoomDist = Math.max(2.6, Math.min(9.0, this.zoomDist + e.deltaY * 0.004));
    }, { passive: false });

    window.addEventListener('resize', () => {
      if (!this.container) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w && h) {
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      }
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.autoRotate && !this.isDragging) {
      this.targetRotY += 0.006;
    }

    this.modelGroup.rotation.y += (this.targetRotY - this.modelGroup.rotation.y) * 0.1;
    this.modelGroup.rotation.x += (this.targetRotX - this.modelGroup.rotation.x) * 0.1;

    const camX = Math.sin(0.5) * this.zoomDist;
    const camZ = Math.cos(0.5) * this.zoomDist;
    this.camera.position.set(camX, this.zoomDist * 0.42, camZ);
    this.camera.lookAt(0, 0.95, 0);

    this.renderer.render(this.scene, this.camera);
  }
}
