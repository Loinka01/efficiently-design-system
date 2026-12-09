import { useEffect } from 'react';
import { Icon, type IconName } from '../../utils/icons';
import './Snackbar.css';

/** Mirrors Figma "Snackbar" (Type: Info, Success, Warning, Error; Action, Close). Announced through a live region. */
export interface SnackbarProps {
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  /** Figma: Action + Action text. */
  actionLabel?: string;
  onAction?: () => void;
  /** Figma: Close. */
  onClose?: () => void;
  /** Auto-dismiss after ms (calls onClose). Leave empty for persistent. Keep it ≥ 5000 so people can read and act (WCAG 2.2.1). */
  duration?: number;
}

const icons: Record<NonNullable<SnackbarProps['type']>, IconName> = { info: 'info', success: 'checkCircle', warning: 'warning', error: 'error' };

export function Snackbar({ message, type = 'info', actionLabel, onAction, onClose, duration }: SnackbarProps) {
  useEffect(() => { if (!duration || !onClose) return; const t = setTimeout(onClose, duration); return () => clearTimeout(t); }, [duration, onClose]);
  return (
    <div className={`eff-snackbar eff-snackbar--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon name={icons[type]} className="eff-snackbar__icon" />
      <span className="eff-snackbar__message">{message}</span>
      {actionLabel && <button type="button" className="eff-snackbar__action" onClick={onAction}>{actionLabel}</button>}
      {onClose && <button type="button" className="eff-snackbar__close" aria-label="Dismiss" onClick={onClose}><Icon name="close" /></button>}
    </div>
  );
}
