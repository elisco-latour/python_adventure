import * as THREE from 'three';
import type { Chapter } from './chapters';
import { CHAPTERS } from './chapters';

/**
 * ChapterNode - Represents a single chapter as a 3D interactive object
 */
export class ChapterNode {
  mesh: THREE.Mesh;
  chapter: Chapter;
  isHovered: boolean = false;
  originalScale: number = 1;
  glowMaterial: THREE.MeshPhongMaterial;
  baseMaterial: THREE.MeshPhongMaterial;

  constructor(chapter: Chapter) {
    this.chapter = chapter;

    // Create geometry based on chapter type
    let geometry: THREE.BufferGeometry;
    switch (chapter.geometry) {
      case 'sphere':
        geometry = new THREE.SphereGeometry(1, 32, 32);
        this.originalScale = 1;
        break;
      case 'icosahedron':
        geometry = new THREE.IcosahedronGeometry(1, 4);
        this.originalScale = 1.2;
        break;
      case 'torus':
        geometry = new THREE.TorusGeometry(0.8, 0.3, 16, 100);
        this.originalScale = 1;
        break;
      case 'cube':
        geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        this.originalScale = 1;
        break;
      case 'pyramid':
        geometry = new THREE.ConeGeometry(1, 1.5, 4);
        this.originalScale = 1.1;
        break;
      default:
        geometry = new THREE.SphereGeometry(1, 32, 32);
    }

    // Create materials
    const opacity = chapter.status === 'locked' ? 0.4 : 1;
    const emissiveIntensity = chapter.status === 'locked' ? 0 : 0.3;

    this.baseMaterial = new THREE.MeshPhongMaterial({
      color: chapter.color,
      shininess: 100,
      emissive: chapter.color,
      emissiveIntensity,
      transparent: true,
      opacity,
      side: THREE.DoubleSide,
    });

    this.glowMaterial = new THREE.MeshPhongMaterial({
      color: chapter.color,
      shininess: 100,
      emissive: chapter.color,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: Math.min(1, opacity + 0.2),
      side: THREE.DoubleSide,
    });

    // Create mesh
    this.mesh = new THREE.Mesh(geometry, this.baseMaterial);
    this.mesh.position.set(chapter.position.x, chapter.position.y, chapter.position.z);
    this.mesh.scale.multiplyScalar(this.originalScale);

    // Add data to mesh for raycasting
    (this.mesh as any).userData.chapterId = chapter.id;
    (this.mesh as any).userData.chapter = chapter;
  }

  /**
   * Update hover state
   */
  setHovered(hovered: boolean): void {
    this.isHovered = hovered;

    if (hovered && this.chapter.status !== 'locked') {
      this.mesh.material = this.glowMaterial;
      // Slight scale up
      this.mesh.scale.multiplyScalar(1.15);
    } else {
      this.mesh.material = this.baseMaterial;
      // Reset scale
      this.mesh.scale.multiplyScalar(1 / 1.15);
    }
  }

  /**
   * Update chapter status and visual representation
   */
  setStatus(status: 'locked' | 'available' | 'in-progress' | 'completed'): void {
    this.chapter.status = status;

    switch (status) {
      case 'locked':
        this.baseMaterial.opacity = 0.4;
        this.baseMaterial.emissiveIntensity = 0;
        this.glowMaterial.opacity = 0.6;
        this.glowMaterial.emissiveIntensity = 0.3;
        break;
      case 'available':
        this.baseMaterial.opacity = 1;
        this.baseMaterial.emissiveIntensity = 0.3;
        this.glowMaterial.opacity = 1;
        this.glowMaterial.emissiveIntensity = 0.8;
        break;
      case 'in-progress':
        this.baseMaterial.opacity = 1;
        this.baseMaterial.emissiveIntensity = 0.5;
        this.glowMaterial.opacity = 1;
        this.glowMaterial.emissiveIntensity = 1;
        break;
      case 'completed':
        this.baseMaterial.opacity = 1;
        this.baseMaterial.emissiveIntensity = 0.8;
        this.glowMaterial.opacity = 1;
        this.glowMaterial.emissiveIntensity = 0.8;
        break;
    }
  }

