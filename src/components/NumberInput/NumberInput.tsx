import { useState } from 'react';
import { useFieldIds } from '../../utils/useId';
import { Icon } from '../../utils/icons';
import './NumberInput.css';

/** Mirrors Figma "Input Number" (Size × Hovered, Focused, Disabled; Measurement unit, increment/decrement controls). Native input type=number keeps ↑↓ keyboard steps. */
export interface NumberInputProps {
  label: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Figma: Has Measurement + Measurement Value, e.g. "px", "in". */
  unit?: string;
  size?: 'large' | 'medium' | 'small';
  disabled?: boolean;
  error?: boolean | string;
  helperText?: string;
}

export function NumberInput({ label, value, defaultValue = 0, onChange, min, max, step = 1, unit, size = 'medium', disabled, error, helperText }: NumberInputProps) {
  const ids = useFieldIds();
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const clamp = (n: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));
  const set = (n: number) => { const c = clamp(Number.isFinite(n) ? n : 0); setInner(c); onChange?.(c); };
  const message = typeof error === 'string' ? error : helperText;
  const cls = ['eff-field', 'eff-number', `eff-field--${size}`, error && 'eff-field--error', disabled && 'eff-field--disabled'].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <label className="eff-field__box" htmlFor={ids.id}>
        <span className="eff-field__content">
          <span className="eff-field__label">{size === 'large' ? label : `${label}:`}</span>
          <input id={ids.id} type="number" inputMode="decimal" className="eff-field__control eff-number__input" value={v} min={min} max={max} step={step} disabled={disabled}
            aria-invalid={error ? true : undefined} aria-describedby={message ? ids.helper : undefined} onChange={(e) => set(e.target.valueAsNumber)} />
        </span>
        {unit && <span className="eff-number__unit">{unit}</span>}
        <span className="eff-number__controls">
          <button type="button" tabIndex={-1} aria-hidden="true" disabled={disabled || (max !== undefined && v >= max)} onClick={(e) => { e.preventDefault(); set(v + step); }}><Icon name="arrowUp" size={12} /></button>
          <button type="button" tabIndex={-1} aria-hidden="true" disabled={disabled || (min !== undefined && v <= min)} onClick={(e) => { e.preventDefault(); set(v - step); }}><Icon name="arrowDown" size={12} /></button>
        </span>
      </label>
      {message && <span id={ids.helper} className="eff-field__helper">{message}</span>}
    </div>
  );
}
