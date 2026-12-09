import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from '../../utils/icons';
import './FlyIn.css';

/** Mirrors Figma Shared "Right Fly-in" (Title, Close, Footer; Color: Blue (chrome) or Black header). A right-side panel on native <dialog>: focus trap and Escape come from the browser. */
export interface FlyInProps { open: boolean; onClose: () => void; title: string; footer?: ReactNode; width?: number; children: ReactNode }

export function FlyIn({ open, onClose, title, footer, width = 480, children }: FlyInProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog ref={ref} className="eff-flyin" style={{ width }} aria-labelledby={titleId}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="eff-flyin__panel">
        <header className="eff-flyin__header">
          <h2 id={titleId} className="eff-flyin__title">{title}</h2>
          <button type="button" className="eff-flyin__close" aria-label="Close panel" onClick={onClose}><Icon name="close" size={20} /></button>
        </header>
        <div className="eff-flyin__body">{children}</div>
        {footer && <footer className="eff-flyin__footer">{footer}</footer>}
      </div>
    </dialog>
  );
}
