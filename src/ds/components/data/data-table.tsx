'use client'
import { ArrowDown, ArrowUp, Ellipsis } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { useText } from '../../lib/text'
import { Button } from '../actions/button'
import { Checkbox } from '../forms/choices'
import { Placeholder } from '../feedback/placeholder'
import { Pagination } from '../navigation/trail'
import { IconButton } from '../actions/icon-button'
import { Menu, type MenuEntry } from '../actions/menu'

export type Column<T> = {
  key: string
  label: string
  /** What the cell shows. */
  cell: (row: T) => ReactNode
  /** Value used to sort. Setting it makes the column sortable. */
  sort?: (row: T) => number | string
  /** Numbers are right aligned so digits line up. */
  numeric?: boolean
  /** Color of the text. Always pair it with a sign or a word. */
  tone?: (row: T) => 'accent' | 'alert' | 'muted' | undefined
  /** On a small screen, columns without `main` move to a second line under the row title. */
  main?: boolean
}

export type DataTableProps<T> = {
  /** Read by screen readers. Say what the table lists. */
  label: string
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  loading?: boolean
  error?: string
  onRetry?: () => void
  /** Shown when there are no rows. Say what will appear here and how. */
  empty?: { title: string; text?: string; action?: ReactNode }
  onRowClick?: (row: T) => void
  /** Key of the row that is open. */
  selected?: string
  initialSort?: { key: string; dir: 'ascending' | 'descending' }
  /** Keys of the ticked rows. Setting it adds a box to each row. */
  picked?: string[]
  onPick?: (keys: string[]) => void
  /** Buttons shown above the table once rows are ticked. */
  pickedActions?: ReactNode
  /** Menu at the end of each row. */
  rowActions?: (row: T) => MenuEntry[]
  /** Cuts the table in pages of this many rows. */
  pageSize?: number
}

/**
 * Rows and columns people compare, sort and tick.
 * @use Three columns or more, numbers above all. On a phone the minor columns go under the title of the row.
 * @avoid One title and one detail per line: use List. The details of one thing: use KeyValue.
 * @example
 * const [picked, setPicked] = useState<string[]>([])
 * const rows = [{ id: '1', name: 'Oat milk', stock: 24, price: 2.4 }, { id: '2', name: 'Rye bread', stock: 3, price: 4.1 }]
 * <DataTable label="Stock" rows={rows} rowKey={(r) => r.id} picked={picked} onPick={setPicked} pickedActions={<Button size="sm">Order again</Button>} rowActions={() => [{ label: 'Edit' }]} columns={[
 *   { key: 'name', label: 'Product', cell: (r) => r.name, sort: (r) => r.name },
 *   { key: 'stock', label: 'In stock', cell: (r) => r.stock, sort: (r) => r.stock, numeric: true, main: true, tone: (r) => (r.stock < 5 ? 'alert' : undefined) },
 *   { key: 'price', label: 'Price', cell: (r) => money(r.price), sort: (r) => r.price, numeric: true },
 * ]} />
 * @example
 * <DataTable label="Loading" loading rows={[] as string[]} rowKey={(r) => r} columns={[{ key: 'a', label: 'Product', cell: (r) => r }, { key: 'b', label: 'In stock', cell: (r) => r, numeric: true, main: true }]} />
 * @example
 * <DataTable label="Orders" rows={[] as string[]} rowKey={(r) => r} columns={[]} empty={{ title: 'No order yet', text: 'The first one will appear here.', action: <Button size="sm">Share the shop</Button> }} />
 * @example
 * <DataTable label="Orders" rows={[] as string[]} rowKey={(r) => r} columns={[]} error="The server did not answer in 10 seconds." onRetry={() => {}} />
 */
