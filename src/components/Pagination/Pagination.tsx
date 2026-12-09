import { useState } from 'react';
import './Pagination.css';

/** Mirrors Figma Shared "Pagination" V1 (Page Selected First/2/Middle/Last…, Go To Page boolean). */
export interface PaginationProps { page: number; total: number; onChange: (page: number) => void; showGoToPage?: boolean }

function range(page: number, total: number): (number | 'gap')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, total - 1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total));
  const pages = [...set].sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  pages.forEach((p, i) => { if (i && p - pages[i - 1] > 1) out.push('gap'); out.push(p); });
  return out;
}

export function Pagination({ page, total, onChange, showGoToPage = true }: PaginationProps) {
  const [draft, setDraft] = useState('');
  const go = (p: number) => onChange(Math.max(1, Math.min(total, p)));
  return (
    <nav className="eff-pagination" aria-label="Pagination">
      <button aria-label="First page" disabled={page === 1} onClick={() => go(1)}>|‹</button>
      <button aria-label="Previous page" disabled={page === 1} onClick={() => go(page - 1)}>‹</button>
      <ol>
        {range(page, total).map((p, i) => (
          <li key={i}>{p === 'gap' ? <span className="eff-pagination__gap">…</span> : (
            <button aria-current={p === page ? 'page' : undefined} onClick={() => go(p)}>{p}</button>
          )}</li>
        ))}
      </ol>
      <button aria-label="Next page" disabled={page === total} onClick={() => go(page + 1)}>›</button>
      <button aria-label="Last page" disabled={page === total} onClick={() => go(total)}>›|</button>
      {showGoToPage && (
        <form className="eff-pagination__goto" onSubmit={(e) => { e.preventDefault(); const n = Number(draft); if (n) go(n); setDraft(''); }}>
          <label htmlFor="eff-goto">Go to page</label>
          <input id="eff-goto" inputMode="numeric" placeholder={String(page)} value={draft} onChange={(e) => setDraft(e.target.value)} />
        </form>
      )}
    </nav>
  );
}
