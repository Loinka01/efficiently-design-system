import type { SelectHTMLAttributes } from 'react';
import { useFieldIds } from '../../utils/useId';
import './Select.css';

export interface SelectOption { value: string; label: string; disabled?: boolean }

/** Mirrors Figma "Select" (Size × State): the Input field with an arrow_drop_down icon. Uses a native <select> for full keyboard and screen reader support. */
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label: string;
  options: SelectOption[];
  size?: 'large' | 'medium' | 'small';
  placeholder?: string;
  helperText?: string;
  error?: boolean | string;
  fullWidth?: boolean;
}

export function Select({ label, options, size = 'medium', placeholder, helperText, error, fullWidth, disabled, id, className = '', defaultValue, value, ...rest }: SelectProps) {
  const ids = useFieldIds(id);
  const message = typeof error === 'string' ? error : helperText;
  const cls = ['eff-field', 'eff-select', `eff-field--${size}`, error && 'eff-field--error', disabled && 'eff-field--disabled', fullWidth && 'eff-field--block', className].filter(Boolean).join(' ');
  const valueProps = value !== undefined ? { value } : { defaultValue: defaultValue ?? (placeholder ? '' : undefined) };
  return (
    <div className={cls}>
      <label className="eff-field__box" htmlFor={ids.id}>
        <span className="eff-field__content">
          <span className="eff-field__label">{size === 'large' ? label : `${label}:`}</span>
          <select id={ids.id} className="eff-field__control eff-select__control" disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={message ? ids.helper : undefined} {...valueProps} {...rest}>
            {placeholder && <option value="" disabled>{placeholder}</option>}
            {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
          </select>
        </span>
        <svg className="eff-field__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5z" fill="currentColor" /></svg>
      </label>
      {message && <span id={ids.helper} className="eff-field__helper">{message}</span>}
    </div>
  );
}
