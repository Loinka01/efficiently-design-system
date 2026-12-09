import { DropdownMenu } from '../DropdownMenu/DropdownMenu';
import './ScaleControl.css';

/** Mirrors Figma Shared "Scale Control" (Has Scale × Hover × Focused) + "Scale Options" (1/2 … 1/128). No scale: orange "Set Plan Scale" call to action. With scale: a chip that opens the options menu. */
export const scales = ['1/2', '1/4', '1/8', '1/16', '1/32', '1/64', '1/128'] as const;
export type Scale = (typeof scales)[number];
export interface ScaleControlProps { value: Scale | null; onChange: (scale: Scale) => void; options?: readonly Scale[] }
const text = (s: string) => `${s}″ = 1′`;

export function ScaleControl({ value, onChange, options = scales }: ScaleControlProps) {
  const items = options.map((s) => ({ id: s, label: text(s), selected: s === value }));
  return (
    <div className={`eff-scale ${value ? 'eff-scale--set' : 'eff-scale--empty'}`}>
      <DropdownMenu triggerLabel={value ? `Plan scale: ${text(value)}` : 'Set plan scale'} items={items} onSelect={(id) => onChange(id as Scale)}
        trigger={value ? <><span className="eff-scale__dot" aria-hidden="true" /><span className="eff-scale__label">Scale:</span> {text(value)}</> : 'Set Plan Scale'} />
    </div>
  );
}
