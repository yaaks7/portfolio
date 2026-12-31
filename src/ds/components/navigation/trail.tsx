'use client'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AppLink, useText } from '../../lib/text'

/**
 * Where the page sits. On a phone it becomes one link to the page above.
 * @use Pages at least two levels deep.
 * @avoid First level pages. Steps of a form: use Steps.
 * @example
 * <Breadcrumbs items={[{ label: 'Courses', href: '/courses' }, { label: 'Probability', href: '/courses/probability' }, { label: 'The Kelly stake' }]} />
 */
export function Breadcrumbs({ items }: { /** From the top. The last one is the page itself and has no href. */ items: { label: string; href?: string }[] }) {
  const text = useText(), up = items.filter((i) => i.href).at(-1)
  return (
    <nav className="ds-crumbs" aria-label={text.page}>
      <ol className="ds-list-reset">{items.map((i, k) => <li key={k}>{k > 0 && <ChevronRight size={14} aria-hidden="true" />}{i.href ? <AppLink href={i.href}>{i.label}</AppLink> : <span aria-current="page">{i.label}</span>}</li>)}</ol>
      {up && <AppLink href={up.href!} className="ds-crumbs-up"><ChevronLeft size={16} aria-hidden="true" />{up.label}</AppLink>}
    </nav>
  )
}

/** 1 … 4 5 6 … 12 */
const pages = (page: number, count: number) => {
  const keep = [...new Set([1, page - 1, page, page + 1, count])].filter((p) => p >= 1 && p <= count).sort((a, b) => a - b)
  return keep.flatMap((p, i) => { const gap = p - (keep[i - 1] ?? 0); return gap === 2 ? [p - 1, p] : gap > 2 ? [0, p] : [p] })
}

/**
 * Moves through a long list, page by page.
 * @use More than about 50 results that people look through.
 * @avoid A feed or a chat: load more while scrolling. Fewer than two pages: it hides itself.
 * @example
 * const [p, setP] = useState(4)
 * <Pagination page={p} count={12} onChange={setP} />
 */
export function Pagination({ page, count, onChange, label }: {
  /** Starts at 1. */
  page: number
  /** Number of pages. */
  count: number
  onChange: (page: number) => void
  /** Replaces "Page" for screen readers. */
  label?: string
}) {
  const text = useText()
  if (count < 2) return null
  return (
    <nav className="ds-pages" aria-label={label ?? text.page}>
      <button type="button" className="ds-page" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label={text.previous}><ChevronLeft /></button>
      <ol className="ds-list-reset">{pages(page, count).map((p, i) => <li key={p || `gap${i}`}>{p ? <button type="button" className="ds-page" aria-current={p === page ? 'page' : undefined} aria-label={`${text.page} ${p}`} onClick={() => onChange(p)}>{p}</button> : <span aria-hidden="true">…</span>}</li>)}</ol>
      <span className="ds-pages-short">{text.page} {page} {text.of} {count}</span>
      <button type="button" className="ds-page" disabled={page === count} onClick={() => onChange(page + 1)} aria-label={text.next}><ChevronRight /></button>
    </nav>
  )
}

/**
 * Where the user is in a task made of steps.
 * @use A form or a setup cut in two to six steps, always in the same order.
 * @avoid Free movement between parts: use Tabs. How much is done: use Progress.
 * @example
 * <Steps current={1} steps={['Address', 'Delivery', 'Payment']} />
 */
export function Steps({ steps, current, onGo }: {
  /** Name of each step, one or two words. */
  steps: string[]
  /** Starts at 0. */
  current: number
  /** Lets people go back to a finished step. */
  onGo?: (step: number) => void
}) {
  const text = useText()
  return (
    <nav className="ds-steps" aria-label={text.step}>
      <ol className="ds-list-reset">
        {steps.map((s, i) => {
          const state = i < current ? 'done' : i === current ? 'current' : 'todo'
          const inside = <><span className="ds-step-mark" aria-hidden="true">{state === 'done' ? <Check /> : i + 1}</span><span>{s}</span><span className="ds-sr">, {text[state]}</span></>
          return <li key={s} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>{onGo && state === 'done' ? <button type="button" onClick={() => onGo(i)}>{inside}</button> : <span>{inside}</span>}</li>
        })}
      </ol>
      <p className="ds-steps-short">{text.step} {current + 1} {text.of} {steps.length}<strong>{steps[current]}</strong></p>
    </nav>
  )
}

/**
 * The titles of a long page. It follows the reading.
 * @use Lessons, guides, terms: pages longer than three screens with titles.
 * @avoid Short pages. A phone: put it in a Drawer.
 * @example
 * <PageToc items={[{ id: 'idea', label: 'The idea' }, { id: 'formula', label: 'The formula' }, { id: 'limits', label: 'Limits', level: 2 }]} />
 */
export function PageToc({ items, title }: {
  /** `id` is the id of the title in the page. */
  items: { id: string; label: string; level?: 1 | 2 }[]
  title?: ReactNode
}) {
  const text = useText(), [at, setAt] = useState(items[0]?.id), ids = items.map((i) => i.id).join(), pressed = useRef('')
  useEffect(() => {
    const marks = ids.split(',').map((id) => document.getElementById(id)).filter((e) => !!e)
    if (!marks.length) return
    // At the end of the page, the last titles never reach the top: the one people pressed, or else the last one.
    const end = () => scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    const see = () => {
      const past = marks.filter((m) => m.getBoundingClientRect().top < 140), under = marks.slice(past.length)
      setAt((under.length && end() ? under.find((m) => m.id === pressed.current) ?? under.at(-1)! : past.at(-1) ?? marks[0]).id)
    }
    const moved = () => { pressed.current = '' }
    const io = new IntersectionObserver(see, { rootMargin: '-139px 0px 0px 0px', threshold: [0, 1] })
    marks.forEach((m) => io.observe(m))
    see()
    addEventListener('scroll', see, { passive: true }); addEventListener('wheel', moved, { passive: true }); addEventListener('touchmove', moved, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', see); removeEventListener('wheel', moved); removeEventListener('touchmove', moved) }
  }, [ids])
  return (
    <nav className="ds-toc" aria-label={text.onThisPage}>
      <p>{title ?? text.onThisPage}</p>
      <ul className="ds-list-reset">{items.map((i) => <li key={i.id} data-level={i.level}><a href={`#${i.id}`} onClick={() => { pressed.current = i.id; if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) setAt(i.id) }} aria-current={i.id === at ? 'location' : undefined}>{i.label}</a></li>)}</ul>
    </nav>
  )
}