  /**
   * Animate completion (scale up and pulse)
   */
  animateCompletion(): void {
    // This will be called when user completes a chapter
    // Add particle effects or glow animation here
  }

  /**
   * Update animation state
   */
  update(time: number): void {
    // Gentle rotation
    this.mesh.rotation.x += 0.003;
    this.mesh.rotation.y += 0.005;

    // Float animation
    if (this.chapter.status !== 'locked') {
      this.mesh.position.y += Math.sin(time * 0.001) * 0.0005;
    }

    // Pulsing glow for in-progress chapters
    if (this.chapter.status === 'in-progress') {
      const pulse = 0.3 + Math.sin(time * 0.005) * 0.3;
      this.baseMaterial.emissiveIntensity = pulse;
      this.glowMaterial.emissiveIntensity = pulse + 0.5;
    }

    // Checkmark for completed chapters (optional: add a visual indicator)
    if (this.chapter.status === 'completed') {
      const scale = 1 + Math.sin(time * 0.003) * 0.05;
      this.mesh.scale.copy(this.mesh.scale).multiplyScalar(scale / (1 + Math.sin((time - 16) * 0.003) * 0.05));
    }
  }
}

/**
 * ChapterNodeManager - Manages all chapter nodes in the scene
 */
export class ChapterNodeManager {
  nodes: Map<number, ChapterNode> = new Map();
  group: THREE.Group;

  constructor(scene: THREE.Scene) {
    this.group = new THREE.Group();
    scene.add(this.group);

    // Create a node for each chapter
    CHAPTERS.forEach((chapter) => {
      const node = new ChapterNode(chapter);
      this.nodes.set(chapter.id, node);
      this.group.add(node.mesh);
    });
  }

  /**
   * Get node by ID
   */
  getNode(id: number): ChapterNode | undefined {
    return this.nodes.get(id);
  }

  /**
   * Get all nodes
   */
  getAllNodes(): ChapterNode[] {
    return Array.from(this.nodes.values());
  }

  /**
   * Get intersected objects for raycasting
   */
  getIntersectableObjects(): THREE.Mesh[] {
    return Array.from(this.nodes.values()).map((node) => node.mesh);
  }

  /**
   * Get node by mesh object (for raycasting)
   */
  getNodeByMesh(mesh: THREE.Object3D): ChapterNode | undefined {
    return Array.from(this.nodes.values()).find((node) => node.mesh === mesh);
  }

  /**
   * Update all nodes
   */
  updateAll(time: number): void {
    this.nodes.forEach((node) => {
      node.update(time);
    });
  }

  /**
   * Clear all hover states
   */
  clearHovers(): void {
    this.nodes.forEach((node) => {
      if (node.isHovered) {
        node.setHovered(false);
      }
    });
  }

  /**
   * Update chapter status and propagate changes
   */
  updateChapterStatus(id: number, status: 'locked' | 'available' | 'in-progress' | 'completed'): void {
    const node = this.getNode(id);
    if (node) {
      node.setStatus(status);

      // Unlock next chapter when one is completed
      if (status === 'completed' && id < CHAPTERS.length) {
        const nextNode = this.getNode(id + 1);
        if (nextNode && nextNode.chapter.status === 'locked') {
          this.updateChapterStatus(id + 1, 'available');
        }
      }
    }
  }

  /**
   * Dispose of all resources
   */
  dispose(): void {
    this.nodes.forEach((node) => {
      node.mesh.geometry.dispose();
      node.baseMaterial.dispose();
      node.glowMaterial.dispose();
    });
    this.nodes.clear();
  }
}
