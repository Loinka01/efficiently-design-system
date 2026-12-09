import './Skeleton.css';

/** Mirrors Figma "Skeleton" (Shape: Text, Title, Circle, Image, Row). Decorative: wrap a loading region in aria-busy and announce it once. */
export interface SkeletonProps { shape?: 'text' | 'title' | 'circle' | 'image' | 'row'; width?: number | string; height?: number | string }

export function Skeleton({ shape = 'text', width, height }: SkeletonProps) {
  if (shape === 'row') return (
    <span className="eff-skeleton-row" aria-hidden="true" style={{ width }}>
      <span className="eff-skeleton eff-skeleton--circle" />
      <span className="eff-skeleton-row__lines"><span className="eff-skeleton eff-skeleton--text" style={{ width: 180 }} /><span className="eff-skeleton eff-skeleton--text" style={{ width: 120 }} /></span>
    </span>
  );
  return <span className={`eff-skeleton eff-skeleton--${shape}`} style={{ width, height }} aria-hidden="true" />;
}
