# 🎨 Visual Reference & Quick Code Snippets

## Common Three.js Patterns

### Creating a Simple Shape

```typescript
// Step 1: Create geometry (shape definition)
const geometry = new THREE.BoxGeometry(1, 1, 1);

// Step 2: Create material (appearance)
const material = new THREE.MeshPhongMaterial({ 
  color: 0x00ff00,  // Green
  shininess: 100
});

// Step 3: Create mesh (geometry + material)
const cube = new THREE.Mesh(geometry, material);

// Step 4: Add to scene
scene.add(cube);

// Step 5: Animate (in your animate loop)
cube.rotation.x += 0.01;
```

---

## Color Reference (Hexadecimal)

Common colors you can use:

```
0xff0000  - Red
0x00ff00  - Green  ✓ (Used in this project)
0x0000ff  - Blue
0xffff00  - Yellow
0xff00ff  - Magenta  ✓ (Used in this project)
0x00ffff  - Cyan    ✓ (Used in this project)
0xffffff  - White
0x000000  - Black
0xff6600  - Orange
0xcc00cc  - Purple
0x0099ff  - Light Blue
0x00dd00  - Lime Green
0xffaa00  - Gold
```

### Using Colors in Code

```typescript
// Method 1: Hex number
color: 0xff0000

// Method 2: Hex string
color: '#ff0000'

// Method 3: Named color
color: 'red'

// Method 4: RGB
color: new THREE.Color(1, 0, 0)  // R, G, B (0-1 range)
```

---

## Geometry Types Quick Reference

| Shape | Code | Use Case |
|-------|------|----------|
| **Box** | `BoxGeometry(w,h,d)` | Cubes, buildings |
| **Sphere** | `SphereGeometry(r,w,h)` | Balls, planets |
| **Cylinder** | `CylinderGeometry(rT,rB,h)` | Tubes, columns |
| **Cone** | `ConeGeometry(r,h,seg)` | Cones, pyramids |
| **Torus** | `TorusGeometry(r,t,seg,seg)` | Donuts, rings ✓ |
| **Icosahedron** | `IcosahedronGeometry(r,d)` | Complex shapes ✓ |
| **Octahedron** | `OctahedronGeometry(r)` | 8-sided shapes ✓ |
| **Tetrahedron** | `TetrahedronGeometry(r)` | 4-sided shapes |
| **Dodecahedron** | `DodecahedronGeometry(r)` | 12-sided shapes |
| **Plane** | `PlaneGeometry(w,h)` | Flat surfaces |
| **Circle** | `CircleGeometry(r,seg)` | Flat circles |
| **Lathe** | `LatheGeometry(pts)` | Turned shapes |

---

## Material Types Quick Reference

| Material | Quality | Speed | Use Case |
|----------|---------|-------|----------|
| **BasicMaterial** | Low | Fast | Unlit, simple |
| **LambertMaterial** | Medium | Medium | Matte surfaces |
| **PhongMaterial** | Medium | Medium | Shiny surfaces ✓ |
| **StandardMaterial** | High | Slower | Realistic PBR ✓ |
| **ShaderMaterial** | Custom | Varies | Custom effects |

### Quick Material Setup

```typescript
// Simple (fast)
new THREE.MeshBasicMaterial({ color: 0xff0000 })

// Shiny (current project)
new THREE.MeshPhongMaterial({ 
  color: 0xff0000,
  shininess: 100,
  emissive: 0xff0000,
  emissiveIntensity: 0.2
})

// Realistic
new THREE.MeshStandardMaterial({
  color: 0xff0000,
  metalness: 0.5,
  roughness: 0.5
})
```

---

## Lighting Types Reference

```typescript
// Ambient light - illuminates everything equally
new THREE.AmbientLight(0xffffff, 0.6)

// Directional light - like sunlight
new THREE.DirectionalLight(0xffffff, 0.8)

// Point light - light from a point in space
new THREE.PointLight(0xff0000, 1, 100)  // color, intensity, distance

// Spot light - directed cone of light
new THREE.SpotLight(0xffffff, 1, 100, Math.PI/4, 0.5)

// Hemisphere light - sky and ground colors
new THREE.HemisphereLight(0x87CEEB, 0x000000, 0.5)
```

---

## Position, Rotation, Scale Reference

```typescript
// Position (X, Y, Z coordinates)
mesh.position.set(2, 3, 4)
mesh.position.x = 2
mesh.position.y = 3
mesh.position.z = 4

// Rotation (in radians, not degrees!)
mesh.rotation.set(0, 0, 0)
mesh.rotation.x = Math.PI / 2  // 90 degrees

// Scale (1 = normal size)
mesh.scale.set(2, 2, 2)  // 2x larger
mesh.scale.x = 0.5        // Half size on X axis

// Quaternion (advanced rotation)
mesh.quaternion.setFromAxisAngle(axis, angle)
```

### Degrees to Radians Conversion

```typescript
const degToRad = (degrees) => degrees * (Math.PI / 180)

// Examples:
Math.PI * 2      // 360 degrees (full circle)
Math.PI           // 180 degrees
Math.PI / 2       // 90 degrees
Math.PI / 4       // 45 degrees
degToRad(45)      // 45 degrees
```

