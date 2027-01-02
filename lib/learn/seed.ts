import { redis } from '../redis.ts';
import { SEED_QUESTIONS } from './assess-seed.ts';
import { exercises } from './exercises.ts';
import { questions } from './questions.ts';
import { chapters, courses, lessons, technologies } from './repo.ts';
import { FLUTTER_CHAPTERS, FLUTTER_COURSE, FLUTTER_EXERCISES, FLUTTER_LESSONS, FLUTTER_TECH } from './flutter-seed.ts';
import { ensureFrenchSeed } from './fr-seed.ts';
import { ensurePythonSeed } from './python-seed.ts';
import { ensureWebSeed } from './web-seed.ts';
import type { Chapter, Course, Exercise, Lesson, Technology } from './types.ts';

const SEEDED = 'dc:learn:seeded';
const SEEDED_ASSESS = 'dc:learn:seeded-assessments';
const SEEDED_EX = 'dc:learn:seeded-exercises';
const SEEDED_FLUTTER = 'dc:learn:seeded-flutter';

const T = (id: string, name: string, category: Technology['category'], order: number): Technology => ({ id, name, category, order, status: 'published' });
export const SEED_TECHS: Technology[] = [
  T('html', 'HTML', 'web', 1), T('css', 'CSS', 'web', 2), T('javascript', 'JavaScript', 'web', 3), T('typescript', 'TypeScript', 'web', 4),
  T('python', 'Python', 'fundamentals', 5), T('php', 'PHP', 'backend', 6), T('java', 'Java', 'fundamentals', 7), T('c', 'C', 'fundamentals', 8), T('cpp', 'C++', 'fundamentals', 9),
];

export const SEED_COURSE: Course = {
  id: 'javascript-fundamentals', techId: 'javascript', title: 'JavaScript Fundamentals', category: 'web', difficulty: 'beginner',
  description: 'Learn what JavaScript is, set up your tools, and write your first programs using variables and data types.',
  objectives: ['Explain what JavaScript is and where it runs', 'Run JavaScript in the browser and with Node.js', 'Store data in variables with let and const', 'Recognise the main data types and convert between them'],
  minutes: 90, order: 1, status: 'published',
};

const ch = (id: string, order: number, title: string, description: string, objectives: string[]): Chapter =>
  ({ id, courseId: SEED_COURSE.id, title, description, objectives, order, status: 'published', requiredExercises: [] });
export const SEED_CHAPTERS: Chapter[] = [
  ch('js-intro', 1, 'Introduction to JavaScript', 'What JavaScript is, how it runs, and how to write and run your first program.',
    ['Describe what JavaScript is used for', 'Explain how a browser runs JavaScript', 'Set up a simple development environment', 'Write and run a first program']),
  ch('js-variables', 2, 'Variables and Data Types', 'How programs remember information, and the kinds of values JavaScript works with.',
    ['Declare variables with let and const', 'Choose between let, const and var', 'Identify the primitive data types', 'Convert values from one type to another']),
];

const L = (id: string, chapterId: string, order: number, title: string, summary: string, body: string): Lesson =>
  ({ id, chapterId, order, title, summary, body, status: 'published' });

