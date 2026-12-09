import { Skeleton } from '../Skeleton/Skeleton';
import './Card.css';

/** Mirrors Figma "Item card" (State: Default, Hover, Selected, Loading; Price). The whole card is one toggle button for selection. */
export interface ItemCardProps {
  title: string;
  meta?: string;
  /** Figma: Price. */
  price?: string;
  imageSrc?: string;
  selected?: boolean;
  loading?: boolean;
  onSelect?: () => void;
}

export function ItemCard({ title, meta, price, imageSrc, selected = false, loading, onSelect }: ItemCardProps) {
  if (loading) return (
    <div className="eff-card" aria-busy="true" role="status" aria-label="Loading item">
      <Skeleton shape="image" width="100%" /><Skeleton width={120} /><Skeleton width={80} />
    </div>
  );
  return (
    <button type="button" className={`eff-card eff-card--interactive ${selected ? 'eff-card--selected' : ''}`} aria-pressed={selected} onClick={onSelect}>
      <span className="eff-card__thumb">{imageSrc ? <img src={imageSrc} alt="" /> : null}</span>
      <span className="eff-card__title">{title}</span>
      {meta && <span className="eff-card__meta">{meta}</span>}
      {price && <span className="eff-card__price">{price}</span>}
    </button>
  );
}