---

## Animation Patterns

### Continuous Rotation

```typescript
// In animate loop:
mesh.rotation.x += 0.01;
mesh.rotation.y += 0.02;
```

### Floating Motion

```typescript
// In animate loop:
mesh.position.y += Math.sin(Date.now() * 0.001) * 0.005;
```

### Pulsing Scale

```typescript
// In animate loop:
const scale = 1 + Math.sin(Date.now() * 0.001) * 0.2;
mesh.scale.set(scale, scale, scale);
```

### Orbital Motion

```typescript
// In animate loop:
const angle = Date.now() * 0.001;
mesh.position.x = Math.cos(angle) * 5;
mesh.position.z = Math.sin(angle) * 5;
```

---

## Debugging Tips

### Log Information

```typescript
// In animate loop or event handlers:
console.log('Position:', mesh.position)
console.log('Rotation:', mesh.rotation)
console.log('Scale:', mesh.scale)
```

### Visualize Objects

```typescript
// Draw axes helper (red=X, green=Y, blue=Z)
const axesHelper = new THREE.AxesHelper(5)
scene.add(axesHelper)

// Draw grid
const gridHelper = new THREE.GridHelper(10, 10)
scene.add(gridHelper)

// Wireframe view
geometry.wireframe = true
```

### Performance

```typescript
// Check geometry complexity
console.log('Vertices:', geometry.attributes.position.count)
console.log('Faces:', geometry.attributes.position.count / 3)

// Monitor memory
console.log(renderer.info)
```

---

## Common Mistakes & Fixes

### Problem: Object doesn't appear
```typescript
// ❌ Wrong - forgot to add to scene
const mesh = new THREE.Mesh(geometry, material)

// ✅ Correct
scene.add(mesh)
```

### Problem: Nothing moves
```typescript
// ❌ Wrong - animation loop isn't running
// OR forgot requestAnimationFrame

// ✅ Correct
function animate() {
  requestAnimationFrame(animate)
  renderer.render(scene, camera)
}
animate()
```

### Problem: Rotation isn't working
```typescript
// ❌ Wrong - using degrees instead of radians
mesh.rotation.x = 45

// ✅ Correct
mesh.rotation.x = Math.PI / 4  // 45 degrees in radians
```

### Problem: Light not working
```typescript
// ❌ Wrong - material doesn't respond to lighting
const material = new THREE.MeshBasicMaterial()

// ✅ Correct
const material = new THREE.MeshPhongMaterial()
```

### Problem: Slow performance
```typescript
// ❌ Wrong - too many objects/lights
for (let i = 0; i < 10000; i++) {
  scene.add(new THREE.Mesh(...))
}

// ✅ Correct - use instancing or batching
const instancedGeometry = new THREE.InstancedBufferGeometry()
// Or use particle systems
```

---

## Scene Optimization Checklist

- [ ] Use appropriate material types
- [ ] Limit number of lights (max 3-4 dynamic lights)
- [ ] Use shadow maps on 1-2 lights only
- [ ] Optimize textures (compress, correct size)
- [ ] Remove off-screen objects
- [ ] Use LOD for distant objects
- [ ] Monitor FPS (should be 60)
- [ ] Check polygon count (optimize if too high)

---

## Useful Terminal Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install new package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Update packages
npm update

# Check for outdated packages
npm outdated
```

---

## Browser DevTools Tips

### Open Developer Tools
```
Windows/Linux: F12 or Ctrl+Shift+I
Mac: Cmd+Option+I
```

### Console Tab
```javascript
// Try these in console:
renderer.info  // See geometry and material stats
camera.position  // Check camera location
scene.children  // See all objects in scene
```

### Performance Tab
- Click **Record** to profile
- Interact with scene
- Click **Stop**
- See performance timeline

---

## File Size Best Practices

| Asset Type | Target Size |
|-----------|------------|
| **Geometry** | < 1 MB for simple scenes |
| **3D Model** | < 5 MB |
| **Texture** | < 2 MB each |
| **Bundle** | < 500 KB (gzipped) |

---

## Next: Create a Custom Geometry

```typescript
// Create custom geometry from scratch
const geometry = new THREE.BufferGeometry()

// Define vertices
const vertices = new Float32Array([
  -1, -1,  1,  // vertex 0
   1, -1,  1,  // vertex 1
   1,  1,  1,  // vertex 2
  -1,  1,  1,  // vertex 3
])

geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))

// Define faces (indices)
const indices = new Uint32Array([
  0, 1, 2,  // triangle 1
  0, 2, 3,  // triangle 2
])

geometry.setIndex(new THREE.BufferAttribute(indices, 1))
geometry.computeVertexNormals()

// Use it like any other geometry
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)
```

---

## Resources Quick Links

| Resource | URL |
|----------|-----|
| Three.js Documentation | https://threejs.org/docs/ |
| Three.js Examples | https://threejs.org/examples/ |
| Three.js Journey (Course) | https://threejs-journey.com/ |
| Blender | https://www.blender.org/ |
| Shader Playground | https://www.shadertoy.com/ |
| 3D Models | https://sketchfab.com/ |
| Free Assets | https://polyhaven.com/ |

---

**Print this page as reference while coding!** 📖
