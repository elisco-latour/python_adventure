import * as THREE from 'three';

export class Scene3D {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private canvas: HTMLCanvasElement;
  private animationId: number = 0;
  private particles: THREE.Points[] = [];
  private meshes: THREE.Mesh[] = [];
  private lights: THREE.Light[] = [];

  constructor(container: HTMLElement) {
    this.canvas = document.createElement('canvas');
    container.appendChild(this.canvas);

    // Scene setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0e27);
    this.scene.fog = new THREE.Fog(0x0a0e27, 50, 200);

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 5;

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    // Lighting
    this.setupLights();

    // Create geometries
    this.createGeometries();

    // Handle resize
    window.addEventListener('resize', () => this.onWindowResize());

    // Start animation loop
    this.animate();
  }

  private setupLights(): void {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);
    this.lights.push(ambientLight);

    // Directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);
    this.lights.push(directionalLight);

    // Point lights for atmosphere
    const pointLight1 = new THREE.PointLight(0xff00ff, 0.5, 100);
    pointLight1.position.set(5, 5, 5);
    this.scene.add(pointLight1);
    this.lights.push(pointLight1);

    const pointLight2 = new THREE.PointLight(0x00ffff, 0.5, 100);
    pointLight2.position.set(-5, -5, 5);
    this.scene.add(pointLight2);
    this.lights.push(pointLight2);
  }

  private createGeometries(): void {
    // 1. Rotating Icosahedron
    const icosaGeometry = new THREE.IcosahedronGeometry(1.5, 4);
    const icosaMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ff88,
      wireframe: false,
      shininess: 100,
      emissive: 0x00ff88,
      emissiveIntensity: 0.3,
    });
    const icosaMesh = new THREE.Mesh(icosaGeometry, icosaMaterial);
    icosaMesh.position.set(-3, 0, 0);
    icosaMesh.castShadow = true;
    icosaMesh.receiveShadow = true;
    this.scene.add(icosaMesh);
    this.meshes.push(icosaMesh);

    // 2. Torus (donut)
    const torusGeometry = new THREE.TorusGeometry(1.2, 0.4, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({
      color: 0xff00ff,
      wireframe: false,
      shininess: 100,
      emissive: 0xff00ff,
      emissiveIntensity: 0.2,
    });
    const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
    torusMesh.position.set(0, 0, 0);
    torusMesh.castShadow = true;
    torusMesh.receiveShadow = true;
    this.scene.add(torusMesh);
    this.meshes.push(torusMesh);

    // 3. Octahedron
    const octaGeometry = new THREE.OctahedronGeometry(1.2, 2);
    const octaMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      wireframe: false,
      shininess: 100,
      emissive: 0x00ffff,
      emissiveIntensity: 0.2,
    });
    const octaMesh = new THREE.Mesh(octaGeometry, octaMaterial);
    octaMesh.position.set(3, 0, 0);
    octaMesh.castShadow = true;
    octaMesh.receiveShadow = true;
    this.scene.add(octaMesh);
    this.meshes.push(octaMesh);

    // 4. Particle system
    this.createParticleSystem();

    // 5. Background stars
    this.createStarField();
  }

  private createParticleSystem(): void {
    const particleCount = 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 40;
      positions[i + 1] = (Math.random() - 0.5) * 40;
      positions[i + 2] = (Math.random() - 0.5) * 40;

      velocities[i] = (Math.random() - 0.5) * 0.1;
      velocities[i + 1] = (Math.random() - 0.5) * 0.1;
      velocities[i + 2] = (Math.random() - 0.5) * 0.1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    (geometry as any).setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(geometry, material);
    this.scene.add(particles);
    this.particles.push(particles);
  }

  private createStarField(): void {
    const starCount = 200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 200;
      positions[i + 1] = (Math.random() - 0.5) * 200;
      positions[i + 2] = (Math.random() - 0.5) * 200;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.1,
      sizeAttenuation: true,
    });

    const stars = new THREE.Points(geometry, material);
    this.scene.add(stars);
  }

  private animate = (): void => {
    this.animationId = requestAnimationFrame(this.animate);

    // Rotate meshes
    this.meshes.forEach((mesh, index) => {
      mesh.rotation.x += 0.005 + index * 0.002;
      mesh.rotation.y += 0.008 + index * 0.003;
      mesh.rotation.z += 0.003 + index * 0.001;

      // Float animation
      mesh.position.y += Math.sin(Date.now() * 0.0005 + index) * 0.0005;
    });

    // Update particles
    this.particles.forEach((particleSystem) => {
      const positionAttribute = particleSystem.geometry.getAttribute('position');
      const velocityAttribute = (particleSystem.geometry as any).getAttribute('velocity');

      const positions = positionAttribute.array as Float32Array;
      const velocities = velocityAttribute.array as Float32Array;

      for (let i = 0; i < positions.length; i += 3) {
        positions[i] += velocities[i];
        positions[i + 1] += velocities[i + 1];
        positions[i + 2] += velocities[i + 2];

        // Wrap around
        if (positions[i] > 20) positions[i] = -20;
        if (positions[i] < -20) positions[i] = 20;
        if (positions[i + 1] > 20) positions[i + 1] = -20;
        if (positions[i + 1] < -20) positions[i + 1] = 20;
        if (positions[i + 2] > 20) positions[i + 2] = -20;
        if (positions[i + 2] < -20) positions[i + 2] = 20;
      }

      positionAttribute.needsUpdate = true;
    });

    this.renderer.render(this.scene, this.camera);
  };

  private onWindowResize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  public dispose(): void {
    cancelAnimationFrame(this.animationId);
    this.renderer.dispose();
    this.canvas.remove();
  }
}
