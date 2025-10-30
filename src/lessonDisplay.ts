/**
 * Lesson Display System
 * Handles displaying lessons, code examples, and quizzes
 */

import type { Chapter, CodeExample, Quiz } from './chapters';

export class LessonDisplay {
  private container: HTMLElement;
  private isOpen: boolean = false;
  private currentChapter: Chapter | null = null;
  private currentLessonIndex: number = 0;

  constructor() {
    this.container = this.createContainer();
    document.body.appendChild(this.container);
  }

  /**
   * Create the lesson display container
   */
  private createContainer(): HTMLElement {
    const container = document.createElement('div');
    container.id = 'lesson-display';
    container.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.95);
      z-index: 2000;
      display: none;
      overflow-y: auto;
      animation: fadeIn 0.3s ease-in;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes slideIn {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      
      .lesson-content {
        animation: slideIn 0.3s ease-out;
      }
    `;
    document.head.appendChild(style);

    return container;
  }

  /**
   * Open lesson display for a chapter
   */
  openLesson(chapter: Chapter): void {
    this.currentChapter = chapter;
    this.currentLessonIndex = 0;
    this.isOpen = true;
    this.render();
    this.container.style.display = 'block';
  }

  /**
   * Close lesson display
   */
  closeLesson(): void {
    this.isOpen = false;
    this.container.style.display = 'none';
    this.currentChapter = null;
  }

  /**
   * Navigate to next lesson
   */
  nextLesson(): void {
    if (this.currentChapter && this.currentLessonIndex < this.currentChapter.lessons.length - 1) {
      this.currentLessonIndex++;
      this.render();
    }
  }

  /**
   * Navigate to previous lesson
   */
  previousLesson(): void {
    if (this.currentLessonIndex > 0) {
      this.currentLessonIndex--;
      this.render();
    }
  }

  /**
   * Render the lesson content
   */
  private render(): void {
    if (!this.currentChapter) return;

    const lesson = this.currentChapter.lessons[this.currentLessonIndex];
    if (!lesson) return;

    const progress = `${this.currentLessonIndex + 1}/${this.currentChapter.lessons.length}`;

    let html = `
      <div class="lesson-content" style="max-width: 900px; margin: 0 auto; padding: 40px 20px;">
        
        <!-- Header -->
        <div style="margin-bottom: 40px;">
          <button id="close-lesson" style="
            background: rgba(255, 255, 255, 0.1);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.2);
            padding: 8px 16px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
            margin-bottom: 20px;
            transition: all 0.2s;
          " onmouseover="this.style.background='rgba(255, 255, 255, 0.2)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.1)'">
            ✕ Close
          </button>
          
          <div style="margin-bottom: 20px;">
            <div style="font-size: 36px; margin-bottom: 10px;">${this.currentChapter.emoji}</div>
            <h1 style="color: white; margin: 0; font-size: 32px; font-family: Arial, sans-serif;">
              ${this.currentChapter.name}
            </h1>
            <div style="color: rgba(255, 255, 255, 0.6); margin-top: 8px; font-family: Arial, sans-serif;">
              Lesson ${progress}
            </div>
          </div>
          
