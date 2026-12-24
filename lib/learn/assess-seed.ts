import type { Question } from './types.ts';

type Q = [id: string, chapterId: string, kind: Question['kind'], prompt: string, code: string | null, options: string[], correct: number, explanation: string];

const D: Q[] = [
  ['js-what', 'js-intro', 'conceptual', 'Which statement best describes JavaScript?', null,
    ['A language for giving computers precise instructions, widely used on the web', 'A language that only sets the colours of a page', 'A database that stores user accounts', 'A newer version of Java'], 0,
    'JavaScript is a programming language. It is not a styling language, a database, or a version of Java.'],
  ['js-java', 'js-intro', 'true_false', 'JavaScript and Java are the same language.', null, [], 1,
    'They are unrelated languages that happen to have similar names.'],
  ['js-node', 'js-intro', 'multiple_choice', 'Which tool lets JavaScript run outside the browser, for example on a server?', null,
    ['Node.js', 'CSS', 'A spreadsheet', 'A web font'], 0, 'Node.js runs JavaScript outside the browser and uses the same V8 engine as Chrome.'],
  ['js-order', 'js-intro', 'code_output', 'What does this program print?', 'console.log("First");\nconsole.log("Second");',
    ['First, then Second, on separate lines', 'Second, then First', 'Only Second', 'Nothing, it causes an error'], 0, 'Statements run from top to bottom, one after another.'],
  ['js-f12', 'js-intro', 'multiple_choice', 'On most computers, which key opens the browser developer tools?', null,
    ['F12', 'F1', 'Escape', 'Tab'], 0, 'F12 opens the developer tools, where the Console tab runs JavaScript.'],
  ['js-notfound', 'js-intro', 'reasoning', 'You type node --version in a terminal and it says the command is not recognised. What is the most likely reason?', null,
    ['Node.js is not installed, or is not on the system path', 'Your JavaScript file has too many comments', 'The browser is closed', 'JavaScript only works on web pages'], 0,
    'The terminal cannot find a program called node, so it has not been installed or its folder is missing from the path.'],
  ['js-comment', 'js-intro', 'true_false', 'Everything after // on a line is ignored by the JavaScript engine.', null, [], 0,
    'Text after // is a comment, a note for people that the engine skips.'],
  ['js-engine', 'js-intro', 'multiple_choice', 'What does a JavaScript engine do?', null,
    ['Reads your code and carries out its instructions', 'Designs the layout of the page', 'Stores your code on the internet', 'Turns JavaScript into Java'], 0,
    'The engine reads the text of your program and runs it.'],

  ['v-const', 'js-variables', 'multiple_choice', 'Which keyword should you use by default for a value that will not be reassigned?', null,
    ['const', 'var', 'let', 'static'], 0, 'Start with const and switch to let only when the value must change.'],
  ['v-score', 'js-variables', 'code_output', 'What does this program print?', 'let score = 10;\nscore = score + 5;\nconsole.log(score);',
    ['15', '10', '105', 'It causes an error'], 0, 'A let variable can be changed. score becomes 10 + 5, which is 15.'],
  ['v-reassign', 'js-variables', 'true_false', 'A variable declared with const can be given a new value later.', null, [], 1,
    'Assigning to a const variable throws a TypeError.'],
  ['v-plus', 'js-variables', 'code_output', 'What does this print?', 'console.log("2" + "3");',
    ['"23"', '5', '"5"', 'NaN'], 0, 'With strings, + joins the text together, so the result is the string "23".'],
  ['v-typeof', 'js-variables', 'multiple_choice', 'What does typeof 42 return?', null,
    ['"number"', '"string"', '"integer"', '"digit"'], 0, 'JavaScript has one number type for whole and decimal numbers, so typeof 42 is "number".'],
  ['v-nan', 'js-variables', 'conceptual', 'What does Number("hello") give?', null,
    ['NaN', '0', 'null', 'An error that stops the program'], 0, 'Text that is not a valid number converts to NaN, meaning "Not a Number".'],
  ['v-convert', 'js-variables', 'reasoning', 'A form gives your code the text "25". You want to add 1 and get 26. What should you do?', null,
    ['Convert it with Number() before adding', 'Add 1 directly, because JavaScript always converts text', 'Wrap the 1 in quotes', 'Use String() on the text'], 0,
    'Adding 1 to the text "25" would join them into "251". Convert to a number first, then add.'],
  ['v-star', 'js-variables', 'code_output', 'What does this print?', 'console.log("5" * 2);',
    ['10', '"52"', '"10"', 'NaN'], 0, 'The * operator only works on numbers, so "5" is converted to 5 and the result is the number 10.'],
];

export const SEED_QUESTIONS = (): Question[] => D.map(([id, chapterId, kind, prompt, code, opts, correct, explanation]) => {
  const options = kind === 'true_false' ? [{ id: 'true', text: 'True' }, { id: 'false', text: 'False' }] : opts.map((text, i) => ({ id: 'abcdef'[i], text }));
  return {
    id, chapterId, kind, prompt, ...(code ? { code } : {}), options, correct: options[correct].id, explanation,
    difficulty: 'beginner' as const, status: 'approved' as const, source: 'human' as const, createdBy: 'seed', updatedAt: new Date().toISOString(),
  };
});