export const SEED_LESSONS: Lesson[] = [
  L('what-is-javascript', 'js-intro', 1, 'What is JavaScript?', 'The language of the web, and much more.', `
JavaScript is a programming language. A programming language is a way of giving a computer precise instructions. JavaScript was created to make web pages respond to people, and today it is one of the most widely used languages in the world.

## Where JavaScript runs

You will meet JavaScript in three main places:

- **In the browser.** It makes pages interactive: menus, forms, animations and games.
- **On servers.** With a tool called Node.js, JavaScript can run outside the browser and power websites and APIs.
- **In apps.** Frameworks let you build phone and desktop apps with it as well.

## What it looks like

Here is a complete JavaScript statement. It asks the computer to show a message:

\`\`\`javascript
console.log("Hello, DailyCards!");
\`\`\`

> Tip: Do not worry about understanding every character yet. You will learn each part in the coming lessons.

## JavaScript is not Java

The names look alike, but the languages are unrelated. They were named that way for marketing reasons in the 1990s. Learning one does not teach you the other.

## Summary

JavaScript is a language for telling computers what to do. It runs in browsers, on servers and inside apps, and it is a great first language to learn.
`),
  L('how-javascript-works', 'js-intro', 2, 'How JavaScript works', 'From the code you write to the result you see.', `
When you write JavaScript, you are writing plain text. Something has to read that text and carry out the instructions. That something is called an **engine**.

## The engine

Every browser contains a JavaScript engine. Chrome uses an engine called V8, and Node.js uses V8 too. The engine reads your code, turns it into instructions the computer understands, and runs them.

## One line at a time

JavaScript runs your statements from top to bottom, in order:

\`\`\`javascript
console.log("First");
console.log("Second");
console.log("Third");
\`\`\`

The output is always in that order:

\`\`\`text
First
Second
Third
\`\`\`

## Errors

If the engine finds something it cannot understand, it stops and reports an error. Reading error messages is a skill, and it is the quickest way to learn.

> Mistake: Forgetting a closing quote or bracket is the most common beginner error. The engine will report a "SyntaxError".

## Summary

- The engine reads your text and runs it.
- Statements run in order, from top to bottom.
- Errors are messages that tell you what to fix.
`),
  L('setting-up', 'js-intro', 3, 'Setting up the development environment', 'Everything you need is already on your computer.', `
You need two things to write JavaScript: somewhere to **write** the code, and somewhere to **run** it. You can start with no installation at all.

## Option 1: the browser console

Every modern browser has developer tools with a console that runs JavaScript.

- Open any page in Chrome, Edge or Firefox.
- Press **F12** (or right-click and choose Inspect), then open the **Console** tab.
- Type a line of JavaScript and press Enter.

\`\`\`javascript
2 + 2
\`\`\`

The console answers with \`4\`.

## Option 2: a code editor and Node.js

For larger programs you will want a proper setup:

- **Visual Studio Code** is a free code editor.
- **Node.js** (from nodejs.org) lets you run JavaScript files from a terminal.

After installing Node.js, check that it works by running this in a terminal:

\`\`\`bash
node --version
\`\`\`

> Important: Install the version marked "LTS". It is the most stable choice for learning.

## Summary

You can begin in the browser console today. Install Visual Studio Code and Node.js when you are ready for files and bigger projects.
`),
  L('first-program', 'js-intro', 4, 'Your first JavaScript program', 'Write a file, run it, and see the output.', `
Time to write a real program. Create a file named \`hello.js\` and put this inside it:

\`\`\`javascript
// This line is a comment. The computer ignores it.
console.log("Hello, world!");
console.log("I am learning JavaScript.");
\`\`\`

## Running it

Open a terminal in the same folder and run:

\`\`\`bash
node hello.js
\`\`\`

You will see:

\`\`\`text
Hello, world!
I am learning JavaScript.
\`\`\`

## What each part does

- \`console.log(...)\` prints whatever is inside the brackets.
- Text must be wrapped in quotes, like \`"Hello"\`. Text in quotes is called a **string**.
- Each statement can end with a semicolon \`;\`.
- Anything after \`//\` is a **comment**, a note for humans.

## Try it yourself

Change the messages, add a third \`console.log\` line, and run the file again. Making small changes and seeing what happens is the fastest way to learn.

> Tip: If nothing prints, check that your terminal is in the folder that contains \`hello.js\`.

## Summary

A program is a text file of instructions. \`console.log\` prints a value, and \`node\` runs the file.
`),
  L('variables', 'js-variables', 1, 'Variables', 'Named boxes that hold values.', `
Programs need to remember things: a name, a score, a price. A **variable** is a named place to keep a value.

## Creating a variable

\`\`\`javascript
let score = 10;
console.log(score);
\`\`\`

This reads as: create a variable called \`score\` and put the value \`10\` in it. The second line prints \`10\`.

## Changing a value

The whole point of a variable is that its value can change:

\`\`\`javascript
let score = 10;
score = score + 5;
console.log(score); // 15
\`\`\`

## Naming rules

- Use letters, digits, \`_\` and \`$\`, and do not start with a digit.
- Names are case-sensitive: \`score\` and \`Score\` are different variables.
- Choose clear names. \`totalPrice\` is better than \`tp\`.
- The usual style is camelCase: the first word is lowercase and each new word starts with a capital letter.

> Mistake: Using a variable before creating it causes a "ReferenceError".

## Summary

A variable stores a value under a name. You can read it, and you can change it.
`),
  L('let-const-var', 'js-variables', 2, 'let, const and var', 'Three ways to declare a variable, and which to choose.', `
JavaScript has three keywords for creating variables. They behave differently, so it helps to know why modern code prefers two of them.

## const: a value that does not get reassigned

\`\`\`javascript
const siteName = "DailyCards";
siteName = "Other"; // TypeError: Assignment to constant variable.
\`\`\`

Use \`const\` by default. It tells readers, and the engine, that this name will always point to the same value.

## let: a value that will change

\`\`\`javascript
let lives = 3;
lives = lives - 1;
\`\`\`

Use \`let\` when you know you will reassign the variable later.

## var: the old way

\`var\` is how variables were created before 2015. It has surprising rules about where a variable can be seen, which causes bugs. You will find it in older code, but you should not use it in new code.

## Quick guide

- Start with \`const\`.
- Switch to \`let\` only when the value must change.
- Avoid \`var\`.

> Important: \`const\` stops you from reassigning the name. It does not make every value frozen, which you will see later with arrays and objects.

## Summary

Prefer \`const\`, use \`let\` when needed, and recognise \`var\` in old code.
`),
  L('data-types', 'js-variables', 3, 'Data types', 'The kinds of values JavaScript can hold.', `
Every value has a **type**. The type decides what you can do with the value. These are the basic types, called **primitives**.

## The primitive types

- **string**: text, such as \`"hello"\`
- **number**: whole and decimal numbers, such as \`42\` or \`3.14\`
- **boolean**: \`true\` or \`false\`
- **undefined**: a variable that has no value yet
- **null**: a value that means "nothing on purpose"
- **bigint** and **symbol**: advanced types you will rarely need at first

## Checking a type

The \`typeof\` operator tells you the type of a value:

\`\`\`javascript
console.log(typeof "hello"); // "string"
console.log(typeof 42);      // "number"
console.log(typeof true);    // "boolean"
let x;
console.log(typeof x);       // "undefined"
\`\`\`

## Strings and numbers behave differently

\`\`\`javascript
console.log(2 + 3);     // 5
console.log("2" + "3"); // "23"
\`\`\`

With numbers, \`+\` adds. With strings, \`+\` joins them together.

> Mistake: Forgetting that \`"5"\` in quotes is text, not a number, leads to results like \`"23"\` instead of \`5\`.

## Summary

Values come in types. Use \`typeof\` to check one, and remember that the type changes what an operator does.
`),
  L('type-conversion', 'js-variables', 4, 'Type conversion', 'Turning one type of value into another.', `
Sometimes you have a value of one type and need another. For example, text typed by a user is always a string, even if it looks like a number.

## Converting to a number

\`\`\`javascript
const age = "25";
const ageNumber = Number(age);
console.log(ageNumber + 1); // 26
\`\`\`

If the text is not a valid number, you get \`NaN\`, which means "Not a Number":

\`\`\`javascript
console.log(Number("hello")); // NaN
\`\`\`

## Converting to a string

\`\`\`javascript
const score = 90;
console.log(String(score) + " points"); // "90 points"
\`\`\`

## Converting to a boolean

\`\`\`javascript
console.log(Boolean(0));     // false
console.log(Boolean(""));    // false
console.log(Boolean("hi"));  // true
\`\`\`

Values that become \`false\` are called **falsy**: \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\` and \`false\` itself. Everything else is **truthy**.

## Automatic conversion

JavaScript sometimes converts values for you, which is called **coercion**:

\`\`\`javascript
console.log("5" * 2); // 10
console.log("5" + 2); // "52"
\`\`\`

The results differ because \`*\` only works on numbers, while \`+\` also joins strings.

> Tip: Convert on purpose with \`Number()\` and \`String()\` instead of relying on coercion. Your code becomes easier to read and to trust.

## Summary

Use \`Number()\`, \`String()\` and \`Boolean()\` to convert explicitly, and watch out for \`NaN\` and for automatic coercion.
`),
];

