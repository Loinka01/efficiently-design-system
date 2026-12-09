import type { ReactNode } from 'react';
import './Avatar.css';

/** Mirrors Figma "Avatar" (Type: Initials, Image, Count, External × Size: Small 24, Medium 32, Large 40). */
export interface AvatarProps {
  /** Full name, used for initials and the accessible name. */
  name?: string;
  src?: string;
  type?: 'initials' | 'image' | 'count' | 'external';
  size?: 'small' | 'medium' | 'large';
  /** For type="count": number of hidden people. */
  count?: number;
}

const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join('');

export function Avatar({ name, src, type = src ? 'image' : 'initials', size = 'medium', count }: AvatarProps) {
  const cls = `eff-avatar eff-avatar--${size} eff-avatar--${type}`;
  if (type === 'image' && src) return <img className={cls} src={src} alt={name ?? ''} />;
  if (type === 'count') return <span className={cls} role="img" aria-label={`${count} more`}>+{count}</span>;
  return <span className={cls} role="img" aria-label={type === 'external' ? `${name} (external)` : name}>{initials(name)}</span>;
}

/** A row of overlapping avatars with a "+N" counter (Figma: Avatar stacks in Collaboration patterns). */
export function AvatarGroup({ children, max = 4, size = 'medium', label = 'Collaborators' }: { children: ReactNode[]; max?: number; size?: AvatarProps['size']; label?: string }) {
  const shown = children.slice(0, max);
  const rest = children.length - shown.length;
  return (
    <div className={`eff-avatar-group eff-avatar-group--${size}`} role="group" aria-label={label}>
      {shown}
      {rest > 0 && <Avatar type="count" size={size} count={rest} />}
    </div>
  );
}
