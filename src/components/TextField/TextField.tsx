import type { InputHTMLAttributes, ReactNode } from 'react';
import { useFieldIds } from '../../utils/useId';

/** Mirrors Figma "Input" (Size × State). Medium/Small show the label inline ("Label:"), Large stacks it above the value. */
export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  size?: 'large' | 'medium' | 'small';
  /** Figma: Helper + Helper text. Shown in red when `error` is set. */
  helperText?: string;
  /** Figma: State=Error. `true` or an error message (replaces the helper text). */
  error?: boolean | string;
  /** Figma: Suffix + Suffix text, e.g. a unit. */
  suffix?: string;
  /** Figma: Right icon + Icon swap. */
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export function TextField({ label, size = 'medium', helperText, error, suffix, rightIcon, fullWidth, disabled, id, className = '', ...rest }: TextFieldProps) {
  const ids = useFieldIds(id);
  const message = typeof error === 'string' ? error : helperText;
  const cls = ['eff-field', `eff-field--${size}`, error && 'eff-field--error', disabled && 'eff-field--disabled', fullWidth && 'eff-field--block', className].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <label className="eff-field__box" htmlFor={ids.id}>
        <span className="eff-field__content">
          <span className="eff-field__label">{size === 'large' ? label : `${label}:`}</span>
          <input id={ids.id} className="eff-field__control" disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={message ? ids.helper : undefined} {...rest} />
        </span>
        {suffix && <span className="eff-field__suffix">{suffix}</span>}
        {rightIcon && <span className="eff-field__icon" aria-hidden="true">{rightIcon}</span>}
      </label>
      {message && <span id={ids.helper} className="eff-field__helper">{message}</span>}
    </div>
  );
}
