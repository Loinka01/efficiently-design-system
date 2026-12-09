import type { ReactNode } from 'react';
import './ScrollArea.css';

/** Mirrors Figma Shared "Scrollbar" (Size: 4, 6, 8 × Version). A scroll container with thin token-coloured scrollbars. Focusable so keyboard users can scroll it (WCAG 2.1.1). */
export interface ScrollAreaProps { label: string; size?: 4 | 6 | 8; height?: number | string; width?: number | string; children: ReactNode }

export function ScrollArea({ label, size = 6, height = 240, width = '100%', children }: ScrollAreaProps) {
  return <div className={`eff-scroll eff-scroll--${size}`} role="region" aria-label={label} tabIndex={0} style={{ height, width }}>{children}</div>;
}
