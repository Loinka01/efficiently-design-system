import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import './Tabs.css';

export interface TabItem { id: string; label: string; content: ReactNode; disabled?: boolean }

/** Mirrors Figma "Tab" (Style: Underline, Segmented × Selected × State: Default, Hover, Disabled). WAI-ARIA tabs pattern: arrows, Home and End move focus and select. */
export interface TabsProps {
  items: TabItem[];
  variant?: 'underline' | 'segmented';
  defaultSelected?: string;
  selected?: string;
  onChange?: (id: string) => void;
  /** Accessible name of the tab list. */
  label: string;
}

export function Tabs({ items, variant = 'underline', defaultSelected, selected, onChange, label }: TabsProps) {
  const base = useId();
  const [inner, setInner] = useState(defaultSelected ?? items.find((i) => !i.disabled)?.id);
  const current = selected ?? inner;
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const select = (id: string) => { setInner(id); onChange?.(id); refs.current[id]?.focus(); };
  const enabled = items.filter((i) => !i.disabled);
  const onKey = (e: KeyboardEvent) => {
    const idx = enabled.findIndex((i) => i.id === current);
    const next = { ArrowRight: idx + 1, ArrowLeft: idx - 1, Home: 0, End: enabled.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(enabled[(next + enabled.length) % enabled.length]!.id);
  };
  return (
    <div className={`eff-tabs eff-tabs--${variant}`}>
      <div role="tablist" aria-label={label} className="eff-tabs__list" onKeyDown={onKey}>
        {items.map((t) => (
          <button key={t.id} ref={(el) => { refs.current[t.id] = el; }} role="tab" type="button" id={`${base}-tab-${t.id}`} aria-controls={`${base}-panel-${t.id}`}
            aria-selected={t.id === current} tabIndex={t.id === current ? 0 : -1} disabled={t.disabled} className="eff-tabs__tab" onClick={() => select(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t) => (
        <div key={t.id} role="tabpanel" id={`${base}-panel-${t.id}`} aria-labelledby={`${base}-tab-${t.id}`} hidden={t.id !== current} tabIndex={0} className="eff-tabs__panel">{t.content}</div>
      ))}
    </div>
  );
}
