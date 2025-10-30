/**
 * Input Management System
 * Handles mouse events, raycasting, and interaction with 3D scene
 */

import * as THREE from 'three';
import { ChapterNodeManager } from './chapterNodes';
import type { ChapterNode } from './chapterNodes';

export interface InputConfig {
  camera: THREE.Camera;
  renderer: THREE.WebGLRenderer;
  nodeManager: ChapterNodeManager;
}

export class InputManager {
  private raycaster: THREE.Raycaster;
  private mouse: THREE.Vector2;
  private camera: THREE.Camera;
  private renderer: THREE.WebGLRenderer;
  private nodeManager: ChapterNodeManager;
  
  // State
  private hoveredNode: ChapterNode | null = null;
  private selectedNode: ChapterNode | null = null;
  
  // Callbacks
  onChapterHovered: (node: ChapterNode | null) => void = () => {};
  onChapterSelected: (node: ChapterNode) => void = () => {};
  onChapterDeselected: () => void = () => {};

  constructor(config: InputConfig) {
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.camera = config.camera;
    this.renderer = config.renderer;
    this.nodeManager = config.nodeManager;

    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    // Mouse move for hover detection
    document.addEventListener('mousemove', this.onMouseMove.bind(this));

    // Mouse click for selection
    document.addEventListener('click', this.onClick.bind(this));

    // Window resize for raycaster updates
    window.addEventListener('resize', this.onWindowResize.bind(this));
  }

  private onMouseMove(event: MouseEvent): void {
    // Calculate mouse position in normalized device coordinates (-1 to 1)
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    // Update raycaster with camera and mouse
    this.raycaster.setFromCamera(this.mouse, this.camera);

    // Get all intersectable objects from node manager
    const intersectableObjects = this.nodeManager.getIntersectableObjects();
    const intersects = this.raycaster.intersectObjects(intersectableObjects);

    // Check if we're hovering over a node
    let newHoveredNode: ChapterNode | null = null;

    if (intersects.length > 0) {
      const intersectedMesh = intersects[0].object;
      const node = this.nodeManager.getNodeByMesh(intersectedMesh);
      
      if (node && node.chapter.status !== 'locked') {
        newHoveredNode = node;
      }
    }

    // Update hover state if changed
    if (newHoveredNode !== this.hoveredNode) {
      if (this.hoveredNode) {
        this.hoveredNode.setHovered(false);
      }
      
      this.hoveredNode = newHoveredNode;
      
      if (this.hoveredNode) {
        this.hoveredNode.setHovered(true);
      }

      // Trigger callback
      this.onChapterHovered(this.hoveredNode);
    }

    // Update cursor style
    this.renderer.domElement.style.cursor = 
      this.hoveredNode && this.hoveredNode.chapter.status !== 'locked' ? 'pointer' : 'default';
  }

  private onClick(): void {
    if (!this.hoveredNode) {
      // Deselect if clicking on empty space
      if (this.selectedNode) {
        this.selectedNode = null;
        this.onChapterDeselected();
      }
      return;
    }

    // Don't click on locked chapters
    if (this.hoveredNode.chapter.status === 'locked') {
      return;
    }

    // Select the hovered node
    this.selectedNode = this.hoveredNode;
    this.onChapterSelected(this.selectedNode);
  }

  private onWindowResize(): void {
    // Raycaster will automatically adapt since we recalculate mouse position
    // on every mousemove event
  }

  /**
   * Get currently hovered node
   */
  getHoveredNode(): ChapterNode | null {
    return this.hoveredNode;
  }

  /**
   * Get currently selected node
   */
  getSelectedNode(): ChapterNode | null {
    return this.selectedNode;
  }

  /**
   * Deselect current node
   */
  deselect(): void {
    this.selectedNode = null;
  }

  /**
   * Clean up event listeners
   */
  dispose(): void {
    document.removeEventListener('mousemove', this.onMouseMove.bind(this));
    document.removeEventListener('click', this.onClick.bind(this));
    window.removeEventListener('resize', this.onWindowResize.bind(this));
  }
}
