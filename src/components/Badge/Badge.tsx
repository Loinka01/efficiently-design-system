import type { ReactNode } from 'react';
import './Badge.css';

export type BadgeStatus = 'danger' | 'warning' | 'highlight' | 'info' | 'success' | 'bidding' | 'neutral';

/** Mirrors Figma "Status badge" on the Label page (Status × Style: Subtle, Filled, Dot). */
export interface StatusBadgeProps { status?: BadgeStatus; variant?: 'subtle' | 'filled' | 'dot'; children: ReactNode }

export function StatusBadge({ status = 'neutral', variant = 'subtle', children }: StatusBadgeProps) {
  return (
    <span className={`eff-badge eff-badge--${variant} eff-badge--${status}`}>
      {variant === 'dot' && <span className="eff-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

/** Mirrors Figma "Count badge" on the Counter label page (Tone: Accent, Danger, Neutral). */
export interface CountBadgeProps { count: number; max?: number; tone?: 'accent' | 'danger' | 'neutral'; /** Screen reader text, e.g. "3 unread comments". */ label?: string }

export function CountBadge({ count, max = 99, tone = 'accent', label }: CountBadgeProps) {
  const text = count > max ? `${max}+` : String(count);
  return <span className={`eff-count eff-count--${tone}`} aria-label={label}>{text}</span>;
}
