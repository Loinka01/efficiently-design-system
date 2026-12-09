import { useState } from 'react';
import { Icon } from '../../utils/icons';
import './Stepper.css';

/** Mirrors Figma Shared "Input/Stepper" (minus, number, plus; Light/Dark via theme). Quantity control: buttons have labels, the value is announced through a live region. */
export interface StepperProps { label: string; value?: number; defaultValue?: number; onChange?: (v: number) => void; min?: number; max?: number; step?: number; disabled?: boolean }

export function Stepper({ label, value, defaultValue = 1, onChange, min = 0, max = 999, step = 1, disabled }: StepperProps) {
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); setInner(c); onChange?.(c); };
  return (
    <div className="eff-stepper" role="group" aria-label={label}>
      <button type="button" className="eff-stepper__btn" aria-label={`Decrease ${label}`} disabled={disabled || v <= min} onClick={() => set(v - step)}><Icon name="remove" size={16} /></button>
      <output className="eff-stepper__value" aria-live="polite">{v}</output>
      <button type="button" className="eff-stepper__btn" aria-label={`Increase ${label}`} disabled={disabled || v >= max} onClick={() => set(v + step)}><Icon name="add" size={16} /></button>
    </div>
  );
}
