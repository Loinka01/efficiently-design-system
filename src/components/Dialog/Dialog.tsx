import { useEffect, useId, useRef, type ReactNode } from 'react';
import './Dialog.css';

/** Mirrors Figma "Dialog" (Size: Small 400, Medium 560, Large 720; Subtitle, Close, Footer). Built on native <dialog>: focus trap, Escape to close and inert background come from the browser. */
export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'small' | 'medium' | 'large';
  /** Figma: Close. */
  showClose?: boolean;
  /** Figma: Footer slot, usually a secondary and a primary Button. */
  footer?: ReactNode;
  children: ReactNode;
}

export function Dialog({ open, onClose, title, subtitle, size = 'medium', showClose = true, footer, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const subId = useId();
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={`eff-dialog eff-dialog--${size}`} aria-labelledby={titleId} aria-describedby={subtitle ? subId : undefined}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="eff-dialog__panel">
        <header className="eff-dialog__header">
          <div className="eff-dialog__titles">
            <h2 id={titleId} className="eff-dialog__title">{title}</h2>
            {subtitle && <p id={subId} className="eff-dialog__subtitle">{subtitle}</p>}
          </div>
          {showClose && (
            <button type="button" className="eff-dialog__close" aria-label="Close dialog" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          )}
        </header>
        <div className="eff-dialog__body">{children}</div>
        {footer && <footer className="eff-dialog__footer">{footer}</footer>}
      </div>
    </dialog>
  );
}
