# 🎮 Course Nodes - Visual Guide

## What You Should See Now

The dev server is running at **http://localhost:5173/**

### Main Scene Layout

```
                    Chapter 1 (Cyan)
                        🟢 
                        ▲
                        │ z=0
                        
    Chapter 2 (Green)    │    Chapter 3 (Blue)
         🔷            ┌─┘─┐         🔷
          ↙            │   └          ↘
          
    Chapter 4 (Orange)  │   Chapter 5 (Purple)
         🔺            │       🔺
          ↙            │        ↘
          
    Chapter 6 (Red)     │   Chapter 7 (Yellow)
         🟧            │       🟡
          ↙            │        ↘
          
    Chapter 8 (Pink)    │   Chapter 9 (Lime)
         🟩            │       🟢
          ↙            │        ↘
          
                    Chapter 10 (Gold)
                        🟨
                        ▼
                        z=12 (far away)

┌─────────────────────────────────────────────────────────────┐
│ Background Stars (faint) & Atmospheric Particles            │
└─────────────────────────────────────────────────────────────┘
```

### What's Happening

1. **10 Chapter Nodes** are arranged in a 3D space
   - Each is a different geometric shape
   - Each has a unique color
   - They're positioned in a spiral/timeline pattern

2. **Chapter 1 (Intro to Python)** 🐍
   - Position: Top center (0, 8, 0)
   - Shape: **Cyan Sphere**
   - Status: 🔓 **AVAILABLE** (bright, not locked)
   - Should be glowing when you hover over it

