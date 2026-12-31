'use client'
import { useState, type ReactNode } from 'react'
import { Badge } from '../components/data/badge'
import { Skeleton } from '../components/feedback/progress'
import { Segments } from '../components/forms/segments'
import { Cell, Frame, Row } from '../components/structure/frame'
import { useText } from '../lib/text'
import { useFormat } from '../lib/use-format'

export type Period = 'month' | 'year'
export interface Plan {
  name: string
  /** For whom, in one sentence: "You sail from one harbour." */
  who: string
  /** An amount, the two amounts to choose from, or "quote" when people have to ask. 0 is free. Leave it out while it loads. */
  price?: number | { month: number; year: number } | 'quote'
  /** What the amount pays for. Alone: "a year", "once", "for 1,000 calls". With two amounts, before the period: "per person" gives "per person a month". */
  per?: string
  /** Under the price, when there is something true to add: "for up to ten boats". With two amounts, the total and what the year saves are written alone. */
  note?: string
  /** What it brings. From the second plan on, only what the one before does not have. */
  adds: ReactNode[]
  /** Replaces "Everything in One harbour, and:". An empty text removes it, when the plan does not contain the one before. */
  above?: string
  /** One ButtonLink or Button. A function when its address depends on the period. */
  action?: ReactNode | ((period: Period) => ReactNode)
  /** The plan these people have. */
  current?: boolean
  /** The plan most people on this page need. One at most. Its button is the primary one. */
  main?: boolean
}

/**
 * The offers of a product, side by side: for whom, how much, the button, and what each one adds.
 * @use A page of prices, or the price in the page of a product. Two to four plans, the cheapest first. Under it, PlanTable when they differ by more than five lines.
 * @avoid A product people buy once in a shop: use Price. A free product: a sentence is enough. "Most popular" when no figure says it.
 * @example
 * <Plans label="Prices" currency="EUR" terms="VAT included. Stop when you want." plans={[
 *   { name: 'One harbour', who: 'You sail from one place.', price: 0, adds: ['Tide, wind and swell for two days'], action: <ButtonLink href="/start">Choose a harbour</ButtonLink> },
 *   { name: 'Every harbour', who: 'You go further along the coast.', price: { month: 3, year: 24 }, main: true, adds: ['Seven days ahead', 'A warning before the weather turns'], action: (period) => <ButtonLink href={`/start?pay=${period}`} variant="primary">Take every harbour</ButtonLink> },
 * ]} />
 */
export function Plans({ label, plans, currency, terms, start = 'month', level = 2 }: {
  /** Read by screen readers: "Prices". */
  label: string
  plans: Plan[]
  /** EUR, USD, GBP… */
  currency: string
  /** Said before any button: the taxes, and how to stop. */
  terms?: ReactNode
  /** The period people see first, when there are two. */
  start?: Period
  /** Level of the names: 2 right under the title of the page, 3 in a section. */
  level?: 2 | 3
}) {
  const text = useText(), { money } = useFormat(), [period, setPeriod] = useState<Period>(start), Title = `h${level}` as const
  const show = (v: number) => money(v, { currency, digits: Number.isInteger(v) ? 0 : 2 }), two = plans.some((p) => typeof p.price === 'object')
  /** What people really pay: over a year by month, by month over a year. Rounded to the cent. */
  const sum = ({ month, year }: { month: number; year: number }) => {
    if (period === 'month') return text.overYear(show(Math.round(month * 1200) / 100))
    const less = Math.round((month * 12 - year) * 100) / 100
    return less > 0 ? text.yearSaves(show(less)) : ''
  }
  return (
    <section aria-label={label} className="ds-plans" data-n={plans.length}>
      {(two || terms) && (
        <div className="ds-plans-top">
          {two && <Segments label={text.payEvery} value={period} onChange={setPeriod} options={[{ value: 'month', label: text.byMonth }, { value: 'year', label: text.byYear }]} />}
          {terms && <p>{terms}</p>}
        </div>
      )}
      <Frame>
        <Row cols={`repeat(${plans.length}, minmax(0, 1fr))`}>
          {plans.map((p, i) => {
            const { price } = p, above = p.above ?? (i > 0 ? text.allOf(plans[i - 1].name) : '')
            return (
              <Cell key={p.name} as="div" tone={p.main ? 'strong' : 'plain'} className="ds-plan" data-main={p.main || undefined}>
                <div className="ds-plan-name"><div><Title className="ds-title-3">{p.name}</Title>{p.current && <Badge>{text.yourPlan}</Badge>}</div><p>{p.who}</p></div>
                <div className="ds-plan-price" aria-live={typeof price === 'object' ? 'polite' : undefined}>
                  {price === undefined ? <Skeleton height={40} /> : <p><span className="ds-title-2">{price === 'quote' ? text.onQuote : typeof price === 'object' ? show(price[period]) : price === 0 ? text.free : show(price)}</span>{typeof price === 'object' ? <span>{p.per && `${p.per} `}{period === 'month' ? text.aMonth : text.aYear}</span> : p.per && <span>{p.per}</span>}</p>}
                  <p>{[typeof price === 'object' && sum(price), p.note].filter(Boolean).join('. ')}</p>
                </div>
                <div className="ds-plan-action">{typeof p.action === 'function' ? p.action(period) : p.action}</div>
                <div className="ds-plan-adds">{above && <p>{above}</p>}<ul role="list">{p.adds.map((a, k) => <li key={k}>{a}</li>)}</ul></div>
              </Cell>
            )
          })}
        </Row>
      </Frame>
    </section>
  )
}
