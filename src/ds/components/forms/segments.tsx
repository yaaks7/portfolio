'use client'
import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import type { ReactNode } from 'react'

/**
 * Two to five short choices side by side, one always on. Four at most in the narrow list of a ListDetail.
 * @use Changing a view or a period right away: day, week, month.
 * @avoid More than five choices: use Select. Sections of a page with their own content: use Tabs.
 * @example
 * const [v, setV] = useState('week')
 * <Segments label="Period" value={v} onChange={setV} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
 */
export function Segments<T extends string>({ label, options, value, onChange, full }: {
  /** Read by screen readers. */
  label: string
  options: { value: T; label: string; /** Shown before the word. */ icon?: ReactNode }[]
  value: T
  onChange: (value: T) => void
  /** Shares the width between the choices. For a phone. */
  full?: boolean
}) {
  return (
    <ToggleGroup className="ds-segments" data-full={full || undefined} aria-label={label} value={[value]} onValueChange={(v) => v[0] && onChange(v[0] as T)}>
      {options.map((o) => <Toggle key={o.value} value={o.value} className="ds-segment">{o.icon && <span aria-hidden="true">{o.icon}</span>}{o.label}</Toggle>)}
    </ToggleGroup>
  )
}
