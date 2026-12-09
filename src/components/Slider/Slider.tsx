import { useState } from 'react';
import { useFieldIds } from '../../utils/useId';
import './Slider.css';

/** Mirrors Figma "Input: Slider" (Value × Starting Point: Left, Center × Size × Disabled). Native range input: arrows, PageUp/Down, Home/End work by default. */
export interface SliderProps {
  label: string;
  value?: number;
  defaultValue?: number;
  onChange?: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Figma: Starting Point=Center fills from the middle (for −/+ adjustments like rotation). */
  origin?: 'start' | 'center';
  showValue?: boolean;
  /** Format for the visible value and aria-valuetext, e.g. v => `${v}%`. */
  format?: (v: number) => string;
  disabled?: boolean;
}

export function Slider({ label, value, defaultValue, onChange, min = 0, max = 100, step = 1, origin = 'start', showValue = true, format = String, disabled }: SliderProps) {
  const ids = useFieldIds();
  const [inner, setInner] = useState(defaultValue ?? (origin === 'center' ? (min + max) / 2 : min));
  const v = value ?? inner;
  const pct = ((v - min) / (max - min)) * 100;
  const from = origin === 'center' ? Math.min(50, pct) : 0;
  const to = origin === 'center' ? Math.max(50, pct) : pct;
  return (
    <div className={`eff-slider ${disabled ? 'eff-slider--disabled' : ''}`}>
      <div className="eff-slider__head">
        <label htmlFor={ids.id} className="eff-slider__label">{label}</label>
        {showValue && <span className="eff-slider__value" aria-hidden="true">{format(v)}</span>}
      </div>
      <input id={ids.id} type="range" className="eff-slider__input" min={min} max={max} step={step} value={v} disabled={disabled} aria-valuetext={format(v)}
        style={{ '--from': `${from}%`, '--to': `${to}%` } as React.CSSProperties}
        onChange={(e) => { const n = e.target.valueAsNumber; setInner(n); onChange?.(n); }} />
    </div>
  );
}
