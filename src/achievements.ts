/**
 * Achievement System - Defines all achievements and logic
 *
 * Achievements are milestones that unlock as students progress
 * They serve as gamification rewards and motivation boosters
 */

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  category: 'milestone' | 'streak' | 'challenge' | 'score'
  condition: 'auto' | 'manual' // auto = system checks, manual = must be awarded
}

export const ACHIEVEMENTS: { [key: string]: Achievement } = {
  // Milestone achievements
  FIRST_LESSON: {
    id: 'first_lesson',
    name: '🎓 First Lesson',
    description: 'Complete your first lesson',
    icon: '🎓',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_1_COMPLETE: {
    id: 'chapter_1_complete',
    name: '✨ Chapter 1 Master',
    description: 'Complete all lessons in Chapter 1: Python Basics',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_2_COMPLETE: {
    id: 'chapter_2_complete',
    name: '✨ Chapter 2 Master',
    description: 'Complete all lessons in Chapter 2: Variables & Types',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_3_COMPLETE: {
    id: 'chapter_3_complete',
    name: '✨ Chapter 3 Master',
    description: 'Complete all lessons in Chapter 3: Logic & Control Flow',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_4_COMPLETE: {
    id: 'chapter_4_complete',
    name: '✨ Chapter 4 Master',
    description: 'Complete all lessons in Chapter 4: Repetition',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_5_COMPLETE: {
    id: 'chapter_5_complete',
    name: '✨ Chapter 5 Master',
    description: 'Complete all lessons in Chapter 5: Data Organization',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_6_COMPLETE: {
    id: 'chapter_6_complete',
    name: '✨ Chapter 6 Master',
    description: 'Complete all lessons in Chapter 6: Code Reuse',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_7_COMPLETE: {
    id: 'chapter_7_complete',
    name: '✨ Chapter 7 Master',
    description: 'Complete all lessons in Chapter 7: Real-World Skills',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_8_COMPLETE: {
    id: 'chapter_8_complete',
    name: '✨ Chapter 8 Master',
    description: 'Complete all lessons in Chapter 8: Beyond Basics',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_9_COMPLETE: {
    id: 'chapter_9_complete',
    name: '✨ Chapter 9 Master',
    description: 'Complete all lessons in Chapter 9: Advanced Concepts',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  CHAPTER_10_COMPLETE: {
    id: 'chapter_10_complete',
    name: '✨ Chapter 10 Master',
    description: 'Complete all lessons in Chapter 10: Building Projects',
    icon: '✨',
    category: 'milestone',
    condition: 'auto',
  },

  COURSE_COMPLETE: {
    id: 'course_complete',
    name: '🏆 Course Master',
    description: 'Complete all 10 chapters!',
    icon: '🏆',
    category: 'milestone',
    condition: 'auto',
  },

  // Challenge achievements
  QUIZ_ACE: {
    id: 'quiz_ace',
    name: '💯 Quiz Ace',
    description: 'Get 100% on any quiz',
    icon: '💯',
    category: 'challenge',
    condition: 'auto',
  },

  PERFECT_CHAPTER: {
    id: 'perfect_chapter',
    name: '⭐ Perfect Chapter',
    description: 'Get 100% on all quizzes in a chapter',
    icon: '⭐',
    category: 'challenge',
    condition: 'auto',
  },

  SPEED_LEARNER: {
    id: 'speed_learner',
    name: '⚡ Speed Learner',
    description: 'Complete a chapter in under 30 minutes',
    icon: '⚡',
    category: 'challenge',
    condition: 'auto',
  },

  // Streak achievements
  DAILY_LEARNER_3: {
    id: 'daily_learner_3',
    name: '🔥 3-Day Streak',
    description: 'Study 3 days in a row',
    icon: '🔥',
    category: 'streak',
    condition: 'auto',
  },

  DAILY_LEARNER_7: {
    id: 'daily_learner_7',
    name: '🔥 Week Warrior',
    description: 'Study 7 days in a row',
    icon: '🔥',
    category: 'streak',
    condition: 'auto',
  },

  DAILY_LEARNER_30: {
    id: 'daily_learner_30',
    name: '🔥 Month Monster',
    description: 'Study 30 days in a row',
    icon: '🔥',
    category: 'streak',
    condition: 'auto',
  },

  // Score achievements
  CONSISTENT_LEARNER: {
    id: 'consistent_learner',
    name: '📚 Consistent Learner',
    description: 'Maintain 80%+ average quiz score',
    icon: '📚',
    category: 'score',
    condition: 'auto',
  },

  SUPER_LEARNER: {
    id: 'super_learner',
    name: '🌟 Super Learner',
    description: 'Spend 3+ hours learning',
    icon: '🌟',
    category: 'score',
    condition: 'auto',
  },

  ULTRA_LEARNER: {
    id: 'ultra_learner',
    name: '💫 Ultra Learner',
    description: 'Spend 10+ hours learning',
    icon: '💫',
    category: 'score',
    condition: 'auto',
  },
}

export class AchievementManager {
  /**
   * Get all achievements
   */
  static getAllAchievements(): Achievement[] {
    return Object.values(ACHIEVEMENTS)
  }

  /**
   * Get achievement by ID
   */
  static getAchievement(id: string): Achievement | undefined {
    return ACHIEVEMENTS[id.toUpperCase().replace(/-/g, '_')]
  }

  /**
   * Get achievements by category
   */
  static getAchievementsByCategory(category: 'milestone' | 'streak' | 'challenge' | 'score'): Achievement[] {
    return Object.values(ACHIEVEMENTS).filter((a) => a.category === category)
  }

  /**
   * Check if achievement should be auto-awarded (for auto-unlock achievements)
   */
  static checkAutoAchievements(
    completedChapters: number[],
    averageQuizScore: number,
    totalTimeSpent: number,
    unlockedAchievements: string[]
  ): string[] {
    const newAchievements: string[] = []

    // First lesson
    if (completedChapters.length >= 1 && !unlockedAchievements.includes('FIRST_LESSON')) {
      newAchievements.push('FIRST_LESSON')
    }

    // Chapter completions
    for (let i = 1; i <= 10; i++) {
      const achievementId = `CHAPTER_${i}_COMPLETE`
      if (completedChapters.includes(i) && !unlockedAchievements.includes(achievementId)) {
        newAchievements.push(achievementId)
      }
    }

    // Course complete (all 10 chapters)
    if (completedChapters.length === 10 && !unlockedAchievements.includes('COURSE_COMPLETE')) {
      newAchievements.push('COURSE_COMPLETE')
    }

    // Time-based achievements
    const hours = Math.floor(totalTimeSpent / 60)
    if (hours >= 3 && !unlockedAchievements.includes('SUPER_LEARNER')) {
      newAchievements.push('SUPER_LEARNER')
    }
    if (hours >= 10 && !unlockedAchievements.includes('ULTRA_LEARNER')) {
      newAchievements.push('ULTRA_LEARNER')
    }

    // Score-based achievements
    if (averageQuizScore >= 80 && !unlockedAchievements.includes('CONSISTENT_LEARNER')) {
      newAchievements.push('CONSISTENT_LEARNER')
    }

    return newAchievements
  }

  /**
   * Get achievement display format
   */
  static formatAchievement(achievement: Achievement): string {
    return `${achievement.icon} ${achievement.name}`
  }

  /**
   * Get achievement description
   */
  static getDescription(achievement: Achievement): string {
    return achievement.description
  }

  /**
   * Calculate progress toward streak achievement
   * Returns { current: number, target: number, days: string[] }
   */
  static getStreakProgress(lastStudied: number[]): { current: number; target: number; percentage: number } {
    // lastStudied is array of timestamps for last studied dates
    // Count consecutive days from today backwards
    let current = 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today)
      checkDate.setDate(checkDate.getDate() - i)

      const hasStudiedThisDay = lastStudied.some((timestamp) => {
        const studiedDate = new Date(timestamp)
        studiedDate.setHours(0, 0, 0, 0)
        return studiedDate.getTime() === checkDate.getTime()
      })

      if (hasStudiedThisDay) {
        current++
      } else {
        break // Streak broken
      }
    }

    // Determine target based on current streak
    let target = 3
    if (current >= 7) target = 30
    else if (current >= 3) target = 7

    return {
      current,
      target,
      percentage: Math.round((current / target) * 100),
    }
  }

  /**
   * Get progress toward time-based achievement
   */
  static getTimeProgress(totalTimeSpent: number): { minutes: number; hours: number; nextMilestone: number; percentage: number } {
    const hours = Math.floor(totalTimeSpent / 60)
    const nextMilestone = hours >= 10 ? 10 : hours >= 3 ? 10 : 3

    return {
      minutes: totalTimeSpent,
      hours,
      nextMilestone,
      percentage: Math.round(((hours % 3) / 3) * 100),
    }
  }
}