/** Fills an empty database with the starter technologies and sample course. Existing content is never touched. */
async function baseSeed() {
  if (redis) { if (await redis.get(SEEDED)) return; }
  else if ((await technologies.count()) > 0) return;
  if ((await technologies.count()) === 0) {
    for (const t of SEED_TECHS) await technologies.put(t);
    await courses.put(SEED_COURSE);
    for (const c of SEED_CHAPTERS) await chapters.put(c);
    for (const l of SEED_LESSONS) await lessons.put(l);
  }
  if (redis) await redis.set(SEEDED, '1');
}

/** One-time: adds the sample question banks and turns the assessment on for the two sample chapters (only where it was never configured). */
async function assessmentSeed() {
  if (redis && (await redis.get(SEEDED_ASSESS))) return;
  if (!redis && (await questions.count()) > 0) return;
  for (const q of SEED_QUESTIONS()) if (!(await questions.get(q.id))) await questions.put(q);
  for (const c of SEED_CHAPTERS) {
    const cur = await chapters.get(c.id);
    if (cur && cur.hasAssessment === undefined) await chapters.put({ ...cur, hasAssessment: true, questionCount: 5 });
  }
  if (redis) await redis.set(SEEDED_ASSESS, '1');
}

export const SEED_EXERCISES: Exercise[] = [
  {
    id: 'hello-world', chapterId: 'js-intro', title: 'Your first program', language: 'javascript', required: true, order: 1, status: 'published',
    instructions: '## The task\n\nWrite a program that prints the message `Hello, DailyCards!` to the console.\n\n- Use `console.log(...)`.\n- The message is text, so put it inside quotes.\n\n> Tip: Press **Run tests** whenever you want to check your work.',
    starter: '// Write your first program below\n',
    solution: "console.log('Hello, DailyCards!');\n",
    hints: ['console.log prints whatever you put between its brackets.', 'Text values need quotes around them, for example console.log("Hi").'],
    tests: [{ name: 'Prints the message', check: "assert(logs.includes('Hello, DailyCards!'), 'The console should show exactly: Hello, DailyCards!')" }],
  },
  {
    id: 'declare-variables', chapterId: 'js-variables', title: 'Declare two variables', language: 'javascript', required: true, order: 1, status: 'published',
    instructions: '## The task\n\nCreate two variables:\n\n1. `name` - a **constant** that holds your name as text.\n2. `score` - a variable that holds the number `0` and **can change later**.\n\nThen print a line that uses both, such as `Ada has 0 points`.\n\n> Important: Use `const` for values that never change and `let` for values that will.',
    starter: '// Declare name and score here\n',
    solution: "const name = 'Ada';\nlet score = 0;\nconsole.log(name + ' has ' + score + ' points');\n",
    hints: ['const name = "..." creates a value that cannot be reassigned.', 'Use let for score, because the test will add to it.'],
    tests: [
      { name: 'name is text', check: "assert(typeof name === 'string' && name.length > 0, 'name should be a non-empty string')" },
      { name: 'score starts at 0', check: "assert(score === 0, 'score should start at 0')" },
      { name: 'score can change', check: "score = score + 1; assert(score === 1, 'score should be declared with let')" },
      { name: 'something was printed', check: "assert(logs.length > 0, 'Print a line with console.log')" },
    ],
  },
  {
    id: 'convert-to-number', chapterId: 'js-variables', title: 'Convert text to a number', language: 'javascript', required: false, order: 2, status: 'published',
    instructions: '## The task (optional practice)\n\nWrite a function `toNumber(text)` that turns text such as `"42"` into the number `42`.\n\nIf the text is not a number, return `NaN`.',
    starter: 'function toNumber(text) {\n  // your code here\n}\n',
    solution: 'function toNumber(text) {\n  return Number(text);\n}\n',
    hints: ['The built-in Number() function converts text to a number.'],
    tests: [
      { name: 'converts whole numbers', check: "assert(toNumber('42') === 42, \"toNumber('42') should be 42\")" },
      { name: 'converts decimals', check: "assert(toNumber('3.5') === 3.5, \"toNumber('3.5') should be 3.5\")" },
      { name: 'returns NaN for words', check: "assert(Number.isNaN(toNumber('abc')), \"toNumber('abc') should be NaN\")" },
    ],
  },
];

