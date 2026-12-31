'use client'
import { ImageOff } from 'lucide-react'
import { useState, type ReactNode } from 'react'

/**
 * Names and their values.
 * @use The details of one thing: an order, a file, a person.
 * @avoid Several things to compare: use DataTable. One big number: use Stat.
 * @example
 * <KeyValue items={[{ label: 'Order', value: 'A-2041' }, { label: 'Delivery', value: 'Tuesday 12 May' }, { label: 'Total', value: '€84.00', strong: true }]} />
 */
export function KeyValue({ items, stacked }: {
  items: { label: string; value: ReactNode; /** The line that sums up the rest. */ strong?: boolean }[]
  /** The value goes under its name. For long values. */
  stacked?: boolean
}) {
  return <dl className="ds-kv" data-stacked={stacked || undefined}>{items.map((i) => <div key={i.label} data-strong={i.strong || undefined}><dt>{i.label}</dt><dd>{i.value}</dd></div>)}</dl>
}

/**
 * Events in the order they happened.
 * @use History of a file, tracking of an order, a day.
 * @avoid Steps the user goes through: use Steps. Events with a duration: use the calendar.
 * @example
 * <Timeline items={[
 *   { time: '09:12', title: 'Order received', state: 'done' },
 *   { time: '14:30', title: 'Parcel handed to the carrier', text: 'It leaves the warehouse tonight.', state: 'current' },
 *   { time: 'Tomorrow', title: 'Delivery', state: 'todo' },
 * ]} />
 */
export function Timeline({ items }: {
  items: { time: string; title: ReactNode; text?: ReactNode; /** Without it, every event is in the past. */ state?: 'done' | 'current' | 'todo' | 'alert' }[]
}) {
  return (
    <ol className="ds-timeline ds-list-reset">
      {items.map((i, k) => <li key={k} data-state={i.state ?? 'done'}><time>{i.time}</time><div><p className="ds-timeline-title">{i.title}</p>{i.text && <div className="ds-timeline-text">{i.text}</div>}</div></li>)}
    </ol>
  )
}

/**
 * A picture that keeps its place while it loads, and says so when it fails.
 * @use Any photo or drawing in a page.
 * @avoid A set people want to open: use Lightbox. A person: use Avatar.
 * @example
 * <Picture src="/harbour.jpg" alt="Fishing boats in a harbour at dawn" ratio="3 / 2" caption="The harbour, six in the morning." />
 */
export function Picture({ src, alt, ratio = '3 / 2', caption, fit = 'cover', eager, loading }: {
  /** Leave it out when there is no picture yet: a calm block keeps the place. */
  src?: string
  /** What the picture shows. Empty when it only decorates. */
  alt: string
  /** Width over height. It keeps the page from jumping. */
  ratio?: string
  caption?: ReactNode
  /** contain for a drawing or a product that must stay whole. */
  fit?: 'cover' | 'contain'
  /** For the first picture of the page. */
  eager?: boolean
  /** Its address is still on its way. */
  loading?: boolean
}) {
  const [seen, setSeen] = useState<{ src?: string; state: 'ready' | 'failed' }>(), state = loading ? 'wait' : !src ? 'failed' : seen?.src === src ? seen.state : 'wait', set = (s: 'ready' | 'failed') => setSeen({ src, state: s })
  return (
    <figure className="ds-picture" data-state={state}>
      <div style={{ aspectRatio: ratio }}>
        {loading ? <span className="ds-skeleton" /> : state === 'failed' || !src ? <span role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt || undefined}><ImageOff aria-hidden="true" /><span aria-hidden="true">{alt}</span></span>
          : <img ref={(el) => { if (el?.complete && state === 'wait') set(el.naturalWidth ? 'ready' : 'failed') }} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} style={{ objectFit: fit }} onLoad={() => set('ready')} onError={() => set('failed')} />}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
