import type { ReactNode } from 'react';
import './Pill.css';

/** Mirrors Figma "Pill" (Shape: Rounded, Squared × Selected × State: Default, Hover, Disabled; Check, Remove). A toggle chip used for filters. */
export interface PillProps {
  children: ReactNode;
  shape?: 'rounded' | 'squared';
  selected?: boolean;
  disabled?: boolean;
  /** Figma: Check. Shows a check mark when selected. */
  showCheck?: boolean;
  onClick?: () => void;
  /** Figma: Remove. Renders a separate remove button. */
  onRemove?: () => void;
}

export function Pill({ children, shape = 'rounded', selected = false, disabled, showCheck, onClick, onRemove }: PillProps) {
  return (
    <span className={['eff-pill', `eff-pill--${shape}`, selected && 'eff-pill--selected', disabled && 'eff-pill--disabled'].filter(Boolean).join(' ')}>
      <button type="button" className="eff-pill__main" aria-pressed={selected} disabled={disabled} onClick={onClick}>
        {showCheck && selected && <svg className="eff-pill__icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.2l3 3 6-6.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        {children}
      </button>
      {onRemove && (
        <button type="button" className="eff-pill__remove" aria-label={`Remove ${typeof children === 'string' ? children : ''}`.trim()} disabled={disabled} onClick={onRemove}>
          <svg className="eff-pill__icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      )}
    </span>
  );
}
