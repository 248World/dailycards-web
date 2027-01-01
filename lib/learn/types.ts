export type Status = 'draft' | 'published';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Category =
  | 'web' | 'mobile' | 'fundamentals' | 'backend' | 'databases' | 'apis'
  | 'networking' | 'security' | 'engineering' | 'ai' | 'data';

/** A language or subject area, e.g. JavaScript. New ones are added as data, not code. */
export type Technology = { id: string; name: string; category: Category; order: number; status: Status };

export type Course = {
  id: string; techId: string; title: string; description: string;
  category: Category; difficulty: Difficulty; objectives: string[];
  minutes: number; order: number; status: Status;
};

export type Chapter = {
  id: string; courseId: string; title: string; description: string;
  objectives: string[]; order: number; status: Status;
  /** Exercise ids that must be completed before the assessment (filled in by the Code Lab phase). */
  requiredExercises: string[];
  /** Percentage needed to pass. Defaults to PASS_MARK; server-side only. */
  passMark?: number;
  /** True once the chapter has an approved question bank (Phase 6). Until then no assessment gates the chapter. */
  hasAssessment?: boolean;
  /** How many questions each attempt draws from the approved bank. */
  questionCount?: number;
};

export type Block =
  | { type: 'heading'; text: string; level: 2 | 3 }
  | { type: 'text'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'note'; kind: 'important' | 'mistake' | 'tip'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string }
  | { type: 'table'; head: string[]; rows: string[][] };

export type Lesson = {
  id: string; chapterId: string; title: string; order: number; status: Status;
  summary?: string;
  /** Drafted by the AI assistant. Such lessons are always created as drafts and need an admin to publish them. */
  source?: 'ai';
  reviewedBy?: string;
  /** Lesson source in the restricted Markdown described in lib/learn/markdown.ts. Rendered safely, never as raw HTML. */
  body: string;
};

export type QuestionKind = 'multiple_choice' | 'true_false' | 'code_output' | 'conceptual' | 'reasoning';
export type QuestionStatus = 'draft' | 'approved' | 'retired';

/** A single-answer question. Only approved questions are ever drawn into an assessment. */
export type Question = {
  id: string; chapterId: string; kind: QuestionKind; prompt: string; code?: string;
  options: { id: string; text: string }[];
  correct: string; // option id; never sent to the browser while an attempt is open
  explanation: string; difficulty: Difficulty; status: QuestionStatus;
  source: 'human' | 'ai'; createdBy: string; updatedAt: string;
};

export type Attempt = {
  id: string; accountId: string; chapterId: string; courseId: string; number: number;
  questionIds: string[];
  optionOrder: Record<string, string[]>;
  /** Server-side answer key snapshotted at the start, so later edits to the bank never change a past or running attempt. */
  key: Record<string, { correct: string; explanation: string; prompt: string; options: Record<string, string> }>;
  startedAt: string; status: 'in_progress' | 'submitted' | 'expired';
  /** What was displayed to the learner, kept with the attempt. */
  shown?: Record<string, { kind: QuestionKind; prompt: string; code?: string }>;
  answers?: Record<string, string | null>;
  correct?: number; total?: number; pct?: number; passed?: boolean; submittedAt?: string; seconds?: number;
};

export type TerminalStep = {
  /** What the learner is asked to do, for example a problem to diagnose. */
  task: string;
  /** Commands accepted for this step. `*` matches one word, `**` matches anything. */
  accept: string[];
  /** What the simulated terminal prints after a correct command. */
  output: string;
  hint?: string;
  /** Printed when the learner types something else. */
  wrong?: string;
};

/** A browser-run coding exercise. The tests run in a sandboxed iframe; the server never executes learner code. */
export type Exercise = {
  id: string; chapterId: string; title: string;
  /** Instructions in the same restricted Markdown as lessons. */
  instructions: string;
  language: 'javascript' | 'python' | 'web';
  starter: string;
  /** Reference solution. Never sent to a learner until they have completed the exercise. */
  solution: string;
  hints: string[];
  /** Each check is JavaScript run after the learner's code. It uses assert(condition, message) and the console output in `logs`. */
  tests: { name: string; check: string }[];
  /** Required exercises must be completed before the chapter's assessment. */
  required: boolean;
  /** 'code' runs JavaScript in the browser sandbox (default). 'terminal' is a guided command-line scenario checked on the server. */
  kind?: 'code' | 'terminal';
  /** Terminal exercises only. The accepted commands and outputs stay on the server; learners only ever see `task` and `hint`. */
  steps?: TerminalStep[];
  order: number; status: Status;
};
