import './ToggleButton.css';

/** Mirrors Figma Shared "Buttons - Toggle" (Hover × Checked × Focused): a bordered button with a small slide toggle and a label, used in toolbars. role="switch". */
export interface ToggleButtonProps { label: string; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }

export function ToggleButton({ label, checked, onChange, disabled }: ToggleButtonProps) {
  return (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled} className="eff-toggle-button" onClick={() => onChange(!checked)}>
      <span className="eff-toggle-button__track" aria-hidden="true"><span className="eff-toggle-button__thumb" /></span>
      <span>{label}</span>
    </button>
  );
}
