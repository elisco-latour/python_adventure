# 🎮 3D Web Experience with Three.js

A modern interactive 3D scene built with **Three.js**, **TypeScript**, and **Vite**. This project demonstrates how to create beautiful, procedurally-generated 3D graphics for web applications.

## 🌟 Features

- ✨ **Interactive 3D Scene** with multiple geometric shapes
- 🎨 **Dynamic Lighting** - Ambient, directional, and point lights with glow effects
- ✅ **Particle System** - Floating particles with physics
- ⭐ **Star Field** - Background stars for atmosphere
- 🎯 **Responsive Design** - Adapts to window resizing
- 🚀 **High Performance** - Optimized rendering with shadow mapping
- 📝 **TypeScript** - Fully typed for better development experience

## 🏗️ Project Structure

```
src/
├── main.ts          # Application entry point
├── scene.ts         # 3D Scene class with all geometries
└── style.css        # Styling for the application
index.html           # HTML entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to `http://localhost:5173/` to see the 3D scene

### Build for Production

```bash
npm run build
```

The compiled files will be in the `dist/` directory.

## 🎨 What's in the Scene?

The `Scene3D` class creates a beautiful 3D environment with:

1. **Icosahedron** (green) - A 20-sided geometric shape with glow effects
2. **Torus** (magenta) - A donut-shaped object in the center
3. **Octahedron** (cyan) - An 8-sided geometric shape
4. **Particle System** - 1000 animated particles floating in space
5. **Star Field** - 200 background stars creating depth
6. **Dynamic Lighting**:
   - Ambient light for general illumination
   - Directional light with shadow mapping
   - Point lights with color effects (magenta and cyan)

## 📚 Understanding the Code

### Scene Initialization

```typescript
new Scene3D(container)
```

The `Scene3D` class handles:
- WebGL renderer setup
- Camera positioning
- Lighting configuration
- Geometry creation
- Animation loop

### Creating Geometries

Each mesh is created using Three.js primitives:

```typescript
const geometry = new THREE.IcosahedronGeometry(1.5, 4);
const material = new THREE.MeshPhongMaterial({
  color: 0x00ff88,
  wireframe: false,
  emissive: 0x00ff88,
  emissiveIntensity: 0.3,
});
const mesh = new THREE.Mesh(geometry, material);
```

### Animation Loop

The scene continuously updates using `requestAnimationFrame`:

```typescript
private animate = (): void => {
  this.animationId = requestAnimationFrame(this.animate);
  
  // Update all meshes
  this.meshes.forEach((mesh) => {
    mesh.rotation.x += 0.005;
    mesh.rotation.y += 0.008;
  });
  
  this.renderer.render(this.scene, this.camera);
};
```

## 🎓 Learning Resources

### Three.js Basics
- **Official Documentation**: https://threejs.org/docs/
- **Three.js Journey**: https://threejs-journey.com/ (comprehensive course)

### Key Concepts

1. **Scene** - Container for all 3D objects
2. **Camera** - View into the scene (PerspectiveCamera used here)
3. **Renderer** - Draws the scene using WebGL
4. **Geometry** - Shape definition
5. **Material** - Surface appearance (color, texture, etc.)
6. **Mesh** - Combination of geometry + material
7. **Light** - Illuminates the scene
8. **Particles** - Lightweight objects for effects

## 🎯 Next Steps - Enhancing Your Scene

### Add Mouse Interaction
```typescript
document.addEventListener('mousemove', (event) => {
  const x = (event.clientX / window.innerWidth) * 2 - 1;
  const y = -(event.clientY / window.innerHeight) * 2 + 1;
  // Update camera or objects based on mouse position
});
```

### Add Textures
```typescript
const textureLoader = new THREE.TextureLoader();
const texture = await textureLoader.loadAsync('path/to/texture.jpg');
const material = new THREE.MeshPhongMaterial({ map: texture });
```

### Load 3D Models
```typescript
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('model.glb', (gltf) => {
  scene.add(gltf.scene);
});
```

### Add Post-Processing Effects
```typescript
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GlitchPass } from 'three/examples/jsm/postprocessing/GlitchPass.js';
```

## 🔧 Performance Tips

1. **Use Three.js performance monitor**
   ```typescript
   import Stats from 'three/examples/jsm/libs/stats.module.js';
   ```

2. **Optimize particle count** - Lower count = better performance

3. **Use LOD (Level of Detail)** for complex scenes

4. **Bake shadows** instead of real-time shadows when possible

5. **Use instancing** for many identical objects

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🛠️ Technologies Used

- **Three.js** - 3D graphics library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Modern build tool
- **WebGL** - 3D graphics API

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and create your own 3D experiences!

## 📞 Getting Help

- Check Three.js documentation: https://threejs.org/docs/
- Ask on Stack Overflow with tag `three.js`
- Explore Three.js examples: https://threejs.org/examples/

---

**Happy coding! 🚀** Create amazing 3D web experiences!
