import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import './Cropper.css';

/** Mirrors Figma Shared "Cropper Frame": an image with a movable, resizable crop frame, corner handles and a rule-of-thirds grid. Pointer drag moves/resizes; with focus, arrows move (Shift = 10px) and Alt+arrows resize. */
export interface CropRect { x: number; y: number; w: number; h: number }
export interface CropperProps { src: string; alt: string; width?: number; height?: number; value?: CropRect; onChange?: (r: CropRect) => void; minSize?: number }

export function Cropper({ src, alt, width = 480, height = 320, value, onChange, minSize = 40 }: CropperProps) {
  const [inner, setInner] = useState<CropRect>(value ?? { x: width * 0.15, y: height * 0.15, w: width * 0.7, h: height * 0.7 });
  const r = value ?? inner;
  const drag = useRef<{ mode: string; sx: number; sy: number; start: CropRect } | null>(null);
  const clamp = (n: CropRect): CropRect => {
    const w = Math.max(minSize, Math.min(n.w, width)); const h = Math.max(minSize, Math.min(n.h, height));
    return { w, h, x: Math.max(0, Math.min(n.x, width - w)), y: Math.max(0, Math.min(n.y, height - h)) };
  };
  const set = (n: CropRect) => { const c = clamp(n); setInner(c); onChange?.(c); };
  const down = (mode: string) => (e: PointerEvent) => { e.stopPropagation(); (e.target as Element).setPointerCapture(e.pointerId); drag.current = { mode, sx: e.clientX, sy: e.clientY, start: r }; };
  const move = (e: PointerEvent) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy, s = d.start;
    if (d.mode === 'move') return set({ ...s, x: s.x + dx, y: s.y + dy });
    const n = { ...s };
    if (d.mode.includes('w')) { n.x = s.x + dx; n.w = s.w - dx; }
    if (d.mode.includes('e')) n.w = s.w + dx;
    if (d.mode.includes('n')) { n.y = s.y + dy; n.h = s.h - dy; }
    if (d.mode.includes('s')) n.h = s.h + dy;
    set(n);
  };
  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 1;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return; e.preventDefault();
    set(e.altKey ? { ...r, w: r.w + d[0]!, h: r.h + d[1]! } : { ...r, x: r.x + d[0]!, y: r.y + d[1]! });
  };
  return (
    <div className="eff-cropper" style={{ width, height }} onPointerMove={move} onPointerUp={() => (drag.current = null)}>
      <img src={src} alt={alt} className="eff-cropper__img" draggable={false} />
      <div className="eff-cropper__frame" style={{ left: r.x, top: r.y, width: r.w, height: r.h }} onPointerDown={down('move')}
        role="slider" tabIndex={0} aria-label="Crop area" aria-valuetext={`${Math.round(r.w)} by ${Math.round(r.h)} pixels at ${Math.round(r.x)}, ${Math.round(r.y)}`}
        aria-valuenow={Math.round(r.x)} aria-valuemin={0} aria-valuemax={Math.round(width - r.w)} onKeyDown={onKey}>
        <span className="eff-cropper__grid" aria-hidden="true" />
        {['nw', 'ne', 'sw', 'se'].map((h) => <span key={h} className={`eff-cropper__handle eff-cropper__handle--${h}`} onPointerDown={down(h)} aria-hidden="true" />)}
      </div>
    </div>
  );
}
