import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

/** Mirrors Figma "Button" (Type × Size × State). Dark theme comes from data-theme="dark", not from a separate type. */
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  type?: 'primary' | 'secondary' | 'dark' | 'ghost' | 'outline';
  size?: 'large' | 'medium' | 'small' | 'xsmall';
  /** Figma: Left icon + Left icon swap */
  leftIcon?: ReactNode;
  /** Figma: Right icon + Right icon swap */
  rightIcon?: ReactNode;
  children: ReactNode;
  htmlType?: 'button' | 'submit' | 'reset';
}

export function Button({ type = 'primary', size = 'medium', leftIcon, rightIcon, children, htmlType = 'button', className = '', ...rest }: ButtonProps) {
  return (
    <button type={htmlType} className={`eff-button eff-button--${type} eff-button--${size} ${className}`.trim()} {...rest}>
      {leftIcon && <span className="eff-button__icon" aria-hidden="true">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="eff-button__icon" aria-hidden="true">{rightIcon}</span>}
    </button>
  );
}
