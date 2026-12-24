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
};

export type Block =
  | { type: 'heading'; text: string; level: 2 | 3 }
  | { type: 'text'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'note'; kind: 'important' | 'mistake' | 'tip'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string };

export type Lesson = {
  id: string; chapterId: string; title: string; order: number; status: Status;
  summary?: string;
  /** Lesson source in the restricted Markdown described in lib/learn/markdown.ts. Rendered safely, never as raw HTML. */
  body: string;
};
