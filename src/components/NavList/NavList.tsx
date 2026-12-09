import { Icon, type IconName } from '../../utils/icons';
import './NavList.css';

/** Mirrors Figma "Nav item" on the Nav list page (State: Default, Hover, Selected, Disabled; Icon, Meta). */
export interface NavItem { id: string; label: string; href?: string; icon?: IconName; meta?: string; disabled?: boolean }
export interface NavListProps { items: NavItem[]; selected?: string; onSelect?: (id: string) => void; label: string }

export function NavList({ items, selected, onSelect, label }: NavListProps) {
  return (
    <nav aria-label={label} className="eff-navlist">
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <a href={it.disabled ? undefined : it.href ?? '#'} aria-current={it.id === selected ? 'page' : undefined} aria-disabled={it.disabled || undefined}
              className={`eff-navlist__item ${it.id === selected ? 'eff-navlist__item--selected' : ''}`}
              onClick={(e) => { if (it.disabled) return e.preventDefault(); if (onSelect) { e.preventDefault(); onSelect(it.id); } }}>
              {it.icon && <Icon name={it.icon} className="eff-navlist__icon" />}
              <span className="eff-navlist__label">{it.label}</span>
              {it.meta && <span className="eff-navlist__meta">{it.meta}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
