import { useRef, useState, type InputHTMLAttributes } from 'react';
import { Icon } from '../../utils/icons';
import './SearchField.css';

/** Mirrors Figma "Search field" (Size: Medium, Small × State: Default, Hover, Focused, Filled × Style: Pill, Field). */
export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Accessible name (no visible label in the design). */
  label: string;
  size?: 'medium' | 'small';
  variant?: 'pill' | 'field';
  onClear?: () => void;
}

export function SearchField({ label, size = 'medium', variant = 'field', onClear, value, defaultValue, onChange, className = '', ...rest }: SearchFieldProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const current = value !== undefined ? String(value) : inner;
  return (
    <div role="search" aria-label={label} className={`eff-search eff-search--${size} eff-search--${variant} ${className}`.trim()}>
      <Icon name="search" size={size === 'small' ? 16 : 20} className="eff-search__icon" />
      <input ref={ref} type="search" aria-label={label} className="eff-search__input" value={current}
        onChange={(e) => { setInner(e.target.value); onChange?.(e); }} {...rest} />
      {current && (
        <button type="button" className="eff-search__clear" aria-label="Clear search"
          onClick={() => { setInner(''); onClear?.(); ref.current?.focus(); }}>
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
}
