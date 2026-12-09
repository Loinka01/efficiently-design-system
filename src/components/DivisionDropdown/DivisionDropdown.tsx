import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { usePopover } from '../../utils/usePopover';
import { Icon } from '../../utils/icons';
import './DivisionDropdown.css';

/** Mirrors Figma "Division Dropdown": per-division lists of item type codes ("AC - Accessory"), optionally split into groups (e.g. Door Hardware / Door). WAI-ARIA select-only combobox: ↑↓ Home End move, Enter picks, Esc closes, typing jumps to a code. */
export interface DivisionType { code: string; name: string }
export interface DivisionGroup { label?: string; items: DivisionType[] }
export interface DivisionDropdownProps { label: string; groups: DivisionGroup[]; value?: string; onChange: (code: string) => void; placeholder?: string }

export function DivisionDropdown({ label, groups, value, onChange, placeholder = 'Choose type' }: DivisionDropdownProps) {
  const { open, setOpen, root, trigger } = usePopover();
  const flat = groups.flatMap((g) => g.items);
  const [active, setActive] = useState(0);
  const listId = useId(); const labelId = useId();
  const optId = (i: number) => `${listId}-o${i}`;
  const list = useRef<HTMLDivElement>(null);
  const current = flat.find((t) => t.code === value);
  const show = () => { setActive(Math.max(0, flat.findIndex((t) => t.code === value))); setOpen(true); };
  const pick = (i: number) => { onChange(flat[i]!.code); setOpen(false); trigger.current?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    if (!open) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); } return; }
    const map: Record<string, number> = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: flat.length - 1 };
    if (e.key in map) { e.preventDefault(); const n = Math.max(0, Math.min(flat.length - 1, map[e.key]!)); setActive(n); list.current?.querySelector(`#${CSS.escape(optId(n))}`)?.scrollIntoView({ block: 'nearest' }); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(active); return; }
    if (e.key === 'Tab') { setOpen(false); return; }
    if (/^[a-z]$/i.test(e.key)) { const n = flat.findIndex((t) => t.code.toLowerCase().startsWith(e.key.toLowerCase())); if (n >= 0) setActive(n); }
  };
  let idx = -1;
  return (
    <div ref={root} className="eff-division">
      <span id={labelId} className="eff-division__label">{label}</span>
      <button ref={trigger} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-labelledby={labelId}
        aria-activedescendant={open ? optId(active) : undefined} className="eff-division__trigger" onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}>
        <span className={current ? '' : 'eff-division__placeholder'}>{current ? `${current.code} - ${current.name}` : placeholder}</span>
        <Icon name="arrowDown" size={20} />
      </button>
      <div ref={list} id={listId} role="listbox" aria-labelledby={labelId} className="eff-division__list" hidden={!open}>
        {groups.map((g, gi) => (
          <div key={gi} role="group" aria-label={g.label}>
            {g.label && <div className="eff-division__group" aria-hidden="true">{g.label}</div>}
            {g.items.map((t) => {
              idx++; const i = idx;
              return (
                <div key={t.code + i} id={optId(i)} role="option" aria-selected={t.code === value}
                  className={`eff-division__option ${i === active ? 'eff-division__option--active' : ''}`} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(i)} onMouseEnter={() => setActive(i)}>
                  <span className="eff-division__code">{t.code}</span> - {t.name}
                  {t.code === value && <Icon name="check" size={16} className="eff-division__check" />}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
