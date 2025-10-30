# 📖 Customization Guide - How to Make Your Course

**Version:** 1.0
**Status:** ✅ Production Ready
**Last Updated:** October 31, 2025

---

## 🎯 Overview

This guide shows you how to customize the gamified Python learning course for your needs. You can:

- ✏️ **Edit course content** (chapters, lessons, code examples)
- ➕ **Add new chapters**
- 🎨 **Change colors and styling**
- 🏷️ **Modify achievement names and descriptions**
- ⚙️ **Adjust settings** (auto-save interval, storage keys)

No coding experience needed for most customizations!

---

## 📚 Table of Contents

1. [Editing Existing Content](#editing-existing-content)
2. [Adding New Chapters](#adding-new-chapters)
3. [Customizing Achievements](#customizing-achievements)
4. [Styling & Colors](#styling--colors)
5. [Settings & Configuration](#settings--configuration)
6. [Troubleshooting](#troubleshooting)

---

## 📝 Editing Existing Content

### Where Is Course Content Stored?

All course content is in **`src/chapters.ts`** - a simple data file (not code!).

### Finding a Chapter

Open `src/chapters.ts` and look for:

```typescript
{
  id: 1,
  name: 'Python Basics',
  emoji: '🐍',
  color: '#667eea',
  // ... more properties
  lessons: [
    {
      id: 1,
      title: 'What is Python?',
      content: 'Python is a high-level programming language...',
      // ... lesson properties
    }
  ]
}
```

### Editing a Lesson

Find the lesson you want to edit:

```typescript
{
  id: 1,
  title: 'What is Python?',
  content: `
Python is a high-level programming language created by Guido van Rossum.
It's known for its simplicity and readability...
  `,
  codeExamples: [
    {
      title: 'Your First Program',
      code: 'print("Hello, World!")',
      description: 'The simplest Python program'
    }
  ],
  quiz: {
    question: 'What year was Python created?',
    options: ['1989', '1991', '1995', '2000'],
    correctAnswer: 1, // Index of correct option (0-3)
    explanation: 'Python was first released in February 1991.'
  }
}
```

**To Edit:**
1. Open `src/chapters.ts`
2. Find the chapter number (Chapter 1 = `id: 1`)
3. Find the lesson in that chapter's `lessons: []` array
4. Edit the fields:
   - `title` - Lesson title (shown at top)
   - `content` - Main lesson text (can be multi-paragraph)
   - `codeExamples` - Code snippets for students to learn from
   - `quiz.question` - The quiz question
   - `quiz.options` - 4 answer choices
   - `quiz.correctAnswer` - Which option is correct (0-3)
   - `quiz.explanation` - Explanation shown after answering

### Adding a Code Example

In any lesson's `codeExamples` array:

```typescript
codeExamples: [
  // ... existing examples
  {
    title: 'Your Title Here',
    code: 'print("Your code here")',
    description: 'What this code does'
  }
]
```

**Tips:**
- Use backticks for multi-line code: `` `line1\nline2` ``
- Keep code examples under 10 lines (fit on screen)
- Include descriptive comments in code

### Editing Quiz Answers

```typescript
quiz: {
  question: 'What does this code do?',
  options: [
    'Option A (wrong)',
    'Option B (correct)',
    'Option C (wrong)',
    'Option D (wrong)'
  ],
  correctAnswer: 1,  // Index 1 = "Option B (correct)"
  explanation: 'This is why option B is correct...'
}
```

**Index Reference:**
- `correctAnswer: 0` → First option is correct
- `correctAnswer: 1` → Second option is correct
- `correctAnswer: 2` → Third option is correct
- `correctAnswer: 3` → Fourth option is correct

---

## ➕ Adding New Chapters

### Step 1: Plan Your Chapter

```
Chapter 11: Advanced Functions
├─ Lesson 1: Decorators
├─ Lesson 2: *args and **kwargs
└─ Lesson 3: Functional Programming
```

### Step 2: Create Chapter Object

In `src/chapters.ts`, add to the `CHAPTERS` array:

```typescript
export const CHAPTERS: Chapter[] = [
  // ... existing chapters (1-10)
  
  // NEW CHAPTER
  {
    id: 11,
    name: 'Advanced Functions',
    emoji: '⚙️',
    color: '#f093fb',  // New color (hex)
    geometry: 'pyramid',  // Shape: sphere, cube, torus, pyramid, icosahedron
    position: { x: 0, y: 8, z: 0 },  // 3D position
    status: 'available',
    completedLessons: 0,
    difficulty: 'advanced',
    lessons: [
      // Add lessons here (see next section)
    ]
  }
];
```

### Step 3: Add Lessons to New Chapter

```typescript
lessons: [
  {
    id: 1,
    title: 'What are Decorators?',
    content: `
Decorators are functions that modify other functions...

Key concepts:
- Function wrappers
- Preserving function behavior
- Adding extra functionality
    `,
    codeExamples: [
      {
        title: 'Simple Decorator',
        code: `def my_decorator(func):
    def wrapper():
        print("Something before")
        func()
        print("Something after")
    return wrapper`,
        description: 'A basic decorator that wraps a function'
      }
    ],
    quiz: {
      question: 'What does a decorator do?',
      options: [
        'Makes code look prettier',
        'Modifies or enhances a function',
        'Deletes a function',
        'None of the above'
      ],
      correctAnswer: 1,
      explanation: 'Decorators modify or enhance functions without changing their source code.'
    }
  },
  // ... more lessons
]
```

### Step 4: Update Difficulty Progression

The 10 existing chapters follow this progression:

```
1. Python Basics ..................... beginner
2. Variables & Types ................ beginner
3. Logic & Control Flow ............. beginner → intermediate
4. Repetition ....................... intermediate
5. Data Organization ................ intermediate
6. Code Reuse (Functions) ........... intermediate → advanced
7. Real-World Skills ................ advanced
8. Beyond Basics .................... advanced
9. Advanced Concepts ................ advanced
10. Building Projects ............... advanced
```

For new chapters, match this progression.

### Step 5: Assign 3D Position

New chapters need a 3D position for the scene:

```typescript
position: { x: 0, y: 8, z: 0 }
```

**Grid Layout:**
```
        (0, 8)    (5, 8)    (-5, 8)
           |         |         |
-8──────(0,0)──────(5,0)──────(0,0)──8
           |         |         |
        (0,-8)   (5,-8)   (-5,-8)
```

Choose unused positions for new chapters.

### Step 6: Test

1. Build: `npm run build`
2. Run: `npm run dev`
3. See new chapter in 3D scene
4. Click to preview

---

## 🎨 Customizing Achievements

### Where Are Achievements?

File: `src/achievements.ts`

```typescript
export const ACHIEVEMENTS: { [key: string]: Achievement } = {
  FIRST_LESSON: {
    id: 'first_lesson',
    name: '🎓 First Lesson',
    description: 'Complete your first lesson',
    icon: '🎓',
    category: 'milestone',
    condition: 'auto'
  },
  // ... more achievements
}
```

### Editing an Achievement

```typescript
CHAPTER_1_COMPLETE: {
  id: 'chapter_1_complete',
  name: '✨ Chapter 1 Master',      // ← Change this
  description: 'Complete all lessons in Chapter 1: Python Basics',  // ← Or this
  icon: '✨',                         // ← Change emoji
  category: 'milestone',              // ← milestone, streak, challenge, score
  condition: 'auto'
}
```

### Adding a New Achievement

```typescript
export const ACHIEVEMENTS = {
  // ... existing achievements
  
  // NEW ACHIEVEMENT
  MY_ACHIEVEMENT: {
    id: 'my_achievement',
    name: '🌟 My Custom Achievement',
    description: 'Description of what earns this achievement',
    icon: '🌟',
    category: 'milestone',  // or: streak, challenge, score
    condition: 'auto'  // or: manual (if you award it manually)
  }
}
```

### Achievement Categories Explained

```
'milestone'  - Completed something (chapters, lessons)
'streak'     - Consistent activity (daily learning, etc)
'challenge'  - Difficult task (perfect quiz, speed learning)
'score'      - Performance-based (high averages, long sessions)
```

### Making Achievement Auto-Unlock

Edit `AchievementManager.checkAutoAchievements()`:

```typescript
static checkAutoAchievements(...): string[] {
  const newAchievements: string[] = []
  
  // Example: Award achievement if 5+ chapters completed
  if (completedChapters.length >= 5 && 
      !unlockedAchievements.includes('MY_ACHIEVEMENT')) {
    newAchievements.push('MY_ACHIEVEMENT')
  }
  
  return newAchievements
}
```

---

## 🎨 Styling & Colors

### Chapter Colors

In `src/chapters.ts`, each chapter has a color:

```typescript
{
  id: 1,
  name: 'Python Basics',
  color: '#667eea',  // ← Hex color code
  // ...
}
```

**Color Palette (from current chapters):**
```
#667eea - Purple (Chapter 1)
#764ba2 - Dark Purple (Chapter 2)
#f093fb - Pink (Chapter 3)
#4facfe - Blue (Chapter 4)
#00f2fe - Cyan (Chapter 5)
#43e97b - Green (Chapter 6)
#fa709a - Red (Chapter 7)
#fee140 - Yellow (Chapter 8)
#30cfd0 - Teal (Chapter 9)
#330867 - Deep Purple (Chapter 10)
```

To change: Replace hex code in chapter definition.

### UI Colors

Edit `src/statsPanel.ts` for dashboard colors:

```typescript
this.statsButton.style.cssText = `
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  // Change these hex codes ↑
`
```

### 3D Node Colors

In `src/chapterNodes.ts`:

```typescript
const baseMaterial = new THREE.MeshStandardMaterial({
  color: chapter.color,  // Uses chapter color
  // ...
})
```

---

## ⚙️ Settings & Configuration

### Auto-Save Interval

In `src/progressTracker.ts`:

```typescript
private AUTO_SAVE_INTERVAL = 30000  // 30 seconds

// Change to any milliseconds value:
private AUTO_SAVE_INTERVAL = 60000  // 60 seconds
private AUTO_SAVE_INTERVAL = 10000  // 10 seconds
```

### Storage Keys

In `src/progressTracker.ts`:

```typescript
private STORAGE_KEY = 'python-course-progress'
private BACKUP_KEY = 'python-course-backup'

// Change to unique keys if hosting multiple courses:
private STORAGE_KEY = 'spanish-course-progress'
private BACKUP_KEY = 'spanish-course-backup'
```

### Camera Position

In `src/scene.ts`:

```typescript
this.camera.position.set(0, 0, 25);  // x, y, z

// Adjust to see different parts of scene:
this.camera.position.set(0, 0, 30);  // Further away
this.camera.position.set(0, 5, 25);  // Higher up
```

### Particle Count

In `src/scene.ts`:

```typescript
const particleCount = 500;  // ← Change this

// More = more effects but slower performance
```

### Scene Background

In `src/scene.ts`:

```typescript
this.scene.background = new THREE.Color(0x0a0e27);  // Dark blue

// Change to any hex color:
this.scene.background = new THREE.Color(0x1a1a2e);  // Darker
this.scene.background = new THREE.Color(0x0f3460);  // Deep blue
```

---

## 🐛 Troubleshooting

### "Build Error: Cannot find module"

**Problem:** After editing, build fails
**Solution:**
```bash
npm run build  # Check error message
# Usually a typo in chapter.ts
# Look for missing commas or quotes
```

### New Chapter Not Appearing

**Problem:** Added chapter but don't see it in scene
**Solution:**
1. Check chapter ID is unique (not duplicate)
2. Check position isn't overlapping with existing chapter
3. Rebuild: `npm run build`
4. Restart: `npm run dev`

### Achievement Not Unlocking

**Problem:** Did something but achievement didn't unlock
**Solution:**
1. Check achievement condition in `achievements.ts`
2. Verify it's in `checkAutoAchievements()` method
3. Check spelling of achievement ID matches
4. Reload browser (clear cache)

### Lesson Not Displaying

**Problem:** Click chapter but lesson doesn't show
**Solution:**
1. Check lesson has all required fields (title, content, etc)
2. Check quiz options array has exactly 4 items
3. Check correctAnswer is 0-3
4. Check no syntax errors (TypeScript should catch these)

### Quiz Answer Always Wrong

**Problem:** Correct answer shows as wrong
**Solution:**
1. Check `correctAnswer` index matches right option
   - `correctAnswer: 0` = 1st option
   - `correctAnswer: 1` = 2nd option
   - `correctAnswer: 2` = 3rd option
   - `correctAnswer: 3` = 4th option
2. Check options array order matches quiz

---

## 💡 Tips & Best Practices

### Content Writing

✅ **Do:**
- Keep lessons 2-3 paragraphs
- Use simple, clear language
- Include 2-3 code examples per lesson
- End with a quiz
- Use consistent terminology

❌ **Don't:**
- Make lessons too long (overwhelm students)
- Use unexplained jargon
- Include more than 10 lines of code per example
- Skip quizzes (they help learning)

### Code Examples

✅ **Good:**
```python
name = "Alice"
age = 25
print(f"{name} is {age} years old")
```

❌ **Too Complex:**
```python
def complex_func(x, y, z):
    return sum([i**2 for i in range(x, y, z)])
```

### Achievement Design

✅ **Good progression:**
- First Lesson (easy - automatic)
- Chapter Masters (progressive - get as you complete)
- Perfect Chapter (challenging - requires skill)
- Course Master (capstone - ultimate goal)

❌ **Bad:**
- Too many achievements (confusing)
- Impossible conditions (discouraging)
- No clear progression (no feeling of growth)

---

## 🚀 Testing Your Changes

### Quick Test Cycle

```bash
# 1. Edit a lesson
vim src/chapters.ts

# 2. Build (checks for errors)
npm run build

# 3. Run
npm run dev

# 4. Test in browser
# - Complete lesson
# - Check stats
# - Reload to verify persistence
```

### Rollback if Something Breaks

```bash
# See what you changed
git diff src/chapters.ts

# Revert if needed
git checkout src/chapters.ts

# Or manually fix the typo/error
```

---

## 📞 Common Customizations

### Change Course Name

In `index.html`:
```html
<title>Python Mastery - Learn Python Like Never Before</title>
```

### Change Course Duration Estimate

In lesson content, add: "⏱️ Estimated time: 30 minutes"

### Add Prerequisites

In lesson content, add: "📋 Prerequisites: Completed Chapter X"

### Add Resources

In lesson content, add:
```
📚 Further Reading:
- [Python Docs](https://python.org)
- [PEP 8 Style Guide](https://pep8.org)
```

---

## ✅ Validation Checklist

Before deploying custom course:

- [ ] All chapters have unique IDs
- [ ] All lessons have content
- [ ] All quizzes have 4 options
- [ ] All correctAnswer values are 0-3
- [ ] No syntax errors in chapters.ts
- [ ] All chapter positions are unique
- [ ] All chapter colors are valid hex codes
- [ ] Build completes: `npm run build`
- [ ] App runs: `npm run dev`
- [ ] Can complete a chapter
- [ ] Stats panel works
- [ ] Progress persists on reload

---

## 🎓 Next Steps

1. **Edit existing lessons** - Start simple
2. **Test thoroughly** - Make sure everything works
3. **Add a new chapter** - Expand the course
4. **Deploy** - Share with students!

---

## 📖 Related Documentation

- **Teacher Guide:** `TEACHER_GUIDE.md`
- **Deployment Guide:** `DEPLOYMENT_GUIDE.md`
- **Technical Guide:** `TECHNICAL_GUIDE.md`
- **Architecture:** See `PHASE*_COMPLETE.md` files

---

**Created:** October 31, 2025
**Status:** ✅ Complete
**Difficulty:** 🟢 Easy (no coding required for most customizations)
