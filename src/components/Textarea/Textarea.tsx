import { useState, type TextareaHTMLAttributes } from 'react';
import { useFieldIds } from '../../utils/useId';
import './Textarea.css';

/** Mirrors Figma "Textarea" (State: Default, Focused, Error, Disabled; Counter on/off). */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helperText?: string;
  error?: boolean | string;
  /** Figma: Counter. Needs maxLength. */
  showCounter?: boolean;
}

export function Textarea({ label, helperText, error, showCounter, maxLength, disabled, id, className = '', onChange, defaultValue, value, rows = 4, ...rest }: TextareaProps) {
  const ids = useFieldIds(id);
  const [len, setLen] = useState(String(value ?? defaultValue ?? '').length);
  const message = typeof error === 'string' ? error : helperText;
  const cls = ['eff-field', 'eff-textarea', error && 'eff-field--error', disabled && 'eff-field--disabled', className].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <label className="eff-textarea__label" htmlFor={ids.id}>{label}</label>
      <div className="eff-field__box eff-textarea__box">
        <textarea id={ids.id} className="eff-field__control eff-textarea__control" rows={rows} maxLength={maxLength} disabled={disabled} value={value} defaultValue={defaultValue}
          aria-invalid={error ? true : undefined} aria-describedby={message ? ids.helper : undefined}
          onChange={(e) => { setLen(e.target.value.length); onChange?.(e); }} {...rest} />
      </div>
      {(message || showCounter) && (
        <div className="eff-textarea__footer">
          <span id={ids.helper} className="eff-field__helper">{message}</span>
          {showCounter && maxLength && <span className="eff-textarea__counter" aria-live="polite">{len}/{maxLength}</span>}
        </div>
      )}
    </div>
  );
}
