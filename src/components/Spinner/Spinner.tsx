import './Spinner.css';

/** Mirrors Figma Shared "Spinner" (Color Blue/Grey/White; Angle variants are animation keyframes). */
export interface SpinnerProps { color?: 'blue' | 'grey' | 'white'; size?: number; label?: string }

export function Spinner({ color = 'blue', size = 24, label = 'Loading' }: SpinnerProps) {
  return (
    <span role="status" aria-live="polite">
      <span className={`eff-spinner eff-spinner--${color}`} style={{ width: size, height: size, boxSizing: 'border-box' }} aria-hidden="true" />
      <span className="eff-visually-hidden">{label}</span>
    </span>
  );
}
