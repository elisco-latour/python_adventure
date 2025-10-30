# 🎨 Advanced Three.js Techniques & Examples

This file contains advanced code snippets you can copy and use in your project.

## Table of Contents
1. [Mouse Interaction](#mouse-interaction)
2. [Keyboard Controls](#keyboard-controls)
3. [Loading 3D Models](#loading-3d-models)
4. [Custom Shaders](#custom-shaders)
5. [Post-Processing Effects](#post-processing-effects)
6. [Physics Simulation](#physics-simulation)
7. [Text in 3D](#text-in-3d)
8. [Performance Monitoring](#performance-monitoring)

---

## Mouse Interaction

### Camera Follows Mouse

```typescript
private setupMouseInteraction(): void {
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  });

  // In your animate loop:
  // this.camera.position.x = mouseX * 5;
  // this.camera.position.y = mouseY * 3;
  // this.camera.lookAt(this.scene.position);
}
```

### Raycasting (Click Detection)

```typescript
private setupClickDetection(): void {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  document.addEventListener('click', (event) => {
    // Convert mouse position to normalized coordinates
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    // Raycast from camera
    raycaster.setFromCamera(mouse, this.camera);
    
    // Check intersections with objects
    const intersects = raycaster.intersectObjects(this.meshes);

    if (intersects.length > 0) {
      console.log('Clicked on:', intersects[0].object);
      // Do something with clicked object
      intersects[0].object.material.color.setHex(Math.random() * 0xffffff);
    }
  });
}
```

### Drag Controls

```typescript
private setupDragControls(): void {
  let isDragging = false;
  let draggedObject: THREE.Mesh | null = null;
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const dragPosition = new THREE.Vector3();

  document.addEventListener('mousedown', (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, this.camera);
    const intersects = raycaster.intersectObjects(this.meshes);

    if (intersects.length > 0) {
      isDragging = true;
      draggedObject = intersects[0].object as THREE.Mesh;
    }
  });

  document.addEventListener('mousemove', (event) => {
    if (!isDragging || !draggedObject) return;

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, this.camera);
    raycaster.ray.intersectPlane(dragPlane, dragPosition);
    draggedObject.position.copy(dragPosition);
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    draggedObject = null;
  });
}
```

---

## Keyboard Controls

### WASD Camera Movement

```typescript
private setupKeyboardControls(): void {
  const keys = { w: false, a: false, s: false, d: false, space: false };
  const speed = 0.1;

  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'w') keys.w = true;
    if (e.key.toLowerCase() === 'a') keys.a = true;
    if (e.key.toLowerCase() === 's') keys.s = true;
    if (e.key.toLowerCase() === 'd') keys.d = true;
    if (e.key === ' ') keys.space = true;
  });

  document.addEventListener('keyup', (e) => {
    if (e.key.toLowerCase() === 'w') keys.w = false;
    if (e.key.toLowerCase() === 'a') keys.a = false;
    if (e.key.toLowerCase() === 's') keys.s = false;
    if (e.key.toLowerCase() === 'd') keys.d = false;
    if (e.key === ' ') keys.space = false;
  });

  // In animate loop:
  // const direction = new THREE.Vector3();
  // if (keys.w) direction.z -= speed;
  // if (keys.s) direction.z += speed;
  // if (keys.a) direction.x -= speed;
  // if (keys.d) direction.x += speed;
  // if (keys.space) direction.y += speed;
  // this.camera.position.add(direction);
}
```

---

## Loading 3D Models

### GLB/GLTF Model Loader

```typescript
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

private loadModel(path: string): void {
  const loader = new GLTFLoader();

  loader.load(
    path,
    (gltf) => {
      // Model loaded successfully
      const model = gltf.scene;
      model.scale.set(2, 2, 2);
      this.scene.add(model);

      // Play animation if exists
      if (gltf.animations.length > 0) {
        const mixer = new THREE.AnimationMixer(model);
        const clip = gltf.animations[0];
        mixer.clipAction(clip).play();
      }
    },
    (progress) => {
      // Loading progress
      const percent = (progress.loaded / progress.total) * 100;
      console.log(`Loading: ${percent.toFixed(2)}%`);
    },
    (error) => {
      // Error loading
      console.error('Error loading model:', error);
    }
  );
}
```

### OBJ Model Loader

```typescript
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';

private loadOBJModel(objPath: string, mtlPath: string): void {
  const mtlLoader = new MTLLoader();
  mtlLoader.load(mtlPath, (materials) => {
    materials.preload();
    const objLoader = new OBJLoader();
    objLoader.setMaterials(materials);
    objLoader.load(objPath, (object) => {
      this.scene.add(object);
    });
  });
}
```

---

## Custom Shaders

### Simple Vertex Shader

```glsl
// vertexShader.glsl
void main() {
  vec3 pos = position;
  pos.y += sin(pos.x * 10.0 + uTime) * 0.1;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```

### Fragment Shader with Color

```glsl
// fragmentShader.glsl
uniform vec3 uColor;
uniform float uTime;

void main() {
  vec3 finalColor = uColor + sin(uTime) * 0.5;
  gl_FragColor = vec4(finalColor, 1.0);
}
```

### Using Custom Shaders

```typescript
private createShaderMaterial(): THREE.ShaderMaterial {
  const vertexShader = `
    uniform float uTime;
    
    void main() {
      vec3 pos = position;
      pos.y += sin(pos.x * 10.0 + uTime) * 0.1;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const fragmentShader = `
    void main() {
      gl_FragColor = vec4(0.0, 0.5, 1.0, 1.0);
    }
  `;

  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uTime: { value: 0.0 }
    }
  });
}
```

---

## Post-Processing Effects

### Basic Effect Composer

```typescript
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

private setupPostProcessing(): void {
  const composer = new EffectComposer(this.renderer);
  composer.addPass(new RenderPass(this.scene, this.camera));

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    1.5,  // strength
    0.4,  // radius
    0.85  // threshold
  );
  composer.addPass(bloomPass);

  // In animate loop, use: composer.render() instead of renderer.render()
}
```

### Glitch Effect

```typescript
import { GlitchPass } from 'three/examples/jsm/postprocessing/GlitchPass.js';

private setupGlitchEffect(): void {
  const composer = new EffectComposer(this.renderer);
  composer.addPass(new RenderPass(this.scene, this.camera));
  
  const glitch = new GlitchPass();
  composer.addPass(glitch);
}
```

---

## Physics Simulation

### Simple Gravity & Collision

```typescript
private setupPhysics(): void {
  interface PhysicsObject {
    mesh: THREE.Mesh;
    velocity: THREE.Vector3;
    acceleration: THREE.Vector3;
  }

  const physicsObjects: PhysicsObject[] = [];
  const gravity = new THREE.Vector3(0, -9.8 * 0.01, 0);

  // Add physics to a mesh
  const addPhysics = (mesh: THREE.Mesh) => {
    physicsObjects.push({
      mesh,
      velocity: new THREE.Vector3(0, 0, 0),
      acceleration: new THREE.Vector3(0, 0, 0)
    });
  };

  // Update physics
  const updatePhysics = () => {
    physicsObjects.forEach((obj) => {
      obj.acceleration.add(gravity);
      obj.velocity.add(obj.acceleration);
      obj.mesh.position.add(obj.velocity);

      // Simple floor collision
      if (obj.mesh.position.y < -5) {
        obj.mesh.position.y = -5;
        obj.velocity.y *= -0.8; // Bounce with friction
      }

      obj.acceleration.set(0, 0, 0);
    });
  };

  // Call updatePhysics() in your animate loop
}
```

---

## Text in 3D

### TextGeometry (requires font file)

```typescript
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';

private createTextMesh(): void {
  const loader = new FontLoader();

  loader.load('fonts/helvetiker_regular.typeface.json', (font) => {
    const geometry = new TextGeometry('Hello 3D!', {
      font: font,
      size: 0.8,
      height: 0.2,
      curveSegments: 12,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelOffset: 0,
      bevelSegments: 5
    });

    const material = new THREE.MeshStandardMaterial({ 
      color: 0xffffff,
      metalness: 0.3,
      roughness: 0.4
    });

    const textMesh = new THREE.Mesh(geometry, material);
    textMesh.position.z = -5;
    this.scene.add(textMesh);
  });
}
```

---

## Performance Monitoring

### Using stats.js

```typescript
import Stats from 'three/examples/jsm/libs/stats.module.js';

private setupStatsMonitor(): Stats {
  const stats = new Stats();
  stats.showPanel(0); // 0: fps, 1: ms, 2: mb, 3+: custom
  document.body.appendChild(stats.dom);

  // In animate loop:
  // stats.begin();
  // [your rendering code]
  // stats.end();

  return stats;
}
```

### Manual Performance Tracking

```typescript
private trackPerformance(): void {
  const startTime = performance.now();
  
  // Your code here
  
  const endTime = performance.now();
  const frameTime = endTime - startTime;
  const fps = 1000 / frameTime;
  
  console.log(`FPS: ${fps.toFixed(2)}`);
}
```

---

## Advanced Lighting

### Area Light (Lights emitting from area)

```typescript
private setupAreaLighting(): void {
  const rectLight = new THREE.RectAreaLight(0xff0000, 10, 4, 4);
  rectLight.position.set(5, 5, 5);
  this.scene.add(rectLight);

  // Add visual representation
  const helper = new THREE.RectAreaLightHelper(rectLight);
  rectLight.add(helper);
}
```

### Ambient Occlusion Lighting

```typescript
private setupAO(): void {
  const aoTexture = new THREE.TextureLoader().load('ao-map.jpg');
  
  const material = new THREE.MeshStandardMaterial({
    aoMap: aoTexture,
    aoMapIntensity: 1.0
  });
}
```

---

## Animation Techniques

### Tweening with GSAP

```typescript
import gsap from 'gsap';

private setupGSAPAnimation(): void {
  const target = { x: 0, y: 0, z: 0 };

  gsap.to(target, {
    x: 5,
    y: 10,
    z: 5,
    duration: 3,
    ease: 'power2.inOut',
    onUpdate: () => {
      // Apply target values to mesh
      // this.meshes[0].position.set(target.x, target.y, target.z);
    }
  });
}
```

### Timeline Animation

```typescript
private setupTimeline(): void {
  const timeline = new GSAP.timeline({ repeat: -1 });

  timeline
    .to(this.meshes[0].position, { x: 5, duration: 2 })
    .to(this.meshes[0].rotation, { y: Math.PI * 2, duration: 2 }, 0)
    .to(this.meshes[1].position, { y: 3, duration: 2 }, 0);
}
```

---

## Conclusion

These advanced techniques will help you create:
- ✅ Interactive experiences
- ✅ Complex animations
- ✅ Professional visuals
- ✅ High-performance scenes

**Start with simpler techniques and gradually add complexity!**
