type Props = { value: number; max: number; label: string };

/** Accessible progress bar. Colour changes only when complete, so colour is never the sole signal. */
export default function ProgressBar({ value, max, label }: Props) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={`progress${pct === 100 ? ' ok' : ''}`} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
