export type Tone = 'yellow' | 'white' | 'blue' | 'orange';
export type Status = 'draft' | 'review' | 'published' | 'trashed';
export type Role = 'admin' | 'writer';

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
  sources?: string;
  // Workflow fields. Cards without a status (older cards) count as published.
  status?: Status;
  trashedFrom?: Status;
  createdBy?: string;
  updatedBy?: string;
  updatedAt?: string;
  reviewNote?: string;
};

export type User = { username: string; role: Role; createdAt: string; owner?: boolean };
