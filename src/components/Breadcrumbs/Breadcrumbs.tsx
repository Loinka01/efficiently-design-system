import { Icon } from '../../utils/icons';
import './Breadcrumbs.css';

/** Mirrors Figma "Breadcrumb item" (Type: Link, Current × State: Default, Hover). The last item is the current page. */
export interface Crumb { label: string; href?: string }
export function Breadcrumbs({ items, label = 'Breadcrumb' }: { items: Crumb[]; label?: string }) {
  return (
    <nav aria-label={label} className="eff-breadcrumbs">
      <ol>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`}>
              {last ? <span aria-current="page" className="eff-breadcrumbs__current">{c.label}</span> : <a href={c.href ?? '#'} className="eff-breadcrumbs__link">{c.label}</a>}
              {!last && <Icon name="chevronRight" size={16} className="eff-breadcrumbs__sep" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
