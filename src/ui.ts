/**
 * Tooltip & UI System
 * Displays chapter info, lesson count, and status on hover/selection
 */

import type { ChapterNode } from './chapterNodes';

export interface TooltipConfig {
  container?: HTMLElement;
}

export class UIManager {
  private container: HTMLElement;
  private tooltipElement: HTMLElement;
  private infoPanel: HTMLElement;

  constructor(config: TooltipConfig = {}) {
    this.container = config.container || document.body;
    this.tooltipElement = this.createTooltip();
    this.infoPanel = this.createInfoPanel();
    
    this.container.appendChild(this.tooltipElement);
    this.container.appendChild(this.infoPanel);
  }

  /**
   * Create tooltip element
   */
  private createTooltip(): HTMLElement {
    const tooltip = document.createElement('div');
    tooltip.id = 'chapter-tooltip';
    tooltip.style.cssText = `
      position: fixed;
      background: rgba(0, 0, 0, 0.95);
      color: white;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-family: Arial, sans-serif;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.2s;
      z-index: 1000;
      border: 2px solid rgba(255, 255, 255, 0.2);
      max-width: 250px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
    `;
    return tooltip;
  }

  /**
   * Create info panel for selected chapter
   */
  private createInfoPanel(): HTMLElement {
    const panel = document.createElement('div');
    panel.id = 'chapter-info-panel';
    panel.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 20px;
      border-radius: 12px;
      font-family: Arial, sans-serif;
      z-index: 999;
      max-width: 350px;
      border: 2px solid rgba(255, 255, 255, 0.2);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
      display: none;
      max-height: 80vh;
      overflow-y: auto;
    `;
    return panel;
  }

  /**
   * Show tooltip at mouse position
   */
  showTooltip(node: ChapterNode, mouseX: number, mouseY: number): void {
    const chapter = node.chapter;
    const statusEmoji = this.getStatusEmoji(chapter.status);
    const statusText = this.getStatusText(chapter.status);

    let content = `
      <div style="font-weight: bold; font-size: 16px; margin-bottom: 4px;">
        ${chapter.emoji} ${chapter.name}
      </div>
      <div style="font-size: 12px; color: rgba(255, 255, 255, 0.7); margin-bottom: 8px;">
        ${statusEmoji} ${statusText}
      </div>
      <div style="font-size: 12px; color: rgba(255, 255, 255, 0.8);">
        ${chapter.description}
      </div>
      <div style="font-size: 11px; color: rgba(255, 255, 255, 0.6); margin-top: 8px;">
        📚 ${chapter.lessons.length} lessons • Difficulty: ${chapter.difficulty}
      </div>
    `;

    this.tooltipElement.innerHTML = content;
    this.tooltipElement.style.opacity = '1';
    this.tooltipElement.style.left = (mouseX + 10) + 'px';
    this.tooltipElement.style.top = (mouseY + 10) + 'px';
  }

  /**
   * Hide tooltip
   */
  hideTooltip(): void {
    this.tooltipElement.style.opacity = '0';
  }

  /**
   * Show chapter info panel
   */
  showChapterInfo(node: ChapterNode): void {
    const chapter = node.chapter;
    const statusEmoji = this.getStatusEmoji(chapter.status);
    const statusText = this.getStatusText(chapter.status);
    const lessonProgress = `${chapter.completedLessons || 0}/${chapter.lessons.length}`;

    let content = `
      <div style="text-align: center; margin-bottom: 16px;">
        <div style="font-size: 36px; margin-bottom: 8px;">${chapter.emoji}</div>
        <div style="font-size: 20px; font-weight: bold;">${chapter.name}</div>
        <div style="font-size: 12px; color: rgba(255, 255, 255, 0.7); margin-top: 4px;">
          ${statusEmoji} ${statusText}
        </div>
      </div>

      <div style="background: rgba(255, 255, 255, 0.05); padding: 12px; border-radius: 6px; margin-bottom: 16px;">
        <div style="font-size: 12px; color: rgba(255, 255, 255, 0.8); line-height: 1.5;">
          ${chapter.description}
        </div>
      </div>

      <div style="font-size: 12px; color: rgba(255, 255, 255, 0.8);">
        <div style="margin-bottom: 8px;">
          <span style="color: rgba(255, 255, 255, 0.6);">Lessons Completed:</span>
          <span style="float: right; font-weight: bold;">${lessonProgress}</span>
        </div>
        <div style="background: rgba(255, 255, 255, 0.1); height: 8px; border-radius: 4px; overflow: hidden;">
          <div style="background: linear-gradient(90deg, #4CAF50, #45a049); height: 100%; width: ${((chapter.completedLessons || 0) / chapter.lessons.length) * 100}%; transition: width 0.3s;"></div>
        </div>
      </div>

      <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(255, 255, 255, 0.1);">
        <div style="font-size: 13px; font-weight: bold; margin-bottom: 8px;">Lessons in this chapter:</div>
        <div style="font-size: 12px;">
          ${chapter.lessons.map((lesson) => `
            <div style="margin: 6px 0; padding: 6px; background: rgba(255, 255, 255, 0.03); border-radius: 4px;">
              ✓ ${lesson.title}
            </div>
          `).join('')}
        </div>
      </div>

      <div style="margin-top: 16px; text-align: center;">
        ${chapter.status === 'locked' ? `
          <div style="font-size: 12px; color: #FFA726; padding: 8px; background: rgba(255, 152, 0, 0.1); border-radius: 4px;">
            🔒 Complete previous chapter to unlock
          </div>
        ` : `
          <button id="start-chapter-btn" style="
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            font-size: 13px;
            font-weight: bold;
            cursor: pointer;
            width: 100%;
            transition: transform 0.2s;
          " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
            ▶ ${chapter.status === 'completed' ? '✓ Review Chapter' : 'Start Learning'}
          </button>
        `}
      </div>
    `;

    this.infoPanel.innerHTML = content;
    this.infoPanel.style.display = 'block';
  }

  /**
   * Hide chapter info panel
   */
  hideChapterInfo(): void {
    this.infoPanel.style.display = 'none';
  }

  /**
   * Get emoji for chapter status
   */
  private getStatusEmoji(status: string): string {
    const emojis: { [key: string]: string } = {
      locked: '🔒',
      available: '🔓',
      'in-progress': '▶️',
      completed: '✅',
    };
    return emojis[status] || '❓';
  }

  /**
   * Get readable status text
   */
  private getStatusText(status: string): string {
    const texts: { [key: string]: string } = {
      locked: 'Locked',
      available: 'Available',
      'in-progress': 'In Progress',
      completed: 'Completed',
    };
    return texts[status] || 'Unknown';
  }

  /**
   * Update tooltip position (for following mouse)
   */
  updateTooltipPosition(mouseX: number, mouseY: number): void {
    if (this.tooltipElement.style.opacity !== '0') {
      this.tooltipElement.style.left = (mouseX + 10) + 'px';
      this.tooltipElement.style.top = (mouseY + 10) + 'px';
    }
  }

  /**
   * Get start chapter button element
   */
  getStartButton(): HTMLButtonElement | null {
    return document.getElementById('start-chapter-btn') as HTMLButtonElement | null;
  }

  /**
   * Dispose of UI elements
   */
  dispose(): void {
    this.tooltipElement.remove();
    this.infoPanel.remove();
  }
}
