import { Icon } from '../../utils/icons';
import './Thumbnail.css';

/** Mirrors Figma "Thumbnail" (Type: Image, No image, Unavailable, Loading × Size: Small 44, Medium 120, Large 200). */
export interface ThumbnailProps { src?: string; alt?: string; type?: 'image' | 'no-image' | 'unavailable' | 'loading'; size?: 'small' | 'medium' | 'large' }

export function Thumbnail({ src, alt = '', type = src ? 'image' : 'no-image', size = 'medium' }: ThumbnailProps) {
  const cls = `eff-thumb eff-thumb--${size} eff-thumb--${type}`;
  if (type === 'image' && src) return <img className={cls} src={src} alt={alt} />;
  if (type === 'loading') return <span className={cls} role="img" aria-label="Loading image" />;
  const caption = type === 'unavailable' ? 'Unavailable from manufacturer' : 'No image available';
  return (
    <span className={cls} role="img" aria-label={caption}>
      <Icon name={type === 'unavailable' ? 'error' : 'image'} size={size === 'small' ? 20 : 24} className="eff-thumb__icon" />
      {size !== 'small' && <span className="eff-thumb__caption" aria-hidden="true">{caption}</span>}
    </span>
  );
}
