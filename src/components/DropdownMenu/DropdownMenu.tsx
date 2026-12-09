import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import './DropdownMenu.css';

/** Mirrors Figma "Dropdown menu" + "Menu item" (State: Default, Hover, Selected, Disabled, Danger; Icon). WAI-ARIA menu button: Enter/Space/↓ opens, ↑↓ Home End move, Esc closes and returns focus. */
export interface MenuItem { id: string; label: string; icon?: IconName; selected?: boolean; disabled?: boolean; danger?: boolean }
export interface DropdownMenuProps {
  /** Content of the trigger button. */
  trigger: ReactNode;
  /** Accessible name when the trigger is icon-only. */
  triggerLabel?: string;
  items: MenuItem[];
  onSelect?: (id: string) => void;
  align?: 'start' | 'end';
  /** Show open, for docs. */
  defaultOpen?: boolean;
}

export function DropdownMenu({ trigger, triggerLabel, items, onSelect, align = 'start', defaultOpen = false }: DropdownMenuProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(-1);
  const btn = useRef<HTMLButtonElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);

  useEffect(() => { if (open && active >= 0) refs.current[active]?.focus(); }, [open, active]);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close); return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const openAt = (pos: 'first' | 'last') => { setOpen(true); setActive(pos === 'first' ? enabled[0]! : enabled[enabled.length - 1]!); };
  const close = (focusTrigger = true) => { setOpen(false); setActive(-1); if (focusTrigger) btn.current?.focus(); };
  const move = (d: number) => { const k = enabled.indexOf(active); setActive(enabled[(k + d + enabled.length) % enabled.length]!); };
  const onMenuKey = (e: KeyboardEvent) => {
    const map: Record<string, () => void> = { ArrowDown: () => move(1), ArrowUp: () => move(-1), Home: () => setActive(enabled[0]!), End: () => setActive(enabled[enabled.length - 1]!), Escape: () => close(), Tab: () => close(false) };
    if (map[e.key]) { if (e.key !== 'Tab') e.preventDefault(); map[e.key]!(); }
  };

  return (
    <div ref={root} className="eff-menu-anchor">
      <button ref={btn} type="button" className="eff-menu-trigger" aria-haspopup="menu" aria-expanded={open} aria-controls={menuId} aria-label={triggerLabel}
        onClick={() => (open ? close() : openAt('first'))}
        onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); openAt('first'); } if (e.key === 'ArrowUp') { e.preventDefault(); openAt('last'); } }}>
        {trigger}
      </button>
      <div id={menuId} role="menu" aria-label={triggerLabel} className={`eff-menu eff-menu--${align}`} hidden={!open} onKeyDown={onMenuKey}>
        {items.map((it, i) => (
          <button key={it.id} ref={(el) => { refs.current[i] = el; }} type="button" role={it.selected !== undefined ? 'menuitemradio' : 'menuitem'}
            aria-checked={it.selected !== undefined ? it.selected : undefined} aria-disabled={it.disabled || undefined} tabIndex={i === active ? 0 : -1}
            className={['eff-menu__item', it.selected && 'eff-menu__item--selected', it.danger && 'eff-menu__item--danger'].filter(Boolean).join(' ')}
            onClick={() => { if (it.disabled) return; onSelect?.(it.id); close(); }} onMouseEnter={() => !it.disabled && setActive(i)}>
            {it.icon && <Icon name={it.icon} className="eff-menu__icon" />}
            <span className="eff-menu__label">{it.label}</span>
            {it.selected && <Icon name="check" className="eff-menu__check" />}
          </button>
        ))}
      </div>
    </div>
  );
}
