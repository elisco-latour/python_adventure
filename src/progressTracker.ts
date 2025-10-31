/**
 * ProgressTracker - Manages course progress persistence using localStorage
 *
 * Responsible for:
 * - Saving and loading progress data from localStorage
 * - Tracking completed chapters and lessons
 * - Managing quiz scores
 * - Calculating statistics
 * - Auto-saving progress
 * - Handling achievements
 */

interface ChapterProgressData {
  completedLessons: number
  quizScores: number[]
  timeSpent: number // in minutes
  started: number // timestamp
  completed?: number // timestamp
}

interface ProgressData {
  // Completion tracking
  completedChapters: number[]
  chapterProgress: { [key: number]: ChapterProgressData }

  // Overall stats
  totalTimeSpent: number // in minutes
  overallCompletion: number // 0-100
  lastStudied: number // timestamp

  // Achievements
  achievements: string[]

  // Metadata
  version: number
  createdAt: number // timestamp
  updatedAt: number // timestamp
}

export class ProgressTracker {
  private data: ProgressData
  private autoSaveInterval: ReturnType<typeof setInterval> | null = null
  private sessionStartTime: number = Date.now()
  private STORAGE_KEY = 'python-course-progress'
  private BACKUP_KEY = 'python-course-backup'
  private AUTO_SAVE_INTERVAL = 30000 // 30 seconds

  constructor() {
    this.data = this.getDefaultData()
  }

