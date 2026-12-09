import { createContext, useContext, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import '../Checkbox/Checkbox.css';
import './Radio.css';

/** Mirrors Figma Shared "Radio Button" (Checked × Disabled), restyled on the DS Checkbox anatomy. */
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> { label: ReactNode; value: string }

interface GroupCtx { name: string; value?: string; onChange?: (v: string) => void; disabled?: boolean }
const Ctx = createContext<GroupCtx | null>(null);

export function Radio({ label, value, className = '', disabled, ...rest }: RadioProps) {
  const g = useContext(Ctx);
  const isDisabled = disabled ?? g?.disabled;
  const groupProps = g ? { name: g.name, checked: g.value === value, onChange: () => g.onChange?.(value) } : {};
  return (
    <label className={`eff-check eff-check--radio ${isDisabled ? 'eff-check--disabled' : ''} ${className}`.trim()}>
      <input type="radio" className="eff-check__input" value={value} disabled={isDisabled} {...groupProps} {...rest} />
      <span className="eff-check__box" aria-hidden="true"><span className="eff-check__dot" /></span>
      <span className="eff-check__label">{label}</span>
    </label>
  );
}

export interface RadioGroupProps { label: string; value?: string; onChange?: (value: string) => void; name?: string; disabled?: boolean; direction?: 'vertical' | 'horizontal'; children: ReactNode }

/** Wraps radios in a fieldset with a legend so the group has an accessible name. Arrow keys move between options (native behavior). */
export function RadioGroup({ label, value, onChange, name, disabled, direction = 'vertical', children }: RadioGroupProps) {
  const auto = useId();
  return (
    <fieldset className={`eff-radio-group eff-radio-group--${direction}`} disabled={disabled}>
      <legend className="eff-radio-group__legend">{label}</legend>
      <Ctx.Provider value={{ name: name ?? auto, value, onChange, disabled }}>
        <div className="eff-radio-group__items">{children}</div>
      </Ctx.Provider>
    </fieldset>
  );
}
