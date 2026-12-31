'use client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { useText } from '../../lib/text'
import { Button } from '../actions/button'

/**
 * A row that slides sideways, with the finger or with buttons. It never moves by itself.
 * @use Browsing things of the same kind when only a few fit: courses, products, photos.
 * @avoid Things people must see: they miss what is hidden. Use CardGrid.
 * @example
 * <Carousel label="Continue" item={240}><Card title="Kelly" text="Lesson 4" /><Card title="Variance" text="Lesson 5" /><Card title="Ruin" text="Lesson 6" /><Card title="Edge" text="Lesson 7" /></Carousel>
 */
export function Carousel({ label, item = 280, children }: {
  /** Read by screen readers. */
  label: string
  /** Width of one item in pixels. */
  item?: number
  children: ReactNode
}) {
  const text = useText(), row = useRef<HTMLUListElement>(null), [ends, setEnds] = useState({ start: true, end: true })
  useEffect(() => {
    const el = row.current!
    const see = () => setEnds({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 })
    const ro = new ResizeObserver(see); ro.observe(el); el.addEventListener('scroll', see, { passive: true })
    return () => { ro.disconnect(); el.removeEventListener('scroll', see) }
  }, [])
  const go = (d: number) => row.current!.scrollBy({ left: d * Math.max(item, row.current!.clientWidth - item), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  return (
    <section className="ds-carousel" aria-label={label}>
      <ul ref={row} className="ds-list-reset" tabIndex={0} aria-label={label} style={{ '--item': `${item}px` } as never}>{Children.map(children, (c) => <li>{c}</li>)}</ul>
      {!(ends.start && ends.end) && <div className="ds-carousel-go"><Button size="sm" icon={<ChevronLeft />} aria-label={text.previous} disabled={ends.start} onClick={() => go(-1)} /><Button size="sm" icon={<ChevronRight />} aria-label={text.next} disabled={ends.end} onClick={() => go(1)} /></div>}
    </section>
  )
}
