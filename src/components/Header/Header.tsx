import type { ReactNode } from 'react';
import { Logo } from './Logo';
import { Icon } from '../../utils/icons';
import './Header.css';

export interface HeaderLink { id: string; label: string; href?: string }

/** Mirrors Figma "Header link" (State: Default, Active). Active link gets aria-current="page". */
function HeaderLinks({ links, active, label }: { links: HeaderLink[]; active?: string; label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="eff-header__links">
        {links.map((l) => (
          <li key={l.id}><a href={l.href ?? '#'} className="eff-header__link" aria-current={l.id === active ? 'page' : undefined}>{l.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

/** Mirrors Figma "App header": dark chrome bar with the logo, main links, and help, edition and account on the right. */
export interface AppHeaderProps { links: HeaderLink[]; active?: string; edition?: string; userInitials?: string; actions?: ReactNode }
export function AppHeader({ links, active, edition = 'Pro', userInitials = 'AK', actions }: AppHeaderProps) {
  return (
    <header className="eff-header">
      <div className="eff-header__start">
        <a href="#" className="eff-header__home" aria-label="efficiently home"><Logo title="" /></a>
        <HeaderLinks links={links} active={active} label="Main" />
      </div>
      <div className="eff-header__end">
        {actions}
        <button type="button" className="eff-header__help"><Icon name="help" size={16} />Learning path</button>
        <span className="eff-header__edition">{edition}</span>
        <button type="button" className="eff-header__account" aria-label={`${userInitials}, account menu`}>{userInitials}</button>
      </div>
    </header>
  );
}

/** Mirrors Figma "Project subheader": project name, project tabs (Header links) and comments. */
export interface ProjectSubheaderProps { project: string; tabs: HeaderLink[]; active?: string; unreadComments?: boolean }
export function ProjectSubheader({ project, tabs, active, unreadComments }: ProjectSubheaderProps) {
  return (
    <div className="eff-subheader">
      <span className="eff-subheader__project">{project}</span>
      <HeaderLinks links={tabs} active={active} label="Project" />
      <button type="button" className="eff-subheader__comments" aria-label={unreadComments ? 'Comments, unread' : 'Comments'}>
        <Icon name="comment" size={16} />{unreadComments && <span className="eff-subheader__dot" />}
      </button>
    </div>
  );
}
