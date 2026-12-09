import { useId, useRef, type KeyboardEvent } from 'react';
import { usePopover } from '../../utils/usePopover';
import { Icon } from '../../utils/icons';
import './ColorPicker.css';

/** Mirrors Figma "DS Shared Colorpicker" (Trigger: Hovered, Pressed, Focused, Disabled; Color: Solid, No Color, Multiple; Color Styles palette; Add color). The palette is a radio group: arrows move, Enter/Space picks. */
export interface ColorOption { value: string; name: string }
export const planPalette: ColorOption[] = [
  { value: '#d7aa66', name: 'Sand' }, { value: '#b2764d', name: 'Copper' }, { value: '#9c8150', name: 'Olive' }, { value: '#874d46', name: 'Brick' },
  { value: '#95a8ac', name: 'Mist' }, { value: '#265d70', name: 'Teal' }, { value: '#5e5e5e', name: 'Graphite' }, { value: '#2b3646', name: 'Navy' },
];
export interface ColorPickerProps {
  label: string;
  /** Hex, null for "No color", or "multiple" for a mixed selection. */
  value: string | null | 'multiple';
  onChange: (value: string | null) => void;
  colors?: ColorOption[];
  allowNone?: boolean;
  disabled?: boolean;
}

function Swatch({ value }: { value: string | null | 'multiple' }) {
  if (value === 'multiple') return <span className="eff-swatch eff-swatch--multiple" />;
  if (!value) return <span className="eff-swatch eff-swatch--none" />;
  return <span className="eff-swatch" style={{ background: value }} />;
}

export function ColorPicker({ label, value, onChange, colors = planPalette, allowNone = true, disabled }: ColorPickerProps) {
  const { open, setOpen, root, trigger } = usePopover();
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const options: (ColorOption | { value: null; name: string })[] = [...(allowNone ? [{ value: null, name: 'No color' }] : []), ...colors];
  const name = value === 'multiple' ? 'Multiple colors' : value ? colors.find((c) => c.value === value)?.name ?? value : 'No color';
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = { ArrowRight: 1, ArrowDown: 4, ArrowLeft: -1, ArrowUp: -4 }[e.key];
    if (d === undefined) return;
    e.preventDefault(); refs.current[(i + d + options.length) % options.length]?.focus();
  };
  const active = Math.max(0, options.findIndex((o) => o.value === value));
  return (
    <div ref={root} className="eff-colorpicker">
      <button ref={trigger} type="button" className="eff-colorpicker__trigger" aria-haspopup="dialog" aria-expanded={open} aria-controls={id} disabled={disabled}
        aria-label={`${label}: ${name}`} onClick={() => { setOpen(!open); setTimeout(() => refs.current[active]?.focus()); }}>
        <Swatch value={value} /><Icon name="arrowDown" size={16} />
      </button>
      {open && (
        <div id={id} role="dialog" aria-label={label} className="eff-colorpicker__popover">
          <div role="radiogroup" aria-label={label} className="eff-colorpicker__grid">
            {options.map((o, i) => (
              <button key={o.name} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={o.value === value} aria-label={o.name} title={o.name}
                tabIndex={i === active ? 0 : -1} className="eff-colorpicker__option" onKeyDown={(e) => onKey(e, i)}
                onClick={() => { onChange(o.value); setOpen(false); trigger.current?.focus(); }}>
                <Swatch value={o.value} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
