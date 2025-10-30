/**
 * StatsPanel - Displays statistics, achievements, and settings
 *
 * Responsible for:
 * - Showing overall progress
 * - Displaying achievements
 * - Rendering settings controls
 * - Handling user interactions with settings
 */

import { ProgressTracker } from './progressTracker'
import { ACHIEVEMENTS, AchievementManager } from './achievements'

export class StatsPanel {
  private container: HTMLElement
  private progressTracker: ProgressTracker
  private isOpen = false
  private statsButton: HTMLElement | null = null
  private panelElement: HTMLElement | null = null
  private closeCallback: (() => void) | null = null

  constructor(progressTracker: ProgressTracker) {
    this.progressTracker = progressTracker
    this.container = document.body
    this.createUI()
  }

  /**
   * Create all UI elements
   */
  private createUI(): void {
    // Create stats button (top-right)
    this.statsButton = document.createElement('button')
    this.statsButton.id = 'stats-button'
    this.statsButton.innerHTML = '📊'
    this.statsButton.title = 'View Statistics'
    this.statsButton.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: none;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-size: 24px;
      cursor: pointer;
      z-index: 1000;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    `
    this.statsButton.onmouseover = () => {
      this.statsButton!.style.transform = 'scale(1.1)'
      this.statsButton!.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)'
    }
    this.statsButton.onmouseout = () => {
      this.statsButton!.style.transform = 'scale(1)'
      this.statsButton!.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)'
    }
    this.statsButton.onclick = () => this.toggle()

    this.container.appendChild(this.statsButton)

    // Create stats panel (hidden initially)
    this.panelElement = document.createElement('div')
    this.panelElement.id = 'stats-panel'
    this.panelElement.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      width: 320px;
      background: rgba(20, 20, 40, 0.95);
      border: 2px solid #667eea;
      border-radius: 12px;
      color: white;
      font-family: 'Courier New', monospace;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      z-index: 1001;
      opacity: 0;
      transform: translateY(-10px) scale(0.95);
      transition: all 0.3s ease;
      pointer-events: none;
      max-height: 80vh;
      overflow-y: auto;
      padding: 0;
    `

    this.container.appendChild(this.panelElement)
    this.render()
  }