  /**
   * Create default/empty progress data
   */
  private getDefaultData(): ProgressData {
    return {
      completedChapters: [],
      chapterProgress: {},
      totalTimeSpent: 0,
      overallCompletion: 0,
      lastStudied: Date.now(),
      achievements: [],
      version: 1,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
  }

  /**
   * Static method to load progress from localStorage
   */
  static load(): ProgressTracker {
    const tracker = new ProgressTracker()
    tracker.restore()
    return tracker
  }

  /**
   * Restore data from localStorage
   */
  restore(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Validate data structure
        if (this.isValidData(parsed)) {
          this.data = parsed
          console.log('✅ Progress restored from localStorage')
        } else {
          console.warn('⚠️ Invalid data format, creating backup and starting fresh')
          this.createBackup()
          this.data = this.getDefaultData()
        }
      }
    } catch (error) {
      console.error('❌ Error loading progress:', error)
      // Try to restore from backup
      this.loadBackup()
    }
  }

  /**
   * Load from backup if main data is corrupted
   */
  private loadBackup(): void {
    try {
      const backup = localStorage.getItem(this.BACKUP_KEY)
      if (backup) {
        const parsed = JSON.parse(backup)
        if (this.isValidData(parsed)) {
          this.data = parsed
          console.log('✅ Progress restored from backup')
          return
        }
      }
    } catch (error) {
      console.error('❌ Backup also corrupted:', error)
    }
    // If all else fails, start fresh
    this.data = this.getDefaultData()
  }

  /**
   * Validate data structure
   */
  private isValidData(data: any): boolean {
    return (
      data &&
      typeof data === 'object' &&
      Array.isArray(data.completedChapters) &&
      typeof data.chapterProgress === 'object' &&
      typeof data.totalTimeSpent === 'number' &&
      typeof data.overallCompletion === 'number' &&
      Array.isArray(data.achievements)
    )
  }

  /**
   * Save data to localStorage (also creates backup)
   */
  save(): void {
    try {
      this.data.updatedAt = Date.now()
      const json = JSON.stringify(this.data)
      console.log(`[ProgressTracker.save] Attempting to save ${json.length} bytes to localStorage`);
      console.log(`[ProgressTracker.save] Data being saved:`, this.data);
      
      localStorage.setItem(this.STORAGE_KEY, json)
      console.log(`[ProgressTracker.save] ✅ Successfully saved to key: ${this.STORAGE_KEY}`);
      
      // Create backup every save
      localStorage.setItem(this.BACKUP_KEY, json)
      console.log(`[ProgressTracker.save] ✅ Successfully saved backup to key: ${this.BACKUP_KEY}`);
      
      // Verify data was actually saved
      const verifyMain = localStorage.getItem(this.STORAGE_KEY);
      const verifyBackup = localStorage.getItem(this.BACKUP_KEY);
      console.log(`[ProgressTracker.save] ✅ Verification - Main storage exists:`, !!verifyMain);
      console.log(`[ProgressTracker.save] ✅ Verification - Backup storage exists:`, !!verifyBackup);
      
      console.log('💾 Progress saved')
    } catch (error) {
      console.error('❌ Error saving progress:', error)
      if (error instanceof Error && error.message.includes('quota')) {
        console.error('Storage quota exceeded!')
        this.clearOldBackups()
      }
    }
  }

  /**
   * Create a manual backup
   */
  private createBackup(): void {
    try {
      const json = JSON.stringify(this.data)
      localStorage.setItem(this.BACKUP_KEY, json)
    } catch (error) {
      console.error('Error creating backup:', error)
    }
  }

  /**
   * Clear old backups to free storage space
   */
  private clearOldBackups(): void {
    try {
      localStorage.removeItem(this.BACKUP_KEY)
      console.log('Cleared old backups to free space')
    } catch (error) {
      console.error('Error clearing backups:', error)
    }
  }

  /**
   * Start auto-save loop (call on app initialization)
   */
  startAutoSave(): void {
    if (this.autoSaveInterval) {
      return // Already running
    }
    this.autoSaveInterval = setInterval(() => {
      this.save()
    }, this.AUTO_SAVE_INTERVAL)
    console.log('🔄 Auto-save started (every 30s)')
  }

  /**
   * Stop auto-save loop
   */
  stopAutoSave(): void {
    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval)
      this.autoSaveInterval = null
      console.log('⏹️ Auto-save stopped')
    }
  }

  /**
   * Mark a chapter as started
   */
  startChapter(chapterId: number): void {
    if (!this.data.chapterProgress[chapterId]) {
      this.data.chapterProgress[chapterId] = {
        completedLessons: 0,
        quizScores: [],
        timeSpent: 0,
        started: Date.now(),
      }
    }
  }

  /**
   * Mark a chapter as completed
   */
  completeChapter(chapterId: number): void {
    console.log(`[ProgressTracker] completeChapter() called with chapterId: ${chapterId}`);
    
    this.startChapter(chapterId)
    const progress = this.data.chapterProgress[chapterId]
    console.log(`[ProgressTracker] Chapter progress object:`, progress);
    
    progress.completed = Date.now()
    console.log(`[ProgressTracker] Set completed timestamp to ${progress.completed}`);

    // Add to completed chapters if not already there
    if (!this.data.completedChapters.includes(chapterId)) {
      this.data.completedChapters.push(chapterId)
      this.data.completedChapters.sort((a, b) => a - b)
      console.log(`[ProgressTracker] Added chapter ${chapterId} to completedChapters:`, this.data.completedChapters);
    } else {
      console.log(`[ProgressTracker] Chapter ${chapterId} already in completedChapters`);
    }

    // Update overall completion
    this.calculateCompletion()
    console.log(`[ProgressTracker] Updated overall completion to: ${this.data.overallCompletion}%`);
    
    console.log(`[ProgressTracker] Calling save()...`);
    this.save()
    console.log(`[ProgressTracker] Save completed`);
  }

  /**
   * Record a quiz score for a lesson
   */
  recordQuizScore(chapterId: number, lessonIndex: number, score: number): void {
    this.startChapter(chapterId)
    const progress = this.data.chapterProgress[chapterId]

    // Ensure quizScores array is large enough
    while (progress.quizScores.length <= lessonIndex) {
      progress.quizScores.push(0)
    }

    progress.quizScores[lessonIndex] = score
    this.save()
  }

  /**
   * Get average quiz score for a chapter
   */
  getChapterQuizAverage(chapterId: number): number {
    const progress = this.data.chapterProgress[chapterId]
    if (!progress || progress.quizScores.length === 0) {
      return 0
    }
    const sum = progress.quizScores.reduce((a, b) => a + b, 0)
    return Math.round(sum / progress.quizScores.length)
  }

  /**
   * Update time spent on a chapter
   */
  updateTimeSpent(chapterId: number, minutes: number): void {
    this.startChapter(chapterId)
    const progress = this.data.chapterProgress[chapterId]
    progress.timeSpent += minutes

    // Update total time spent
    this.data.totalTimeSpent += minutes
    this.data.lastStudied = Date.now()
    this.save()
  }

  /**
   * Calculate overall completion percentage
   */
  calculateCompletion(): number {
    const total = 10 // Total chapters (hardcoded, could be dynamic)
    const completed = this.data.completedChapters.length
    this.data.overallCompletion = Math.round((completed / total) * 100)
    return this.data.overallCompletion
  }

  /**
   * Get overall statistics
   */
  getStatistics() {
    return {
      completedChapters: this.data.completedChapters.length,
      totalChapters: 10,
      overallCompletion: this.calculateCompletion(),
      totalTimeSpent: this.data.totalTimeSpent,
      averageQuizScore: this.calculateAverageQuizScore(),
      lastStudied: this.data.lastStudied,
      createdAt: this.data.createdAt,
      achievements: this.data.achievements.length,
    }
  }

  /**
   * Calculate average quiz score across all chapters
   */
  private calculateAverageQuizScore(): number {
    const allScores: number[] = []
    for (const chapterId in this.data.chapterProgress) {
      const scores = this.data.chapterProgress[parseInt(chapterId)].quizScores
      allScores.push(...scores)
    }
    if (allScores.length === 0) return 0
    const sum = allScores.reduce((a, b) => a + b, 0)
    return Math.round(sum / allScores.length)
  }

  /**
   * Add an achievement
   */
  addAchievement(achievementId: string): boolean {
    if (!this.data.achievements.includes(achievementId)) {
      this.data.achievements.push(achievementId)
      this.save()
      console.log(`🏆 Achievement unlocked: ${achievementId}`)
      return true
    }
    return false
  }

  /**
   * Check if achievement is unlocked
   */
  hasAchievement(achievementId: string): boolean {
    return this.data.achievements.includes(achievementId)
  }

  /**
   * Get all achievements
   */
  getAchievements(): string[] {
    return [...this.data.achievements]
  }

  /**
   * Check if chapter is completed
   */
  isChapterCompleted(chapterId: number): boolean {
    return this.data.completedChapters.includes(chapterId)
  }

  /**
   * Get all completed chapters
   */
  getCompletedChapters(): number[] {
    return [...this.data.completedChapters]
  }

  /**
   * Get chapter progress
   */
  getChapterProgress(chapterId: number) {
    return this.data.chapterProgress[chapterId] || null
  }

  /**
   * Reset all progress (destructive!)
   */
  resetProgress(): boolean {
    const confirm = window.confirm(
      '⚠️ Are you sure? This will delete all your progress.\n\nA backup will be created.'
    )
    if (!confirm) return false

    try {
      this.createBackup()
      this.data = this.getDefaultData()
      this.save()
      console.log('🔄 Progress reset (backup saved)')
      return true
    } catch (error) {
      console.error('Error resetting progress:', error)
      return false
    }
  }

  /**
   * Clear all data (destructive!)
   */
  clearAllData(): boolean {
    const confirm = window.confirm(
      '⚠️ This will permanently delete all progress and data.\n\nThis cannot be undone!'
    )
    if (!confirm) return false

    try {
      localStorage.removeItem(this.STORAGE_KEY)
      localStorage.removeItem(this.BACKUP_KEY)
      this.data = this.getDefaultData()
      console.log('🗑️ All data cleared')
      return true
    } catch (error) {
      console.error('Error clearing data:', error)
      return false
    }
  }

  /**
   * Export progress as JSON (for backup/sharing)
   */
  exportData(): string {
    return JSON.stringify(this.data, null, 2)
  }

  /**
   * Import progress from JSON (for restore/sharing)
   */
  importData(json: string): boolean {
    try {
      const imported = JSON.parse(json)
      if (this.isValidData(imported)) {
        this.data = imported
        this.save()
        console.log('✅ Data imported successfully')
        return true
      } else {
        console.error('❌ Invalid data format')
        return false
      }
    } catch (error) {
      console.error('❌ Error importing data:', error)
      return false
    }
  }

  /**
   * Get raw data object (for debugging)
   */
  getData(): ProgressData {
    return JSON.parse(JSON.stringify(this.data))
  }

  /**
   * Get session duration in minutes
   */
  getSessionDuration(): number {
    return Math.floor((Date.now() - this.sessionStartTime) / 60000)
  }

  /**
   * Format timestamp to readable date
   */
  formatDate(timestamp: number): string {
    const date = new Date(timestamp)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return `Today ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  /**
   * Cleanup on app close
   */
  dispose(): void {
    this.stopAutoSave()
    this.save()
  }
}
