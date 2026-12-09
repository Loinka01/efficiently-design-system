import type { ReactNode } from 'react';
import './Sidebar.css';

/** Mirrors Figma Shared "Sidebar" (Theme: Dark, Light × Paddings). A side panel that holds navigation or filters. */
export interface SidebarProps { title?: string; theme?: 'dark' | 'light'; padded?: boolean; width?: number; children: ReactNode }
export function Sidebar({ title, theme = 'dark', padded = true, width = 280, children }: SidebarProps) {
  return (
    <aside className={`eff-sidebar eff-sidebar--${theme} ${padded ? 'eff-sidebar--padded' : ''}`} style={{ width }} aria-label={title}>
      {title && <h2 className="eff-sidebar__title">{title}</h2>}
      {children}
    </aside>
  );
}
