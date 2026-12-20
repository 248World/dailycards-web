export type Tone = 'yellow' | 'white' | 'blue' | 'orange';

export type Card = {
  id: string;
  publishOn: string; // YYYY-MM-DD
  deck: string;
  tag: string;
  title: string;
  intro?: string;
  items?: { head: string; body: string; tone?: Tone }[];
  code?: string;
  note?: string;
};