export function DataTable<T>({ label, columns, rows, rowKey, loading, error, onRetry, empty, onRowClick, selected, initialSort, picked, onPick, pickedActions, rowActions, pageSize }: DataTableProps<T>) {
  const text = useText(), [page, setPage] = useState(1)
  const [sort, setSort] = useState(initialSort)
  const sorted = useMemo(() => {
    const by = columns.find((c) => c.key === sort?.key)?.sort
    if (!by || !sort) return rows
    const way = sort.dir === 'ascending' ? 1 : -1
    return [...rows].sort((a, b) => { const x = by(a), y = by(b); return (x < y ? -1 : x > y ? 1 : 0) * way })
  }, [rows, columns, sort])
  const pages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1, now = Math.min(page, pages)
  const shown = pageSize ? sorted.slice((now - 1) * pageSize, now * pageSize) : sorted
  const all = shown.map(rowKey), ticked = picked ? all.filter((k) => picked.includes(k)).length : 0
  const pick = (keys: string[], on: boolean) => onPick?.(on ? [...new Set([...(picked ?? []), ...keys])] : (picked ?? []).filter((k) => !keys.includes(k)))
  const [first, ...others] = columns
  const minor = others.filter((c) => !c.main)

  if (error) return <Placeholder kind="error" title={text.failed} action={onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}>{error}</Placeholder>
  if (!loading && rows.length === 0) return <Placeholder kind="empty" title={empty?.title ?? text.empty} action={empty?.action}>{empty?.text}</Placeholder>

  const toggle = (c: Column<T>) => setSort((s) =>
    s?.key === c.key ? { key: c.key, dir: s.dir === 'descending' ? 'ascending' : 'descending' } : { key: c.key, dir: c.numeric ? 'descending' : 'ascending' })

  return (
    <div className="ds-table-box">
      {picked && picked.length > 0 && <div className="ds-table-picked"><span role="status">{picked.length} {text.selected}</span>{pickedActions}<Button size="sm" variant="quiet" onClick={() => onPick?.([])}>{text.clear}</Button></div>}
      <table className="ds-table" data-wide={columns.length > 7 || undefined} aria-label={label} aria-busy={loading || undefined}>
        <thead>
          <tr>
            {picked && <td className="ds-table-tick"><Checkbox hideLabel label={text.selectAll} checked={ticked > 0 && ticked === all.length} indeterminate={ticked > 0 && ticked < all.length} onChange={(v) => pick(all, v)} disabled={loading} /></td>}
            {columns.map((c, i) => {
              const dir = sort?.key === c.key ? sort.dir : undefined
              return (
                <th key={c.key} scope="col" aria-sort={dir} data-numeric={c.numeric || undefined} data-minor={(i > 0 && !c.main) || undefined}>
                  {c.sort
                    ? <button type="button" className="ds-table-sort" onClick={() => toggle(c)}>
                        {c.label}
                        {dir === 'ascending' ? <ArrowUp size={14} aria-hidden="true" /> : <ArrowDown size={14} aria-hidden="true" data-idle={!dir || undefined} />}
                      </button>
                    : c.label}
                </th>
              )
            })}
            {rowActions && <td className="ds-table-end"><span className="ds-sr">{text.more}</span></td>}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: Math.max(rows.length, 5) }, (_, r) => (
                <tr key={r}>
                  {picked && <td />}
                  {columns.map((c, i) => <td key={c.key} data-numeric={c.numeric || undefined} data-minor={(i > 0 && !c.main) || undefined}>
                    <span className="ds-skeleton" style={{ width: `${i ? 48 : 38 + ((r * 17) % 40)}%` }} />
                  </td>)}
                  {rowActions && <td />}
                </tr>
              ))
            : shown.map((row) => {
                const key = rowKey(row)
                return (
                  <tr key={key} data-pressable={!!onRowClick || undefined} data-selected={selected === key || picked?.includes(key) || undefined} onClick={onRowClick && (() => onRowClick(row))}>
                    {picked && <td className="ds-table-tick" onClick={(e) => e.stopPropagation()}><Checkbox hideLabel label={first.cell(row)} checked={picked.includes(key)} onChange={(v) => pick([key], v)} /></td>}
                    <th scope="row">
                      {onRowClick
                        ? <button type="button" className="ds-table-open" aria-pressed={selected === undefined ? undefined : selected === key} onClick={(e) => { e.stopPropagation(); onRowClick(row) }}>{first.cell(row)}</button>
                        : first.cell(row)}
                      {minor.length > 0 && <span className="ds-table-minor">
                        {minor.map((c) => <span key={c.key} data-tone={c.tone?.(row)}>{c.numeric && `${c.label} `}{c.cell(row)}</span>)}
                      </span>}
                    </th>
                    {others.map((c) => <td key={c.key} data-numeric={c.numeric || undefined} data-minor={!c.main || undefined} data-tone={c.tone?.(row)} className={cx(c.numeric && 'ds-num')}>{c.cell(row)}</td>)}
                    {rowActions && <td className="ds-table-end" onClick={(e) => e.stopPropagation()}><Menu align="end" items={rowActions(row)} trigger={<IconButton size="sm" label={text.more} icon={<Ellipsis />} />} /></td>}
                  </tr>
                )
              })}
        </tbody>
      </table>
      {!loading && pages > 1 && <div className="ds-table-pages"><Pagination page={now} count={pages} onChange={setPage} /></div>}
      {loading && <span className="ds-sr" role="status">{text.loading}</span>}
    </div>
  )
}
