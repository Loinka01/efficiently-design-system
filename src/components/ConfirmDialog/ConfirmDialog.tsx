import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Icon } from '../../utils/icons';
import './ConfirmDialog.css';

/** Mirrors Figma Shared "Dialog - Confirmation" (Header, Icon, Text, 2nd/3rd button, Link, Checkbox Action). role="alertdialog"; focus starts on Cancel so a destructive action is never the default. */
export interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Figma: 3rd button, e.g. "Save as copy". */
  extraAction?: { label: string; onClick: () => void };
  tone?: 'danger' | 'default';
  /** Figma: Checkbox Action, e.g. "Don't ask again". */
  checkboxLabel?: string;
  onConfirm: (checked: boolean) => void;
  onCancel: () => void;
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', cancelLabel = 'Cancel', extraAction, tone = 'danger', checkboxLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const [checked, setChecked] = useState(false);
  const titleId = useId(); const msgId = useId();
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { d.showModal(); cancel.current?.focus(); }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} role="alertdialog" className="eff-confirm" aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : 'Confirm'} aria-describedby={msgId}
      onCancel={(e) => { e.preventDefault(); onCancel(); }}>
      {title && <h2 id={titleId} className="eff-confirm__title">{title}</h2>}
      <div className="eff-confirm__content">
        <Icon name={tone === 'danger' ? 'warning' : 'info'} size={24} className={`eff-confirm__icon eff-confirm__icon--${tone}`} />
        <div id={msgId} className="eff-confirm__message">{message}</div>
      </div>
      {checkboxLabel && <Checkbox label={checkboxLabel} checked={checked} onChange={(e) => setChecked(e.target.checked)} />}
      <div className="eff-confirm__footer">
        <button ref={cancel} type="button" className="eff-button eff-button--secondary eff-button--large" onClick={onCancel}>{cancelLabel}</button>
        {extraAction && <Button type="secondary" size="large" onClick={extraAction.onClick}>{extraAction.label}</Button>}
        <Button size="large" className={tone === 'danger' ? 'eff-confirm__danger' : ''} onClick={() => onConfirm(checked)}>{confirmLabel}</Button>
      </div>
    </dialog>
  );
}
