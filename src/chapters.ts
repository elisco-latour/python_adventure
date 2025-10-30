// Python course chapters data structure
// Each chapter becomes a 3D interactive node in the game

export interface CodeExample {
  title: string;
  code: string;
  description: string;
}

export interface Quiz {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Lesson {
  id: number;
  title: string;
  content: string;
  codeExamples: CodeExample[];
  quiz?: Quiz;
  videoUrl?: string;
}

export interface Chapter {
  id: number;
  name: string;
  shortName: string;
  description: string;
  emoji: string;
  color: number;
  geometry: 'sphere' | 'icosahedron' | 'torus' | 'cube' | 'pyramid';
  position: { x: number; y: number; z: number };
  lessons: Lesson[];
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  completionPercentage: number;
  completedLessons: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

// Chapter Data - 10 Python Basics Chapters
export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    name: 'Introduction to Python',
    shortName: 'Intro',
    description: 'Learn what Python is and why it\'s awesome for beginners!',
    emoji: '🐍',
    color: 0x00ffff, // Cyan
    geometry: 'sphere',
    position: { x: 0, y: 8, z: 0 },
    difficulty: 'beginner',
    status: 'available',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'What is Python?',
        content: `Python is a high-level, interpreted programming language known for its simple and readable syntax. 
It was created by Guido van Rossum in 1991 and is now one of the most popular programming languages in the world.
Python is used in web development, data science, artificial intelligence, automation, and more!`,
        codeExamples: [
          {
            title: 'Your First Program',
            code: 'print("Hello, World!")',
            description: 'The classic first program - displays text on the screen',
          },
          {
            title: 'Multiple Prints',
            code: `print("Welcome to Python!")
print("This is fun!")
print("Let's learn together!")`,
            description: 'You can print multiple lines',
          },
        ],
      },
      {
        id: 2,
        title: 'Why Learn Python?',
        content: `Python is perfect for beginners because:
1. Easy to read - Clear, English-like syntax
2. Powerful - Used by Google, Netflix, NASA, etc.
3. Versatile - Used in many different fields
4. Great community - Tons of resources and help available
5. High demand - Companies are hiring Python developers!`,
        codeExamples: [
          {
            title: 'Python is Readable',
            code: `# This is Python - very readable!
name = "Alice"
age = 25
print(f"{name} is {age} years old")`,
            description: 'Compare this to other languages - much clearer!',
          },
        ],
      },
      {
        id: 3,
        title: 'Setting Up Your Environment',
        content: `To start coding in Python, you need:
1. Python installed on your computer
2. A text editor or IDE (like VS Code)
3. A terminal to run your programs

For this course, you can use our online editor or install locally!`,
        codeExamples: [
          {
            title: 'Check Python Version',
            code: 'python --version',
            description: 'This command shows which Python version you have',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Variables & Data Types',
    shortName: 'Variables',
    description: 'Containers for storing data values',
    emoji: '📝',
    color: 0x00ff00, // Green
    geometry: 'icosahedron',
    position: { x: -6, y: 4, z: 4 },
    difficulty: 'beginner',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'What are Variables?',
        content: `Variables are containers that hold data values. Think of them like labeled boxes where you store information.
In Python, you create a variable by assigning a value using the = sign.
Variable names should be descriptive and follow naming conventions.`,
        codeExamples: [
          {
            title: 'Creating Variables',
            code: `name = "Alice"
age = 25
height = 5.7
is_student = True`,
            description: 'Creating different variables with different types',
          },
          {
            title: 'Using Variables',
            code: `print(name)
print(age)
print(height)
print(is_student)`,
            description: 'Access the values stored in variables',
          },
        ],
        quiz: {
          question: 'What does this line do? name = "Bob"',
          options: [
            'Creates a variable named name and stores "Bob" in it',
            'Prints Bob',
            'Defines a function',
            'Creates a list',
          ],
          correctAnswer: 0,
          explanation: 'Correct! The = operator assigns the value to the variable.',
        },
      },
      {
        id: 2,
        title: 'Data Types: Numbers',
        content: `Python supports different number types:
1. Integers (int) - Whole numbers like 5, -10, 0
2. Floats (float) - Decimal numbers like 3.14, -0.5
3. Complex - For complex numbers (advanced)

You can do math operations on numbers!`,
        codeExamples: [
          {
            title: 'Numbers and Math',
            code: `x = 10  # Integer
y = 3.5  # Float
z = x + y
print(z)  # Output: 13.5`,
            description: 'Adding integers and floats',
          },
          {
            title: 'Math Operations',
            code: `a = 20
b = 3
print(a + b)  # 23 (addition)
print(a - b)  # 17 (subtraction)
print(a * b)  # 60 (multiplication)
print(a / b)  # 6.67 (division)
print(a // b)  # 6 (floor division)
print(a % b)  # 2 (remainder/modulo)`,
            description: 'Different math operations you can perform',
          },
        ],
      },
      {
        id: 3,
        title: 'Data Types: Strings & Booleans',
        content: `Strings are text values enclosed in quotes.
Booleans are True or False values used for logic.
You can combine strings and check boolean conditions.`,
        codeExamples: [
          {
            title: 'Working with Strings',
            code: `greeting = "Hello, World!"
name = 'Alice'
message = """This is a
multi-line string"""
print(greeting)
print(name)`,
            description: 'Different ways to create strings',
          },
          {
            title: 'Booleans and Comparisons',
            code: `is_ready = True
has_experience = False
age = 25
is_adult = age >= 18  # True
is_teen = age < 20  # False`,
            description: 'Boolean values from comparisons',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Operators & Expressions',
    shortName: 'Operators',
    description: 'Performing operations on data',
    emoji: '🔧',
    color: 0x0066ff, // Blue
    geometry: 'torus',
    position: { x: 6, y: 4, z: 4 },
    difficulty: 'beginner',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'Arithmetic Operators',
        content: `Arithmetic operators perform mathematical operations:
+ Addition
- Subtraction
* Multiplication
/ Division
// Floor Division (rounds down)
% Modulo (remainder)
** Exponentiation (power)`,
        codeExamples: [
          {
            title: 'Basic Math',
            code: `print(10 + 5)   # 15
print(10 - 5)   # 5
print(10 * 5)   # 50
print(10 / 5)   # 2.0
print(10 // 3)  # 3
print(10 % 3)   # 1
print(2 ** 3)   # 8`,
            description: 'All arithmetic operations',
          },
        ],
      },
      {
        id: 2,
        title: 'Comparison Operators',
        content: `Comparison operators compare values and return True or False:
== Equal to
!= Not equal to
> Greater than
< Less than
>= Greater than or equal to
<= Less than or equal to`,
        codeExamples: [
          {
            title: 'Comparing Values',
            code: `print(5 == 5)   # True
print(5 != 3)   # True
print(5 > 3)    # True
print(5 < 3)    # False
print(5 >= 5)   # True
print(3 <= 5)   # True`,
            description: 'All comparison operations',
          },
        ],
      },
      {
        id: 3,
        title: 'Logical Operators',
        content: `Logical operators combine boolean values:
and - Both conditions must be True
or - At least one condition must be True
not - Reverses the boolean value`,
        codeExamples: [
          {
            title: 'Logical Operations',
            code: `age = 25
has_license = True
print(age >= 18 and has_license)  # True
print(age < 18 or has_license)    # True
print(not False)                  # True`,
            description: 'Combining conditions with logic',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    name: 'Conditional Logic',
    shortName: 'Conditions',
    description: 'Making decisions with if/elif/else',
    emoji: '🎯',
    color: 0xff8800, // Orange
    geometry: 'pyramid',
    position: { x: -6, y: 0, z: 8 },
    difficulty: 'intermediate',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'If Statements',
        content: `If statements execute code only when a condition is True.
Use indentation to show which code belongs to the if block.
This is fundamental to programming!`,
        codeExamples: [
          {
            title: 'Basic If Statement',
            code: `age = 25
if age >= 18:
    print("You are an adult!")`,
            description: 'Simple if statement - note the indentation!',
          },
          {
            title: 'Multiple Conditions',
            code: `score = 85
if score >= 90:
    print("A - Excellent!")
if score >= 80:
    print("B - Good!")`,
            description: 'Multiple if statements',
          },
        ],
      },
      {
        id: 2,
        title: 'If/Else Statements',
        content: `Use else to execute code when the condition is False.
This lets you handle both cases.`,
        codeExamples: [
          {
            title: 'If/Else',
            code: `age = 15
if age >= 18:
    print("You can vote!")
else:
    print("You're too young to vote")`,
            description: 'Handling both True and False cases',
          },
        ],
      },
      {
        id: 3,
        title: 'If/Elif/Else',
        content: `Use elif for multiple conditions.
The conditions are checked in order - first True one runs.`,
        codeExamples: [
          {
            title: 'Grade Calculator',
            code: `score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print(f"Your grade is {grade}")`,
            description: 'Complete conditional logic example',
          },
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Loops',
    shortName: 'Loops',
    description: 'Repeating code with for and while',
    emoji: '🔁',
    color: 0xff00ff, // Purple
    geometry: 'icosahedron',
    position: { x: 6, y: 0, z: 8 },
    difficulty: 'intermediate',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'For Loops',
        content: `For loops repeat code a certain number of times.
They're useful for going through lists or counting.`,
        codeExamples: [
          {
            title: 'Counting Loop',
            code: `for i in range(5):
    print(i)
# Output: 0, 1, 2, 3, 4`,
            description: 'Loop from 0 to 4',
          },
          {
            title: 'Loop Through List',
            code: `fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)`,
            description: 'Iterate through items in a list',
          },
        ],
      },
      {
        id: 2,
        title: 'While Loops',
        content: `While loops repeat as long as a condition is True.
Be careful - an infinite loop runs forever!`,
        codeExamples: [
          {
            title: 'While Loop',
            code: `count = 0
while count < 5:
    print(count)
    count += 1
# Output: 0, 1, 2, 3, 4`,
            description: 'Loop until condition is false',
          },
        ],
      },
      {
        id: 3,
        title: 'Loop Control',
        content: `break - Stop the loop immediately
continue - Skip to next iteration
These help you control loop behavior.`,
        codeExamples: [
          {
            title: 'Using Break',
            code: `for i in range(10):
    if i == 5:
        break  # Stop when i equals 5
    print(i)`,
            description: 'Exit loop early with break',
          },
          {
            title: 'Using Continue',
            code: `for i in range(5):
    if i == 2:
        continue  # Skip when i equals 2
    print(i)
# Outputs: 0, 1, 3, 4`,
            description: 'Skip to next iteration with continue',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    name: 'Data Structures',
    shortName: 'Data Struct',
    description: 'Lists, dictionaries, tuples, and sets',
    emoji: '📦',
    color: 0xff0000, // Red
    geometry: 'cube',
    position: { x: -6, y: -4, z: 12 },
    difficulty: 'intermediate',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'Lists',
        content: `Lists store multiple items in a single variable.
Items are ordered and can be accessed by index (starting at 0).
Lists are mutable - you can change them after creation.`,
        codeExamples: [
          {
            title: 'Creating Lists',
            code: `fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]`,
            description: 'Different types of lists',
          },
          {
            title: 'List Operations',
            code: `fruits = ["apple", "banana"]
print(fruits[0])  # "apple"
fruits.append("orange")  # Add item
fruits.remove("apple")  # Remove item
print(len(fruits))  # 2`,
            description: 'Common list operations',
          },
        ],
      },
      {
        id: 2,
        title: 'Dictionaries',
        content: `Dictionaries store data in key-value pairs.
Access items using keys instead of indexes.
Very useful for organizing structured data.`,
        codeExamples: [
          {
            title: 'Creating Dictionaries',
            code: `person = {
    "name": "Alice",
    "age": 25,
    "city": "New York"
}
print(person["name"])  # Alice
person["age"] = 26  # Update value`,
            description: 'Dictionary with person information',
          },
        ],
      },
      {
        id: 3,
        title: 'Tuples & Sets',
        content: `Tuples are like lists but immutable (can't change).
Sets contain unique values and are unordered.
Each has specific use cases!`,
        codeExamples: [
          {
            title: 'Tuples and Sets',
            code: `point = (10, 20)  # Immutable
print(point[0])  # 10

unique_numbers = {1, 2, 3, 2, 1}
print(unique_numbers)  # {1, 2, 3}`,
            description: 'Tuples and sets examples',
          },
        ],
      },
    ],
  },
  {
    id: 7,
    name: 'Functions',
    shortName: 'Functions',
    description: 'Reusable blocks of code',
    emoji: '🎁',
    color: 0xffff00, // Yellow
    geometry: 'sphere',
    position: { x: 6, y: -4, z: 12 },
    difficulty: 'intermediate',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'Defining Functions',
        content: `Functions are reusable blocks of code.
Define functions with def keyword.
Call functions by using their name with parentheses.`,
        codeExamples: [
          {
            title: 'Simple Function',
            code: `def greet():
    print("Hello!")

greet()  # Call the function`,
            description: 'Basic function definition and call',
          },
        ],
      },
      {
        id: 2,
        title: 'Parameters & Arguments',
        content: `Parameters are variables in the function definition.
Arguments are values you pass when calling the function.
This makes functions flexible and reusable!`,
        codeExamples: [
          {
            title: 'Functions with Parameters',
            code: `def greet(name):
    print(f"Hello, {name}!")

greet("Alice")  # Hello, Alice!
greet("Bob")    # Hello, Bob!`,
            description: 'Function with one parameter',
          },
          {
            title: 'Multiple Parameters',
            code: `def add(a, b):
    print(a + b)

add(5, 3)  # 8
add(10, 20)  # 30`,
            description: 'Function with multiple parameters',
          },
        ],
      },
      {
        id: 3,
        title: 'Return Values',
        content: `Functions can return values using the return keyword.
This lets you use function results in your code.`,
        codeExamples: [
          {
            title: 'Function with Return',
            code: `def add(a, b):
    return a + b

result = add(5, 3)
print(result)  # 8`,
            description: 'Function returns a value',
          },
        ],
      },
    ],
  },
  {
    id: 8,
    name: 'Working with Files',
    shortName: 'Files',
    description: 'Reading and writing files',
    emoji: '📚',
    color: 0xff69b4, // Pink
    geometry: 'torus',
    position: { x: -6, y: -8, z: 12 },
    difficulty: 'advanced',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'Reading Files',
        content: `Use open() to access files.
Different modes: 'r' (read), 'w' (write), 'a' (append)
Always close files when done.`,
        codeExamples: [
          {
            title: 'Read File',
            code: `file = open("data.txt", "r")
content = file.read()
print(content)
file.close()`,
            description: 'Reading entire file',
          },
        ],
      },
      {
        id: 2,
        title: 'Writing Files',
        content: `Write mode creates or overwrites files.
Append mode adds to existing files.
Be careful not to overwrite important data!`,
        codeExamples: [
          {
            title: 'Write to File',
            code: `file = open("output.txt", "w")
file.write("Hello, File!")
file.close()`,
            description: 'Writing to a file',
          },
        ],
      },
      {
        id: 3,
        title: 'Context Managers',
        content: `Using 'with' statement automatically closes files.
This is the best practice and prevents errors!`,
        codeExamples: [
          {
            title: 'With Statement',
            code: `with open("data.txt", "r") as file:
    content = file.read()
    print(content)
# File automatically closed!`,
            description: 'Better way to handle files',
          },
        ],
      },
    ],
  },
  {
    id: 9,
    name: 'Modules & Libraries',
    shortName: 'Modules',
    description: 'Using code from other files and libraries',
    emoji: '🔌',
    color: 0x32cd32, // Lime
    geometry: 'pyramid',
    position: { x: 6, y: -8, z: 12 },
    difficulty: 'advanced',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'Importing Modules',
        content: `Python comes with built-in modules you can import.
import keyword loads the entire module.
from keyword imports specific items.`,
        codeExamples: [
          {
            title: 'Using Math Module',
            code: `import math
print(math.pi)  # 3.14159...
print(math.sqrt(16))  # 4.0`,
            description: 'Importing and using built-in module',
          },
        ],
      },
      {
        id: 2,
        title: 'Popular Libraries',
        content: `NumPy - Data science and math
Pandas - Data analysis
Requests - Making web requests
Django/Flask - Web frameworks
OpenCV - Computer vision`,
        codeExamples: [
          {
            title: 'Using Requests Library',
            code: `import requests
response = requests.get('https://api.example.com')
data = response.json()`,
            description: 'Example of useful library',
          },
        ],
      },
      {
        id: 3,
        title: 'Creating Your Own Modules',
        content: `Save functions in .py files to reuse them.
Import your own modules just like built-in ones.
Great for organizing large projects!`,
        codeExamples: [
          {
            title: 'My Module (mymodule.py)',
            code: `def greet(name):
    return f"Hello, {name}!"`,
            description: 'Save this as mymodule.py',
          },
          {
            title: 'Using Your Module',
            code: `import mymodule
print(mymodule.greet("Alice"))`,
            description: 'Import and use your module',
          },
        ],
      },
    ],
  },
  {
    id: 10,
    name: 'Project Capstone',
    shortName: 'Capstone',
    description: 'Build a complete Python project!',
    emoji: '🎓',
    color: 0xffd700, // Gold
    geometry: 'cube',
    position: { x: 0, y: -12, z: 0 },
    difficulty: 'advanced',
    status: 'locked',
    completionPercentage: 0,
    completedLessons: 0,
    lessons: [
      {
        id: 1,
        title: 'Project: Build a Quiz Game',
        content: `Combine everything you learned to build a quiz game!
Use lists for questions, functions for logic, loops for interaction.
Save high scores to a file!`,
        codeExamples: [
          {
            title: 'Quiz Game Structure',
            code: `questions = [
    {"q": "What is 2+2?", "a": ["3", "4", "5"], "correct": 1},
    {"q": "What is Python?", "a": ["fruit", "language", "animal"], "correct": 1}
]

score = 0
for q in questions:
    # Display question, get answer, check if correct
    pass`,
            description: 'Basic structure of quiz game',
          },
        ],
      },
      {
        id: 2,
        title: 'Adding Features',
        content: `Difficulty levels
Timed questions
Leaderboard (save to file)
Restart functionality
Final statistics`,
        codeExamples: [
          {
            title: 'Saving Scores',
            code: `def save_score(name, score):
    with open("scores.txt", "a") as file:
        file.write(f"{name}: {score}\\n")

save_score("Alice", 100)`,
            description: 'Save player scores',
          },
        ],
      },
      {
        id: 3,
        title: 'Share Your Project!',
        content: `Congratulations on completing the course!
You've learned Python fundamentals and built a project.
Next steps: Advanced Python, Web Development, Data Science!
Share your quiz game with friends!`,
        codeExamples: [
          {
            title: 'Final Challenge',
            code: `# Extend your quiz game with:
# 1. Difficulty selection
# 2. Category selection
# 3. Multiplayer mode
# 4. Better UI
# 5. More questions

# The possibilities are endless!`,
            description: 'Ideas to extend your project',
          },
        ],
      },
    ],
  },
];

// Helper function to get chapter by ID
export function getChapterById(id: number): Chapter | undefined {
  return CHAPTERS.find((ch) => ch.id === id);
}

// Helper function to get completion percentage for all chapters
export function getTotalProgress(): number {
  const completedChapters = CHAPTERS.filter((ch) => ch.status === 'completed').length;
  return Math.round((completedChapters / CHAPTERS.length) * 100);
}

// Helper function to get next available chapter
export function getNextAvailableChapter(): Chapter | undefined {
  return CHAPTERS.find((ch) => ch.status === 'available');
}

// Helper function to unlock next chapter
export function unlockNextChapter(currentId: number): void {
  const nextChapter = CHAPTERS.find((ch) => ch.id === currentId + 1);
  if (nextChapter && nextChapter.status === 'locked') {
    nextChapter.status = 'available';
  }
}
