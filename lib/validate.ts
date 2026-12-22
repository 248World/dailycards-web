import { Card, Tone } from './types';

const tones: Tone[] = ['yellow', 'white', 'blue', 'orange'];
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Validates the editable content fields. Workflow fields (status, createdBy) are set by the server.
export function parseCard(body: any): Omit<Card, 'status' | 'createdBy' | 'updatedBy' | 'updatedAt'> | string {
  const tag = str(body?.tag, 40);
  const title = str(body?.title, 80);
  const publishOn = str(body?.publishOn, 10);
  if (!tag || !title) return 'Tag and title are required.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishOn)) return 'Publish date must be YYYY-MM-DD.';
  const items = Array.isArray(body?.items)
    ? body.items.slice(0, 8).map((i: any) => ({
        head: str(i?.head, 60),
        body: str(i?.body, 240),
        tone: tones.includes(i?.tone) ? (i.tone as Tone) : undefined,
      })).filter((i: { head: string }) => i.head)
    : [];
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  return {
    id: str(body?.id, 80) || `${publishOn}-${slug}`,
    publishOn,
    deck: str(body?.deck, 40) || 'Daily',
    tag,
    title,
    intro: str(body?.intro, 300) || undefined,
    items,
    code: str(body?.code, 600) || undefined,
    note: str(body?.note, 300) || undefined,
    sources: str(body?.sources, 400) || undefined,
  };
}
