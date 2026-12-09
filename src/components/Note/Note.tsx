import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import './Note.css';

/** Mirrors Figma Shared "Note" (white rounded card with text) and "Note for Devs". Adds optional tone, icon and title for inline guidance. */
export interface NoteProps { children: ReactNode; title?: string; tone?: 'neutral' | 'info' | 'warning' | 'danger' | 'success'; icon?: IconName | false }
const defaults: Record<NonNullable<NoteProps['tone']>, IconName | false> = { neutral: false, info: 'info', warning: 'warning', danger: 'error', success: 'checkCircle' };

export function Note({ children, title, tone = 'neutral', icon }: NoteProps) {
  const ic = icon ?? defaults[tone];
  return (
    <div className={`eff-note eff-note--${tone}`} role="note">
      {ic && <Icon name={ic} className="eff-note__icon" />}
      <div className="eff-note__body">
        {title && <strong className="eff-note__title">{title}</strong>}
        <div>{children}</div>
      </div>
    </div>
  );
}