  /**
   * Render the panel content
   */
  private render(): void {
    if (!this.panelElement) return

    const stats = this.progressTracker.getStatistics()
    const achievements = this.progressTracker.getAchievements()

    const html = `
      <div style="padding: 16px; border-bottom: 1px solid #667eea;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <h3 style="margin: 0; color: #667eea; font-size: 16px;">📊 Statistics</h3>
          <button id="close-stats" style="background: none; border: none; color: #667eea; cursor: pointer; font-size: 20px; padding: 0;">✕</button>
        </div>
      </div>

      <!-- Overall Progress -->
      <div style="padding: 16px; border-bottom: 1px solid rgba(102, 126, 234, 0.3);">
        <div style="font-size: 12px; color: #aaa; margin-bottom: 8px;">OVERALL PROGRESS</div>
        <div style="font-size: 24px; font-weight: bold; color: #667eea; margin-bottom: 8px;">${stats.overallCompletion}%</div>
        <div style="width: 100%; height: 8px; background: rgba(102, 126, 234, 0.2); border-radius: 4px; overflow: hidden;">
          <div style="width: ${stats.overallCompletion}%; height: 100%; background: linear-gradient(90deg, #667eea, #764ba2); border-radius: 4px;"></div>
        </div>
      </div>

      <!-- Chapters -->
      <div style="padding: 16px; border-bottom: 1px solid rgba(102, 126, 234, 0.3);">
        <div style="font-size: 12px; color: #aaa; margin-bottom: 8px;">CHAPTERS</div>
        <div style="font-size: 16px; color: #fff;">${stats.completedChapters} / ${stats.totalChapters} Completed</div>
      </div>

      <!-- Quiz Scores -->
      <div style="padding: 16px; border-bottom: 1px solid rgba(102, 126, 234, 0.3);">
        <div style="font-size: 12px; color: #aaa; margin-bottom: 8px;">QUIZ AVERAGE</div>
        <div style="font-size: 16px; color: #fff;">${stats.averageQuizScore}%</div>
      </div>

      <!-- Time Spent -->
      <div style="padding: 16px; border-bottom: 1px solid rgba(102, 126, 234, 0.3);">
        <div style="font-size: 12px; color: #aaa; margin-bottom: 8px;">TIME SPENT</div>
        <div style="font-size: 16px; color: #fff;">${this.formatTime(stats.totalTimeSpent)}</div>
      </div>

      <!-- Last Studied -->
      <div style="padding: 16px; border-bottom: 1px solid rgba(102, 126, 234, 0.3);">
        <div style="font-size: 12px; color: #aaa; margin-bottom: 8px;">LAST STUDIED</div>
        <div style="font-size: 12px; color: #aaa;">${this.progressTracker.formatDate(stats.lastStudied)}</div>
      </div>

      <!-- Achievements -->
      <div style="padding: 16px; border-bottom: 1px solid rgba(102, 126, 234, 0.3);">
        <div style="font-size: 12px; color: #aaa; margin-bottom: 12px;">ACHIEVEMENTS (${achievements.length})</div>
        <div id="achievements-list" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11px;">
        </div>
      </div>

      <!-- Settings -->
      <div style="padding: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
        <button id="reset-button" style="padding: 8px; background: #666; border: 1px solid #888; border-radius: 4px; color: white; cursor: pointer; font-size: 11px; transition: all 0.2s;">↻ Reset</button>
        <button id="clear-button" style="padding: 8px; background: #c33; border: 1px solid #f00; border-radius: 4px; color: white; cursor: pointer; font-size: 11px; transition: all 0.2s;">🗑️ Clear</button>
      </div>
    `

    this.panelElement.innerHTML = html

    // Render achievements
    this.renderAchievements(achievements)

    // Wire up event listeners
    document.getElementById('close-stats')?.addEventListener('click', () => this.close())
    document.getElementById('reset-button')?.addEventListener('click', () => this.handleReset())
    document.getElementById('clear-button')?.addEventListener('click', () => this.handleClear())

    // Hover effects for buttons
    const resetBtn = document.getElementById('reset-button')
    if (resetBtn) {
      resetBtn.onmouseover = () => {
        resetBtn.style.background = '#777'
      }
      resetBtn.onmouseout = () => {
        resetBtn.style.background = '#666'
      }
    }

    const clearBtn = document.getElementById('clear-button')
    if (clearBtn) {
      clearBtn.onmouseover = () => {
        clearBtn.style.background = '#d44'
      }
      clearBtn.onmouseout = () => {
        clearBtn.style.background = '#c33'
      }
    }
  }

  /**
   * Render achievements list
   */
  private renderAchievements(unlockedIds: string[]): void {
    const list = document.getElementById('achievements-list')
    if (!list) return

    const allAchievements = AchievementManager.getAllAchievements()
    list.innerHTML = ''

    for (const achievement of allAchievements) {
      const isUnlocked = unlockedIds.includes(achievement.id.toUpperCase().replace(/-/g, '_'))
      const itemDiv = document.createElement('div')
      itemDiv.style.cssText = `
        padding: 8px;
        background: ${isUnlocked ? 'rgba(102, 126, 234, 0.2)' : 'rgba(100, 100, 100, 0.2)'};
        border: 1px solid ${isUnlocked ? '#667eea' : '#555'};
        border-radius: 4px;
        text-align: center;
        cursor: pointer;
        transition: all 0.2s;
        opacity: ${isUnlocked ? 1 : 0.5};
      `
      itemDiv.title = achievement.description
      itemDiv.textContent = achievement.icon

      itemDiv.onmouseover = () => {
        itemDiv.style.transform = 'scale(1.1)'
        itemDiv.style.background = isUnlocked ? 'rgba(102, 126, 234, 0.3)' : 'rgba(100, 100, 100, 0.3)'
      }
      itemDiv.onmouseout = () => {
        itemDiv.style.transform = 'scale(1)'
        itemDiv.style.background = isUnlocked ? 'rgba(102, 126, 234, 0.2)' : 'rgba(100, 100, 100, 0.2)'
      }

      list.appendChild(itemDiv)
    }
  }

