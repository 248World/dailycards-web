import type { ChapterState } from '@/lib/learn/rules';

export type OutlineLesson = { id: string; /** null for a locked chapter: titles are never sent for chapters the learner cannot open. */ title: string | null; done: boolean; current: boolean };
export type OutlineChapter = {
  id: string; title: string; n: number; state: ChapterState; done: number; total: number; current: boolean;
  lessons: OutlineLesson[];
  exercises: { id: string; title: string; done: boolean; required: boolean }[];
  assessment: null | { status: 'passed' | 'ready' | 'waiting'; pct: number | null; href: string };
};
export type ClassroomData = {
  courseId: string; courseTitle: string; tech: string; lessonId: string; lessonTitle: string; chapterTitle: string;
  lessonsDone: number; lessonsTotal: number; lessonNo: number; lessonCount: number; chapters: OutlineChapter[];
  // Practice and assessment pages reuse the workspace without the lesson details column.
  kind?: 'lesson' | 'exercise' | 'assessment'; activeId?: string; whereLabel?: string;
};
export type PanelData = {
  done: boolean; chapterDone: number; chapterTotal: number; objectives: string[];
  sections: { id: string; text: string; level: 2 | 3 }[]; concepts: string[]; resources: { text: string; href: string }[];
};
