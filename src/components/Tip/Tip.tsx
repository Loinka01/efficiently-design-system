import { Icon } from '../../utils/icons';
import './Tip.css';

/** Mirrors Figma Shared "Tips" (Label, Value, Reset; Size: Medium, Large; Disabled): a compact applied-filter chip, e.g. "Room: Kitchen ×". */
export interface TipProps { label?: string; value: string; size?: 'medium' | 'large'; disabled?: boolean; onReset?: () => void }

export function Tip({ label, value, size = 'medium', disabled, onReset }: TipProps) {
  return (
    <span className={`eff-tip eff-tip--${size} ${disabled ? 'eff-tip--disabled' : ''}`} aria-disabled={disabled || undefined} role={disabled ? 'group' : undefined} aria-label={disabled ? `${label ? `${label}: ` : ''}${value}, unavailable` : undefined}>
      {label && <span className="eff-tip__label">{label}:</span>}
      <span className="eff-tip__value">{value}</span>
      {onReset && (
        <button type="button" className="eff-tip__reset" aria-label={`Remove ${label ? `${label}: ` : ''}${value}`} disabled={disabled} onClick={onReset}>
          <Icon name="close" size={12} />
        </button>
      )}
    </span>
  );
}
