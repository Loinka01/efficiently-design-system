import type { InputHTMLAttributes, ReactNode } from 'react';
import './Toggle.css';

/** Mirrors Figma "Toggle" (Size: Large, Small × Value: Off, On × State: Default, Hover, Focused, Disabled). Exposed as role="switch". */
export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  size?: 'large' | 'small';
  /** Figma: label left or right of the track. */
  labelPosition?: 'left' | 'right';
}

export function Toggle({ label, size = 'large', labelPosition = 'right', disabled, className = '', ...rest }: ToggleProps) {
  return (
    <label className={['eff-toggle', `eff-toggle--${size}`, labelPosition === 'left' && 'eff-toggle--label-left', disabled && 'eff-toggle--disabled', className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" className="eff-toggle__input" disabled={disabled} {...rest} />
      <span className="eff-toggle__track" aria-hidden="true"><span className="eff-toggle__thumb" /></span>
      {label && <span className="eff-toggle__label">{label}</span>}
    </label>
  );
}
