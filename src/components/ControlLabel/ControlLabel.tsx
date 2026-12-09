import type { LabelHTMLAttributes, ReactNode } from 'react';
import { Tooltip } from '../Tooltip/Tooltip';
import { Icon } from '../../utils/icons';
import './ControlLabel.css';

/** Mirrors Figma Shared "Control Label" (Size: Medium, Small, XSmall × Color: Initial, Inversed, Grey × Bold × Disabled; Info Icon). A label for custom controls, with an optional info tooltip. */
export interface ControlLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
  size?: 'medium' | 'small' | 'xsmall';
  color?: 'initial' | 'inversed' | 'grey';
  bold?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Figma: Info Icon. Text shown in a tooltip on hover or focus. */
  info?: string;
}

export function ControlLabel({ children, size = 'medium', color = 'initial', bold, disabled, required, info, className = '', ...rest }: ControlLabelProps) {
  return (
    <span className={['eff-control-label', `eff-control-label--${size}`, `eff-control-label--${color}`, bold && 'eff-control-label--bold', disabled && 'eff-control-label--disabled', className].filter(Boolean).join(' ')}>
      <label aria-disabled={disabled || undefined} {...rest}>{children}{required && <span className="eff-control-label__req" aria-hidden="true"> *</span>}</label>
      {info && (
        <Tooltip content={info} placement="right">
          <button type="button" className="eff-control-label__info" aria-label={`About ${typeof children === 'string' ? children : 'this field'}`}><Icon name="info" size={14} /></button>
        </Tooltip>
      )}
    </span>
  );
}
