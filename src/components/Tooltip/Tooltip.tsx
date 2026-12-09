import { cloneElement, useId, useState, type ReactElement } from 'react';
import './Tooltip.css';

/** Mirrors Figma "Tooltip" (Arrow: None, Top, Bottom, Left, Right). Shows on hover and keyboard focus, hides on Escape (WCAG 1.4.13). */
export interface TooltipProps {
  content: string;
  /** Where the tooltip sits relative to the trigger. The arrow points back at the trigger. */
  placement?: 'top' | 'bottom' | 'left' | 'right';
  arrow?: boolean;
  /** One focusable element (button, link). */
  children: ReactElement<Record<string, unknown>>;
  /** Show permanently, for docs. */
  open?: boolean;
}

export function Tooltip({ content, placement = 'top', arrow = true, children, open }: TooltipProps) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const visible = open ?? shown;
  return (
    <span className="eff-tooltip-anchor" onMouseEnter={() => setShown(true)} onMouseLeave={() => setShown(false)}
      onFocus={() => setShown(true)} onBlur={() => setShown(false)} onKeyDown={(e) => { if (e.key === 'Escape') setShown(false); }}>
      {cloneElement(children, { 'aria-describedby': id })}
      <span id={id} role="tooltip" className={`eff-tooltip eff-tooltip--${placement} ${arrow ? 'eff-tooltip--arrow' : ''}`} hidden={!visible}>{content}</span>
    </span>
  );
}
