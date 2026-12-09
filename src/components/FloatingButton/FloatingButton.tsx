import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import './FloatingButton.css';

/** Mirrors Figma Shared "Button/Floating" (Type: Primary × Size: Default 40, Medium 32 × Hovered, Disabled). Round accent button for the main action on a canvas; can be pinned to a corner. */
export interface FloatingButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  icon: IconName;
  label: string;
  size?: 'default' | 'medium';
  /** Pins the button to the bottom-right corner of the nearest positioned parent. */
  pinned?: boolean;
  /** Shows the label next to the icon (extended FAB). */
  extended?: boolean;
}

export function FloatingButton({ icon, label, size = 'default', pinned, extended, className = '', ...rest }: FloatingButtonProps) {
  return (
    <button type="button" aria-label={extended ? undefined : label} title={extended ? undefined : label}
      className={['eff-fab', `eff-fab--${size}`, pinned && 'eff-fab--pinned', extended && 'eff-fab--extended', className].filter(Boolean).join(' ')} {...rest}>
      <Icon name={icon} size={24} />
      {extended && <span>{label}</span>}
    </button>
  );
}
