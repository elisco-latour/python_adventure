import * as THREE from 'three';
import { ChapterNodeManager } from './chapterNodes';
import { InputManager } from './input';
import { UIManager } from './ui';
import { LessonDisplay } from './lessonDisplay';
import { ProgressTracker } from './progressTracker';
import { StatsPanel } from './statsPanel';
import type { ChapterNode } from './chapterNodes';

export class Scene3D {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private canvas: HTMLCanvasElement;
  private animationId: number = 0;
  private particles: THREE.Points[] = [];
  private meshes: THREE.Mesh[] = [];
  private lights: THREE.Light[] = [];

  // Game systems
  private chapterNodeManager!: ChapterNodeManager;
  private inputManager!: InputManager;
  private uiManager!: UIManager;
  private lessonDisplay!: LessonDisplay;
  private progressTracker!: ProgressTracker;
  private statsPanel!: StatsPanel;
  private selectedChapter: ChapterNode | null = null;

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
    this.camera.position.set(0, 0, 25); // Moved back to see all chapters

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

    // Create background geometries (demo objects)
    this.createGeometries();

    // NEW: Create chapter nodes
    this.chapterNodeManager = new ChapterNodeManager(this.scene);

    // NEW: Setup input system
    this.inputManager = new InputManager({
      camera: this.camera,
      renderer: this.renderer,
      nodeManager: this.chapterNodeManager,
    });

    // NEW: Setup UI system
    this.uiManager = new UIManager();

    // NEW: Setup lesson display
    this.lessonDisplay = new LessonDisplay();

    // NEW: Setup progress tracking (Phase 4)
    this.progressTracker = ProgressTracker.load();
    this.progressTracker.startAutoSave();

    // NEW: Setup stats panel (Phase 4)
    this.statsPanel = new StatsPanel(this.progressTracker);
    this.statsPanel.onDataCleared(() => {
      location.reload(); // Reload page to reset scene
    });

    // NEW: Setup event handlers
    this.setupInputHandlers();

    // Handle resize
    window.addEventListener('resize', () => this.onWindowResize());

    // Start animation loop
    this.animate();
  }

  /**
   * Setup input event handlers
   */
  private setupInputHandlers(): void {
    // Handle chapter hover
    this.inputManager.onChapterHovered = (node: ChapterNode | null) => {
      if (node && node.chapter.status !== 'locked') {
        this.uiManager.showTooltip(
          node,
          window.innerWidth / 2,
          window.innerHeight / 2
        );
      } else {
        this.uiManager.hideTooltip();
      }
    };

    // Handle chapter selection
    this.inputManager.onChapterSelected = (node: ChapterNode) => {
      this.selectedChapter = node;
      this.uiManager.showChapterInfo(node);

      // Set chapter status to in-progress
      if (node.chapter.status === 'available') {
        this.chapterNodeManager.updateChapterStatus(node.chapter.id, 'in-progress');
      }

      // Setup button handler
      const button = this.uiManager.getStartButton();
      if (button) {
        button.onclick = () => {
          console.log('Opening chapter:', this.selectedChapter?.chapter.name);
          // Open lesson display
          if (this.selectedChapter) {
            this.lessonDisplay.openLesson(this.selectedChapter.chapter);
            this.uiManager.hideChapterInfo();
          }
        };
      }
    };

    // Handle chapter deselection
    this.inputManager.onChapterDeselected = () => {
      this.selectedChapter = null;
      this.uiManager.hideChapterInfo();
    };

    // Handle chapter completion
    this.lessonDisplay.onChapterCompleted = () => {
      if (this.selectedChapter) {
        const chapterId = this.selectedChapter.chapter.id;
        const chapterName = this.selectedChapter.chapter.name;
        
        console.log(`📍 Chapter completion triggered for Chapter ${chapterId}: ${chapterName}`);
        
        this.chapterNodeManager.updateChapterStatus(chapterId, 'completed');
        this.selectedChapter.chapter.completedLessons = this.selectedChapter.chapter.lessons.length;
        this.lessonDisplay.closeLesson();
        
        // Track progress (Phase 4)
        console.log(`📝 Calling progressTracker.completeChapter(${chapterId})`);
        this.progressTracker.completeChapter(chapterId);
        console.log(`✅ ProgressTracker.completeChapter() completed`);
        
        // Verify data is saved
        const savedData = localStorage.getItem('python-course-progress');
        console.log(`💾 LocalStorage check - python-course-progress exists:`, !!savedData);
        if (savedData) {
          const parsed = JSON.parse(savedData);
          console.log(`📊 Saved completion status for chapter ${chapterId}:`, parsed.completedChapters);
        }
        
        this.statsPanel.updateDisplay();
        this.statsPanel.checkAndDisplayNewAchievements();
        
        // Show completion message
        alert(`🎉 Congratulations! You completed ${chapterName}!`);
      }
    };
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
    // OLD BACKGROUND GEOMETRIES DISABLED - Using chapter nodes instead
    // The chapter nodes are now the main focus of the scene
    // These background objects were from the initial demo

    // Still create particle system and stars for atmosphere
    // 1. Particle system
    this.createParticleSystem();

    // 2. Background stars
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

    const time = Date.now();

    // Rotate meshes
    this.meshes.forEach((mesh, index) => {
      mesh.rotation.x += 0.005 + index * 0.002;
      mesh.rotation.y += 0.008 + index * 0.003;
      mesh.rotation.z += 0.003 + index * 0.001;

      // Float animation
      mesh.position.y += Math.sin(time * 0.0005 + index) * 0.0005;
    });

    // Update particles
    this.particles.forEach((particleSystem) => {
      particleSystem.rotation.x += 0.0001;
      particleSystem.rotation.y += 0.0002;
    });

    // Update chapter nodes (both inputManager and uiManager are used via callbacks)
    this.chapterNodeManager.updateAll(time);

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
    // Cleanup
    this.inputManager.dispose();
    this.uiManager.dispose();
    this.lessonDisplay.dispose();
    this.chapterNodeManager.dispose();
    this.progressTracker.dispose();
    this.statsPanel.dispose();

    this.meshes.forEach((mesh) => {
      mesh.geometry.dispose();
      const material = mesh.material as THREE.Material;
      material.dispose();
    });

    this.particles.forEach((particle) => {
      particle.geometry.dispose();
      const material = particle.material as THREE.Material;
      material.dispose();
    });

    this.lights.forEach((light) => {
      this.scene.remove(light);
    });

    this.renderer.dispose();
    cancelAnimationFrame(this.animationId);
  }
}