3. **Chapters 2-9**
   - Arranged in pairs on left/right sides
   - Each goes progressively down-left/down-right
   - Get darker/dimmer (they're locked 🔒)
   - Should NOT glow when you hover over them

4. **Chapter 10 (Capstone)** 🎓
   - Position: Bottom center (0, -12, 0)
   - Shape: **Gold Cube**
   - Status: 🔒 **LOCKED** (dim)

---

## Interactive Tests

### ✅ Test 1: Hover Over Chapter 1 (Cyan Sphere)

**What should happen:**
- Sphere glows brighter ✨
- Sphere scales up slightly (1.0 → 1.15)
- Cursor changes to **pointer** 👆
- **Tooltip appears** showing:
  ```
  🐍 Introduction to Python
  🔓 Available
  Learn what Python is and why it's awesome for beginners!
  📚 3 lessons • Difficulty: beginner
  ```

**What should NOT happen:**
- Sphere should stay cyan (same color)
- Chapter should not move

---

### ✅ Test 2: Click on Chapter 1

**What should happen:**
- **Info panel appears** on the right side (top-right corner)
- Panel shows:
  ```
  ┌─────────────────────────────────┐
  │            🐍                   │
  │   Introduction to Python        │
  │   🔓 Available                  │
  ├─────────────────────────────────┤
  │ Lessons Completed: 0/3          │
  │ ████░░░░░░░░░░░░░░░░░░░░░░░░  │
  ├─────────────────────────────────┤
  │ Lessons in this chapter:        │
  │ ✓ What is Python?              │
  │ ✓ Why Learn Python?            │
  │ ✓ Setting Up Your Environment  │
  ├─────────────────────────────────┤
  │ ▶ Start Learning                │
  └─────────────────────────────────┘
  ```
- Chapter 1 now **pulses** (in-progress animation)
- Sphere emissive intensity changes: 0.3 → 0.5-0.8 (pulsing)

**What should NOT happen:**
- Panel should not be blocking the 3D scene
- Other chapters should still be visible

---

### ✅ Test 3: Move Mouse Away (No Click)

**What should happen:**
- Tooltip disappears
- Sphere stops glowing and scales back down (1.15 → 1.0)
- Cursor returns to default
- Info panel stays open (if you clicked)

---

### ✅ Test 4: Try to Hover/Click Chapter 2 (Green Icosahedron)

**What should happen:**
- Nothing! Chapter 2 is locked 🔒
- Tooltip should NOT appear
- No glow effect
- Cursor stays default
- Clicking does nothing

**Visual differences:**
- Chapter 2 appears **much dimmer** than Chapter 1
- Opacity is 0.4 (40% transparent)
- No shine/emissive glow

---

### ✅ Test 5: Click Empty Space (No Chapter)

**What should happen:**
- Info panel closes/disappears
- Chapter 1 status might reset to "available" (not in-progress)
- All tooltips gone

---

### ✅ Test 6: Background Animation

**What should always happen:**
- **Stars** slowly twinkle in background (very dim white dots)
- **Particles** gently rotate
- Chapter nodes themselves **gently rotate** and **float up/down**
- Smooth 60 FPS animation

---

## Color Reference

| Chapter | Emoji | Color | Shape | Position | Status |
|---------|-------|-------|-------|----------|--------|
| 1. Intro | 🐍 | Cyan `#00ffff` | Sphere | (0, 8, 0) | 🔓 Available |
| 2. Variables | 📝 | Green `#00ff00` | Icosahedron | (-6, 4, 4) | 🔒 Locked |
| 3. Operators | 🔧 | Blue `#0066ff` | Torus | (6, 4, 4) | 🔒 Locked |
| 4. Conditionals | 🎯 | Orange `#ff8800` | Pyramid | (-6, 0, 8) | 🔒 Locked |
| 5. Loops | 🔁 | Purple `#ff00ff` | Icosahedron | (6, 0, 8) | 🔒 Locked |
| 6. Data Structures | 📦 | Red `#ff0000` | Cube | (-6, -4, 12) | 🔒 Locked |
| 7. Functions | 🎁 | Yellow `#ffff00` | Sphere | (6, -4, 12) | 🔒 Locked |
| 8. Files | 📚 | Pink `#ff69b4` | Torus | (-6, -8, 12) | 🔒 Locked |
| 9. Modules | 🔌 | Lime `#32cd32` | Pyramid | (6, -8, 12) | 🔒 Locked |
| 10. Capstone | 🎓 | Gold `#ffd700` | Cube | (0, -12, 0) | 🔒 Locked |

---

## Troubleshooting

### 🚫 I Only See Old Objects (Icosahedron, Torus, Octahedron)

**Solution:** The page might have cached the old version.
- Hard refresh: **Cmd + Shift + R** (Mac) or **Ctrl + Shift + R** (Windows)
- Or close dev tools (F12), then refresh

### 🚫 I Don't See Anything / Black Screen

**Solution:** 
- Check the camera is positioned correctly (should be at z=25 now)
- Check console for errors (F12 → Console tab)
- Clear browser cache and refresh

### 🚫 I See Chapter 1 But Can't Interact

**Solution:**
- Make sure you're not in an iframe
- Check F12 console for JavaScript errors
- Try moving your mouse slowly over the sphere

### 🚫 Tooltip or Info Panel Not Showing

**Solution:**
- Check F12 → Console for errors
- Try refreshing the page
- Make sure JavaScript is enabled

---

## Camera Controls

**You can't currently:**
- Zoom (mouse wheel doesn't work yet)
- Pan (can't drag the scene)
- Rotate (can't orbit around)

**The camera is fixed** at:
- Position: `(0, 0, 25)` - Far back to see all chapters
- Looking at: `(0, 0, 0)` - Center of scene

---

## What's Running

### Behind the Scenes:

1. **Three.js Scene** - WebGL 3D rendering
   - 10 chapter nodes with geometries
   - Particle system
   - Star field
   - 4 lights (ambient, directional, 2x point)

2. **InputManager** - Raycasting system
   - Every frame: raycaster checks what's under mouse
   - Updates hover state
   - Handles clicks

3. **UIManager** - Tooltip and panel system
   - Creates DOM elements for UI
   - Shows/hides based on input
   - Updates content based on chapter state

4. **ChapterNodeManager** - Chapter state management
   - Tracks 10 chapters
   - Handles status updates
   - Manages auto-unlock logic

5. **Animation Loop** - Runs at 60 FPS
   - Rotates meshes
   - Animates particles
   - Updates chapter nodes
   - Renders scene

---

## Next Steps

Once verified everything is working:
- ✅ Interactivity works
- ✅ All 10 chapters visible
- ✅ Hover/click detection works
- ✅ Tooltips and panels display

We'll move to **Phase 3: Content Display**
- Build lesson pages
- Create quiz interface
- Implement completion tracking

---

**Enjoy exploring your 3D Python course! 🚀✨**