          <!-- Progress Bar -->
          <div style="background: rgba(255, 255, 255, 0.1); height: 8px; border-radius: 4px; overflow: hidden; margin-bottom: 20px;">
            <div style="
              background: linear-gradient(90deg, #4CAF50, #45a049);
              height: 100%;
              width: ${((this.currentLessonIndex + 1) / this.currentChapter.lessons.length) * 100}%;
              transition: width 0.3s;
            "></div>
          </div>
        </div>

        <!-- Lesson Content -->
        <div style="background: rgba(255, 255, 255, 0.05); padding: 30px; border-radius: 12px; margin-bottom: 30px; border: 1px solid rgba(255, 255, 255, 0.1);">
          <h2 style="color: white; font-size: 24px; margin-top: 0; font-family: Arial, sans-serif;">
            ${lesson.title}
          </h2>
          
          <div style="color: rgba(255, 255, 255, 0.9); line-height: 1.8; white-space: pre-wrap; font-family: 'Courier New', monospace; font-size: 14px;">
            ${this.escapeHtml(lesson.content)}
          </div>
        </div>

        <!-- Code Examples -->
        ${this.renderCodeExamples(lesson.codeExamples)}

        <!-- Quiz (if exists) -->
        ${lesson.quiz ? this.renderQuiz(lesson.quiz, this.currentLessonIndex) : ''}

        <!-- Navigation -->
        <div style="display: flex; gap: 12px; margin-top: 40px; margin-bottom: 40px;">
          <button id="prev-lesson" style="
            flex: 1;
            background: rgba(100, 150, 200, 0.3);
            color: white;
            border: 1px solid rgba(100, 150, 200, 0.5);
            padding: 12px 20px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
            transition: all 0.2s;
            ${this.currentLessonIndex === 0 ? 'opacity: 0.5; cursor: not-allowed;' : ''}
          " 
          ${this.currentLessonIndex === 0 ? 'disabled' : ''} 
          onmouseover="if(!this.disabled) this.style.background='rgba(100, 150, 200, 0.5)'" 
          onmouseout="if(!this.disabled) this.style.background='rgba(100, 150, 200, 0.3)'">
            ← Previous Lesson
          </button>
          
          ${this.currentLessonIndex === this.currentChapter.lessons.length - 1 ? `
            <button id="complete-chapter" style="
              flex: 1;
              background: linear-gradient(135deg, #4CAF50, #45a049);
              color: white;
              border: none;
              padding: 12px 20px;
              border-radius: 6px;
              cursor: pointer;
              font-size: 14px;
              font-weight: bold;
              transition: all 0.2s;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
              ✓ Complete Chapter
            </button>
          ` : `
            <button id="next-lesson" style="
              flex: 1;
              background: linear-gradient(135deg, #667eea, #764ba2);
              color: white;
              border: none;
              padding: 12px 20px;
              border-radius: 6px;
              cursor: pointer;
              font-size: 14px;
              font-weight: bold;
              transition: all 0.2s;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
              Next Lesson →
            </button>
          `}
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.setupEventListeners();
  }

  /**
   * Render code examples
   */
  private renderCodeExamples(examples: CodeExample[]): string {
    if (examples.length === 0) return '';

    let html = '<div style="margin-bottom: 30px;">';
    html += '<h3 style="color: white; font-size: 18px; margin-top: 0; font-family: Arial, sans-serif;">Code Examples</h3>';

    examples.forEach((example, idx) => {
      const codeId = `code-${idx}`;
      html += `
        <div style="background: rgba(0, 0, 0, 0.3); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; margin-bottom: 16px; overflow: hidden;">
          <div style="background: rgba(255, 255, 255, 0.05); padding: 12px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center;">
            <span style="color: rgba(255, 255, 255, 0.8); font-weight: bold; font-family: Arial, sans-serif; font-size: 14px;">
              ${example.title}
            </span>
            <button class="copy-btn" data-code="${codeId}" style="
              background: rgba(255, 255, 255, 0.1);
              color: white;
              border: 1px solid rgba(255, 255, 255, 0.2);
              padding: 6px 12px;
              border-radius: 4px;
              cursor: pointer;
              font-size: 12px;
              transition: all 0.2s;
            " onmouseover="this.style.background='rgba(255, 255, 255, 0.2)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.1)'">
              📋 Copy
            </button>
          </div>
          <pre id="${codeId}" style="
            color: #4CAF50;
            background: rgba(0, 0, 0, 0.5);
            padding: 16px;
            margin: 0;
            overflow-x: auto;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            line-height: 1.5;
          ">${this.escapeHtml(example.code)}</pre>
          <div style="color: rgba(255, 255, 255, 0.6); padding: 12px 16px; font-size: 13px; font-family: Arial, sans-serif; background: rgba(0, 0, 0, 0.2);">
            ${example.description}
          </div>
        </div>
      `;
    });

    html += '</div>';
    return html;
  }

  /**
   * Render quiz
   */
  private renderQuiz(quiz: Quiz, lessonIdx: number): string {
    const quizId = `quiz-${lessonIdx}`;
    
    let html = `
      <div style="background: rgba(255, 215, 0, 0.05); border: 2px solid rgba(255, 215, 0, 0.3); border-radius: 12px; padding: 24px; margin-bottom: 30px;">
        <h3 style="color: #FFD700; font-size: 18px; margin-top: 0; font-family: Arial, sans-serif;">
          ❓ Quick Quiz
        </h3>
        
        <div style="color: white; font-family: Arial, sans-serif; margin-bottom: 20px; font-size: 15px;">
          ${quiz.question}
        </div>
        
        <div style="display: grid; gap: 12px; margin-bottom: 20px;">
          ${quiz.options.map((option, idx) => `
            <label style="
              display: flex;
              align-items: center;
              padding: 12px 16px;
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 6px;
              cursor: pointer;
              transition: all 0.2s;
              color: white;
              font-family: Arial, sans-serif;
            " onmouseover="this.style.background='rgba(255, 255, 255, 0.1)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.05)'">
              <input type="radio" name="${quizId}" value="${idx}" style="margin-right: 12px; cursor: pointer;">
              ${option}
            </label>
          `).join('')}
        </div>
        
        <button id="check-answer" style="
          background: #FFD700;
          color: black;
          border: none;
          padding: 10px 24px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: bold;
          transition: all 0.2s;
        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          Check Answer
        </button>
        
        <div id="quiz-feedback" style="
          margin-top: 16px;
          padding: 16px;
          border-radius: 6px;
          display: none;
          font-family: Arial, sans-serif;
        "></div>
      </div>
    `;

    return html;
  }

