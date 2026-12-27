// Small stroke icons for the classroom. Decorative: every use sits beside a text label or an aria-label.
const P: Record<string, string> = {
  menu: 'M4 6h16M4 12h16M4 18h10',
  panel: 'M4 5h16v14H4zM15 5v14',
  focus: 'M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z',
  chev: 'M9 6l6 6-6 6',
  left: 'M15 6l-6 6 6 6',
  right: 'M9 6l6 6-6 6',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  code: 'M9 7l-5 5 5 5M15 7l5 5-5 5',
  flag: 'M6 21V4M6 5h11l-2 4 2 4H6',
};
export default function Icon({ n, size = 18 }: { n: keyof typeof P | string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={P[n]} /></svg>;
}
