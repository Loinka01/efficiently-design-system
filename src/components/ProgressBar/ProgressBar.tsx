import './ProgressBar.css';

/** Mirrors Figma Shared "Progress Bar" (Percent 0–100 × State Progress/Error/Success). */
export interface ProgressBarProps { value: number; state?: 'progress' | 'error' | 'success'; label: string; message?: string }

export function ProgressBar({ value, state = 'progress', label, message }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value));
  const status = state === 'error' ? (message ?? 'Failed') : state === 'success' ? (message ?? 'Done') : `${v}%`;
  return (
    <div className={`eff-progress eff-progress--${state}`}>
      <div className="eff-progress__head"><span>{label}</span><span>{status}</span></div>
      <div className="eff-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}>
        <div className="eff-progress__fill" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}