  /**
   * Setup event listeners
   */
  private setupEventListeners(): void {
    // Close button
    const closeBtn = document.getElementById('close-lesson');
    if (closeBtn) {
      closeBtn.onclick = () => this.closeLesson();
    }

    // Previous button
    const prevBtn = document.getElementById('prev-lesson');
    if (prevBtn && !prevBtn.hasAttribute('disabled')) {
      prevBtn.onclick = () => this.previousLesson();
    }

    // Next button
    const nextBtn = document.getElementById('next-lesson');
    if (nextBtn) {
      nextBtn.onclick = () => this.nextLesson();
    }

    // Complete chapter button
    const completeBtn = document.getElementById('complete-chapter');
    if (completeBtn) {
      completeBtn.onclick = () => {
        console.log('Chapter completed!', this.currentChapter?.name);
        // This will be connected to scene.ts to update chapter status
        this.onChapterCompleted?.();
      };
    }

    // Copy buttons
    const copyBtns = document.querySelectorAll('.copy-btn');
    copyBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const codeId = (e.target as HTMLElement).getAttribute('data-code');
        if (codeId) {
          const codeElement = document.getElementById(codeId);
          if (codeElement) {
            const code = codeElement.textContent || '';
            navigator.clipboard.writeText(code).then(() => {
              const originalText = (e.target as HTMLElement).textContent;
              (e.target as HTMLElement).textContent = '✓ Copied!';
              setTimeout(() => {
                (e.target as HTMLElement).textContent = originalText;
              }, 2000);
            });
          }
        }
      });
    });

    // Quiz answer check
    const checkBtn = document.getElementById('check-answer');
    if (checkBtn && this.currentChapter) {
      checkBtn.onclick = () => {
        const lesson = this.currentChapter!.lessons[this.currentLessonIndex];
        if (lesson.quiz) {
          const selectedOption = document.querySelector(`input[name="quiz-${this.currentLessonIndex}"]:checked`);
          if (!selectedOption) {
            alert('Please select an answer first!');
            return;
          }

          const selectedValue = parseInt((selectedOption as HTMLInputElement).value);
          const isCorrect = selectedValue === lesson.quiz.correctAnswer;
          const feedback = document.getElementById('quiz-feedback');

          if (feedback) {
            if (isCorrect) {
              feedback.style.background = 'rgba(76, 175, 80, 0.2)';
              feedback.style.color = '#4CAF50';
              feedback.style.borderLeft = '4px solid #4CAF50';
              feedback.innerHTML = `
                <div style="font-weight: bold; margin-bottom: 8px;">✓ Correct!</div>
                <div>${lesson.quiz.explanation}</div>
              `;
            } else {
              feedback.style.background = 'rgba(244, 67, 54, 0.2)';
              feedback.style.color = '#F44336';
              feedback.style.borderLeft = '4px solid #F44336';
              feedback.innerHTML = `
                <div style="font-weight: bold; margin-bottom: 8px;">✗ Not quite right</div>
                <div>${lesson.quiz.explanation}</div>
              `;
            }
            feedback.style.display = 'block';
          }
        }
      };
    }
  }

  /**
   * Escape HTML special characters
   */
  private escapeHtml(text: string): string {
    const map: { [key: string]: string } = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  /**
   * Callback when chapter is completed
   */
  onChapterCompleted: (() => void) | null = null;

  /**
   * Get current chapter
   */
  getCurrentChapter(): Chapter | null {
    return this.currentChapter;
  }

  /**
   * Check if lesson display is open
   */
  isLessonOpen(): boolean {
    return this.isOpen;
  }

  /**
   * Dispose
   */
  dispose(): void {
    this.container.remove();
  }
}
