'use client'
import { Accordion as Base } from '@base-ui/react/accordion'
import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Titles that open to show their text.
 * @use Questions and answers, options few people need.
 * @avoid Anything most people must read: leave it open. Parts of equal weight: use Tabs.
 * @example
 * <Accordion items={[{ title: 'Can I change my plan?', content: 'Yes, at any time. The change starts the next month.' }, { title: 'Is there a trial?', content: 'Fourteen days, without a card.' }]} />
 */
export function Accordion({ items, multiple, open }: {
  items: { title: string; /** On the right: a count, a state. */ aside?: ReactNode; content: ReactNode; disabled?: boolean }[]
  /** Several can stay open. */
  multiple?: boolean
  /** Positions open at first, starting at 0. */
  open?: number[]
}) {
  return (
    <Base.Root className="ds-accordion" multiple={multiple} defaultValue={open}>
      {items.map((it, i) => (
        <Base.Item key={i} value={i} disabled={it.disabled} className="ds-accordion-item">
          <Base.Header className="ds-accordion-head"><Base.Trigger className="ds-accordion-trigger"><span>{it.title}</span>{it.aside && <span className="ds-accordion-aside">{it.aside}</span>}<Plus aria-hidden="true" /></Base.Trigger></Base.Header>
          <Base.Panel className="ds-accordion-panel"><div>{it.content}</div></Base.Panel>
        </Base.Item>
      ))}
    </Base.Root>
  )
}
