import { useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import './Checkbox.css';

/** Mirrors Figma "Checkbox" (Value: Off, On, Indeterminate × State: Default, Hover, Focused, Disabled). */
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Figma: Label + Show label. Without a visible label pass aria-label. */
  label?: ReactNode;
  indeterminate?: boolean;
}

export function Checkbox({ label, indeterminate = false, className = '', disabled, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; }, [indeterminate]);
  return (
    <label className={`eff-check ${disabled ? 'eff-check--disabled' : ''} ${className}`.trim()}>
      <input ref={ref} type="checkbox" className="eff-check__input" disabled={disabled} aria-checked={indeterminate ? 'mixed' : undefined} {...rest} />
      <span className="eff-check__box" aria-hidden="true">
        <svg className="eff-check__mark" viewBox="0 0 16 16"><path d="M3.5 8.2l3 3 6-6.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span className="eff-check__dash" />
      </span>
      {label && <span className="eff-check__label">{label}</span>}
    </label>
  );
}
