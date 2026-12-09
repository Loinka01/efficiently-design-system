import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import './EmptyState.css';

/** Mirrors Figma "Empty state" on the Blankslate page (Type: No results, No data, First use, Error; Action). */
export interface EmptyStateProps {
  type?: 'no-results' | 'no-data' | 'first-use' | 'error';
  title: string;
  description?: string;
  /** Figma: Action. Usually a secondary Button. */
  action?: ReactNode;
}
const icons: Record<NonNullable<EmptyStateProps['type']>, IconName> = { 'no-results': 'search', 'no-data': 'inbox', 'first-use': 'add', error: 'error' };

export function EmptyState({ type = 'no-results', title, description, action }: EmptyStateProps) {
  return (
    <div className={`eff-empty eff-empty--${type}`} role={type === 'error' ? 'alert' : undefined}>
      <span className="eff-empty__icon"><Icon name={icons[type]} size={24} /></span>
      <h3 className="eff-empty__title">{title}</h3>
      {description && <p className="eff-empty__desc">{description}</p>}
      {action && <div className="eff-empty__action">{action}</div>}
    </div>
  );
}
