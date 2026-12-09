import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import { Spinner } from '../Spinner/Spinner';
import './IconButton.css';

/** Mirrors Figma "DS Icon Button" (Type: Default, With Outline, Primary × Size 16–40 × Hovered, Pressed, Focused, Disabled, Selected, Loading). Needs an accessible label. */
export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  icon: IconName;
  /** Accessible name, also shown as the native tooltip. */
  label: string;
  type?: 'default' | 'outline' | 'primary';
  size?: 16 | 20 | 24 | 32 | 40;
  /** Figma: Selected. Renders aria-pressed, for toggling tools. */
  selected?: boolean;
  loading?: boolean;
}

const iconSize = { 16: 12, 20: 16, 24: 20, 32: 20, 40: 24 } as const;

export function IconButton({ icon, label, type = 'default', size = 24, selected, loading, disabled, className = '', ...rest }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={selected} aria-busy={loading || undefined} disabled={disabled || loading}
      className={['eff-icon-button', `eff-icon-button--${type}`, selected && 'eff-icon-button--selected', className].filter(Boolean).join(' ')}
      style={{ width: size, height: size }} {...rest}>
      {loading ? <Spinner size={iconSize[size]} color={type === 'primary' ? 'white' : 'grey'} label={`${label}, loading`} /> : <Icon name={icon} size={iconSize[size]} />}
    </button>
  );
}