  /**
   * Handle reset button
   */
  private handleReset(): void {
    if (this.progressTracker.resetProgress()) {
      this.render() // Refresh panel
      if (this.closeCallback) {
        this.closeCallback() // Notify scene to reload
      }
    }
  }

  /**
   * Handle clear button
   */
  private handleClear(): void {
    if (this.progressTracker.clearAllData()) {
      this.render() // Refresh panel
      if (this.closeCallback) {
        this.closeCallback() // Notify scene to reload
      }
    }
  }

  /**
   * Format minutes to readable time
   */
  private formatTime(minutes: number): string {
    if (minutes < 60) {
      return `${minutes}m`
    }
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (mins === 0) {
      return `${hours}h`
    }
    return `${hours}h ${mins}m`
  }

  /**
   * Toggle panel visibility
   */
  toggle(): void {
    if (this.isOpen) {
      this.close()
    } else {
      this.open()
    }
  }

  /**
   * Open the panel
   */
  open(): void {
    if (!this.panelElement) return
    this.isOpen = true
    this.render()
    this.panelElement.style.opacity = '1'
    this.panelElement.style.transform = 'translateY(0) scale(1)'
    this.panelElement.style.pointerEvents = 'auto'
  }

  /**
   * Close the panel
   */
  close(): void {
    if (!this.panelElement) return
    this.isOpen = false
    this.panelElement.style.opacity = '0'
    this.panelElement.style.transform = 'translateY(-10px) scale(0.95)'
    this.panelElement.style.pointerEvents = 'none'
  }

  /**
   * Register callback for when reset/clear is pressed
   */
  onDataCleared(callback: () => void): void {
    this.closeCallback = callback
  }

  /**
   * Update displayed statistics (call after progress changes)
   */
  updateDisplay(): void {
    if (this.isOpen) {
      this.render()
    }
  }

  /**
   * Check for new achievements and notify
   */
  checkAndDisplayNewAchievements(): void {
    const currentAchievements = this.progressTracker.getAchievements()
    const stats = this.progressTracker.getStatistics()

    const newAchievements = AchievementManager.checkAutoAchievements(
      this.progressTracker.getCompletedChapters(),
      stats.averageQuizScore,
      stats.totalTimeSpent,
      currentAchievements
    )

    for (const achievementId of newAchievements) {
      this.progressTracker.addAchievement(achievementId)
      this.showAchievementNotification(achievementId)
    }
  }

  /**
   * Show achievement unlock notification
   */
  private showAchievementNotification(achievementId: string): void {
    const achievement = ACHIEVEMENTS[achievementId]
    if (!achievement) return

    const notif = document.createElement('div')
    notif.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 16px 24px;
      border-radius: 8px;
      z-index: 2000;
      font-family: 'Courier New', monospace;
      font-size: 16px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
      animation: slideDown 0.3s ease;
    `
    notif.innerHTML = `🏆 ${achievement.name} - ${achievement.description}`
    document.body.appendChild(notif)

    // Add animation
    const style = document.createElement('style')
    style.textContent = `
      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      }
    `
    document.head.appendChild(style)

    // Auto-remove after 4 seconds
    setTimeout(() => {
      notif.style.transition = 'opacity 0.3s ease'
      notif.style.opacity = '0'
      setTimeout(() => notif.remove(), 300)
    }, 4000)
  }

  /**
   * Cleanup
   */
  dispose(): void {
    this.statsButton?.remove()
    this.panelElement?.remove()
  }
}
