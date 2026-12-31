'use client'
import { X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { useText } from '../../lib/text'
import { toMain } from '../../lib/to-main'
import { Button } from '../actions/button'

export type Filter = { id: string; /** The kind of thing. */ label: string; /** What was chosen. */ value: string }

/**
 * The filters in use, each one with its cross.
 * @use Above a List, a DataTable or a CardGrid that people narrow down with more than one choice.
 * @avoid One choice among two to five views: use Segments. Tags people write: use TagsField.
 * @example
 * const [filters, setFilters] = useState([{ id: 'level', label: 'Level', value: 'Easy' }, { id: 'time', label: 'Length', value: 'Under 15 minutes' }])
 * <FilterBar filters={filters} count={filters.length ? 12 : 48} onRemove={(id) => setFilters(filters.filter((f) => f.id !== id))} onClear={() => setFilters([])}>
 *   <Menu trigger={<Button icon={<ListFilter />}>Filter</Button>} items={[{ label: 'Subject', items: [{ label: 'Maths', onSelect: () => setFilters([...filters.filter((f) => f.id !== 'subject'), { id: 'subject', label: 'Subject', value: 'Maths' }]) }, { label: 'Code', onSelect: () => setFilters([...filters.filter((f) => f.id !== 'subject'), { id: 'subject', label: 'Subject', value: 'Code' }]) }] }]} />
 * </FilterBar>
 */
export function FilterBar({ filters = [], onRemove, onClear, order, count, children }: {
  /** Leave the three out when the bar only holds a count or a way to sort. */
  filters?: Filter[]
  onRemove?: (id: string) => void
  onClear?: () => void
  /** How the results are sorted: a Select with `hideLabel`. It stays at the end, next to the count. */
  order?: ReactNode
  /** How many things are left. Always give it: it tells people the filter worked. A number says "12 results", a text says what you want: "12 objects". */
  count?: number | string
  /** What adds a filter: a Menu, or a Select for each kind, up to three. A Select shows its own value: leave `filters` out. From four kinds, one Button that opens a Drawer, with one entry in `filters` for each value chosen. */
  children?: ReactNode
}) {
  const text = useText(), box = useRef<HTMLDivElement>(null)
  // The cross that was pressed goes away. The keyboard moves to its neighbor, not to the top of the page.
  const remove = (id: string, i: number) => {
    onRemove?.(id)
    requestAnimationFrame(() => { const all = box.current?.querySelectorAll<HTMLElement>('.ds-chip-x'); (all?.[Math.min(i, all.length - 1)] ?? box.current?.querySelector<HTMLElement>('button'))?.focus() })
  }
  return (
    <div ref={box} className="ds-filters" role="group" aria-label={text.filters}>
      {children}
      {filters.map((f, i) => (
        <span key={f.id} className="ds-chip">
          <span className="ds-truncate"><span className="ds-filter-kind">{f.label}</span> {f.value}</span>
          <button type="button" className="ds-chip-x" aria-label={`${text.remove} ${f.label}, ${f.value}`} onClick={() => remove(f.id, i)}><X /></button>
        </span>
      ))}
      {filters.length > 1 && <Button size="sm" variant="quiet" onClick={() => { onClear?.(); requestAnimationFrame(() => { const next = box.current?.querySelector<HTMLElement>('button'); if (next) next.focus(); else toMain() }) }}>{text.clearAll}</Button>}
      {(order || count !== undefined) && <div className="ds-filters-end">{count !== undefined && <span className="ds-filters-count" aria-live="polite">{typeof count === 'number' ? text.results_(count) : count}</span>}{order}</div>}
    </div>
  )
}
