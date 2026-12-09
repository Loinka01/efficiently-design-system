import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import './Link.css';

/** Mirrors Figma Shared "Link" and "Link with Icon" (Size, State, icon left/right). External links get an icon and a screen reader hint. */
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  size?: 'medium' | 'small';
  variant?: 'default' | 'subtle';
  /** Figma "Link with Icon". */
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  external?: boolean;
}

export function Link({ children, size = 'medium', variant = 'default', icon, iconPosition = 'left', external, className = '', ...rest }: LinkProps) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const iconEl = icon && <Icon name={icon} size={size === 'small' ? 16 : 20} className="eff-link__icon" />;
  return (
    <a className={`eff-link eff-link--${size} eff-link--${variant} ${className}`.trim()} {...ext} {...rest}>
      {iconPosition === 'left' && iconEl}
      <span>{children}</span>
      {iconPosition === 'right' && iconEl}
      {external && <><Icon name="openInNew" size={size === 'small' ? 14 : 16} className="eff-link__icon" /><span className="eff-visually-hidden">(opens in a new tab)</span></>}
    </a>
  );
}
