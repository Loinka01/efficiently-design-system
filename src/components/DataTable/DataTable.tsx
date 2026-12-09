import { useMemo, useState, type ReactNode } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';
import { Icon } from '../../utils/icons';
import './DataTable.css';

/** Mirrors Figma "Table cell" (Type: Header, Body × State: Default, Hover, Selected). Native <table> with sortable headers (aria-sort) and optional row selection. */
export interface Column<T> { key: keyof T & string; header: string; sortable?: boolean; align?: 'start' | 'end'; render?: (row: T) => ReactNode; width?: number | string }
export interface DataTableProps<T extends { id: string }> {
  caption: string;
  columns: Column<T>[];
  rows: T[];
  selectable?: boolean;
  selected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Show the caption visually (otherwise it is for screen readers only). */
  showCaption?: boolean;
}

export function DataTable<T extends { id: string }>({ caption, columns, rows, selectable, selected: selProp, onSelectionChange, showCaption }: DataTableProps<T>) {
  const [sort, setSort] = useState<{ key: string; dir: 'ascending' | 'descending' } | null>(null);
  const [inner, setInner] = useState<string[]>([]);
  const selected = selProp ?? inner;
  const setSel = (ids: string[]) => { setInner(ids); onSelectionChange?.(ids); };
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const m = sort.dir === 'ascending' ? 1 : -1;
    return [...rows].sort((a, b) => String(a[sort.key as keyof T]).localeCompare(String(b[sort.key as keyof T]), undefined, { numeric: true }) * m);
  }, [rows, sort]);
  const all = rows.length > 0 && selected.length === rows.length;
  return (
    <div className="eff-table-wrap">
      <table className="eff-table">
        <caption className={showCaption ? 'eff-table__caption' : 'eff-visually-hidden'}>{caption}</caption>
        <thead>
          <tr>
            {selectable && <th scope="col" className="eff-table__check"><Checkbox aria-label="Select all rows" checked={all} indeterminate={!all && selected.length > 0} onChange={() => setSel(all ? [] : rows.map((r) => r.id))} /></th>}
            {columns.map((c) => {
              const s = sort?.key === c.key ? sort.dir : undefined;
              return (
                <th key={c.key} scope="col" aria-sort={c.sortable ? s ?? 'none' : undefined} style={{ width: c.width, textAlign: c.align === 'end' ? 'right' : 'left' }}>
                  {c.sortable ? (
                    <button type="button" className="eff-table__sort" onClick={() => setSort({ key: c.key, dir: s === 'ascending' ? 'descending' : 'ascending' })}>
                      {c.header}<Icon name={s === 'descending' ? 'arrowDown' : 'arrowUp'} size={16} className={s ? 'eff-table__sort-icon eff-table__sort-icon--on' : 'eff-table__sort-icon'} />
                    </button>
                  ) : c.header}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => {
            const isSel = selected.includes(r.id);
            return (
              <tr key={r.id} className={isSel ? 'eff-table__row--selected' : undefined} aria-selected={selectable ? isSel : undefined}>
                {selectable && <td className="eff-table__check"><Checkbox aria-label={`Select ${String(r[columns[0]!.key])}`} checked={isSel} onChange={() => setSel(isSel ? selected.filter((x) => x !== r.id) : [...selected, r.id])} /></td>}
                {columns.map((c) => <td key={c.key} style={{ textAlign: c.align === 'end' ? 'right' : 'left' }}>{c.render ? c.render(r) : String(r[c.key])}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
