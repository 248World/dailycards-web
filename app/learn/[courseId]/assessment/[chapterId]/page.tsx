import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AssessmentRunner from '@/components/AssessmentRunner';
import { chapters } from '@/lib/learn/repo';
import { courseOutline } from '@/lib/learn/public';
import { PASS_MARK } from '@/lib/learn/rules';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ courseId: string; chapterId: string }> };

export const metadata: Metadata = { title: 'Chapter assessment | DailyCards', robots: { index: false, follow: false } };

export default async function AssessmentPage({ params }: P) {
  const { courseId, chapterId } = await params;
  const o = await courseOutline(courseId);
  const ch = await chapters.get(chapterId);
  if (!o || !ch || ch.courseId !== courseId || ch.status !== 'published' || !ch.hasAssessment) notFound();
  return (
    <main className="assess">
      <Link href={`/learn/${courseId}`} className="logo" style={{ marginBottom: 24 }}><span className="dot" aria-hidden="true" />DailyCards</Link>
      <AssessmentRunner chapterId={ch.id} courseId={courseId} chapterTitle={ch.title} courseTitle={o.course.title} count={ch.questionCount ?? 5} passMark={ch.passMark ?? PASS_MARK} />
    </main>
  );
}
