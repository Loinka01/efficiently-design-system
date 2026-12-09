import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import './ButtonGroup.css';

/** Mirrors Figma "Button group item" (Position: Left, Middle, Right, Single × State: Default, Hover, Selected, Disabled). Single choice uses aria-pressed on each button. */
export interface ButtonGroupOption { value: string; label: string; icon?: IconName; disabled?: boolean; iconOnly?: boolean }
export interface ButtonGroupProps { label: string; options: ButtonGroupOption[]; value: string; onChange: (value: string) => void; size?: 'medium' | 'small'; children?: ReactNode }

export function ButtonGroup({ label, options, value, onChange, size = 'medium' }: ButtonGroupProps) {
  return (
    <div role="group" aria-label={label} className={`eff-button-group eff-button-group--${size}`}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} disabled={o.disabled} aria-label={o.iconOnly ? o.label : undefined} title={o.iconOnly ? o.label : undefined}
          className="eff-button-group__item" onClick={() => onChange(o.value)}>
          {o.icon && <Icon name={o.icon} size={16} />}
          {!o.iconOnly && o.label}
        </button>
      ))}
    </div>
  );
}
