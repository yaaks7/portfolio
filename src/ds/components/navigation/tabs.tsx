'use client'
import { Tabs as Base } from '@base-ui/react/tabs'
import type { ReactNode } from 'react'

/**
 * Parts of one page, one shown at a time.
 * @use Two to six parts of the same subject that people do not need to compare: details, history, files.
 * @avoid Going to another page: use TopBar. Changing how one thing is shown: use Segments. Steps in order: use Steps.
 * @example
 * <Tabs label="Course" tabs={[{ value: 'lessons', label: 'Lessons', content: <p>Twelve lessons.</p> }, { value: 'notes', label: 'Notes', count: 3, content: <p>Three notes.</p> }]} />
 */
export function Tabs({ label, tabs, value, defaultValue, keep, onChange }: {
  /** Read by screen readers. */
  label: string
  tabs: { value: string; label: string; count?: number; disabled?: boolean; content: ReactNode }[]
  value?: string
  defaultValue?: string
  /** The hidden panels stay alive: what people typed there, or how far they went, is not lost. */
  keep?: boolean
  onChange?: (value: string) => void
}) {
  return (
    <Base.Root className="ds-tabs" value={value} defaultValue={defaultValue ?? tabs[0]?.value} onValueChange={(v) => onChange?.(v as string)}>
      <Base.List className="ds-tabs-list" aria-label={label}>
        {tabs.map((t) => <Base.Tab key={t.value} value={t.value} disabled={t.disabled} className="ds-tab">{t.label}{t.count !== undefined && <span className="ds-tab-count">{t.count}</span>}</Base.Tab>)}
        <Base.Indicator className="ds-tab-line" />
      </Base.List>
      {tabs.map((t) => <Base.Panel key={t.value} value={t.value} keepMounted={keep} className="ds-tab-panel">{t.content}</Base.Panel>)}
    </Base.Root>
  )
}