/** One-time: adds the sample exercises. Learners who already completed a chapter keep it (completion is permanent). */
async function exerciseSeed() {
  if (redis && (await redis.get(SEEDED_EX))) return;
  if (!redis && (await exercises.count()) > 0) return;
  for (const e of SEED_EXERCISES) if (!(await exercises.get(e.id))) await exercises.put(e);
  if (redis) await redis.set(SEEDED_EX, '1');
}

/** One-time: adds the Flutter mobile course (published). Nothing existing is touched, and an admin can unpublish or edit it. */
async function flutterSeed() {
  if (redis ? await redis.get(SEEDED_FLUTTER) : await courses.get(FLUTTER_COURSE.id)) return;
  if (!(await technologies.get(FLUTTER_TECH.id))) await technologies.put(FLUTTER_TECH);
  await courses.put(FLUTTER_COURSE);
  for (const c of FLUTTER_CHAPTERS) if (!(await chapters.get(c.id))) await chapters.put(c);
  for (const l of FLUTTER_LESSONS) if (!(await lessons.get(l.id))) await lessons.put(l);
  for (const e of FLUTTER_EXERCISES) if (!(await exercises.get(e.id))) await exercises.put(e);
  if (redis) await redis.set(SEEDED_FLUTTER, '1');
}

export async function ensureLearnSeed() {
  await baseSeed();
  await assessmentSeed();
  await exerciseSeed();
  await flutterSeed();
  await ensurePythonSeed();
  await ensureWebSeed();
  await ensureFrenchSeed();
}
