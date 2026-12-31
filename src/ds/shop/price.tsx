'use client'
import type { ReactNode } from 'react'
import { money } from '../lib/format'
import { useLocale, useText } from '../lib/text'

/** Whole amounts lose their zeros: 40 € and 40,50 €. */
export const useMoney = (currency: string, cents?: boolean) => { const locale = useLocale(); return (v: number) => money(v, { locale, currency, digits: cents || !Number.isInteger(v) ? 2 : 0 }) }
/** In a column, one amount with cents gives them to all: £98.00 above £4.50. */
export const hasCents = (all: (number | undefined)[]) => all.some((v) => v !== undefined && !Number.isInteger(v))

/**
 * What something costs.
 * @use On a product, in a plan, in a list of offers.
 * @avoid An amount in a dashboard: use Stat with money().
 * @example
 * <Price value={40} currency="EUR" />
 * <Price value={29.5} was={40} currency="EUR" />
 * <Price value={0} currency="EUR" />
 * <Price value={12} currency="EUR" per="month" large />
 */
export function Price({ value, was, currency, per, from, large, cents }: {
  value: number
  /** The price before. It must be a real one. */
  was?: number
  /** EUR, USD, GBP… */
  currency: string
  /** month, night, kilo. */
  per?: ReactNode
  /** The lowest of several prices. */
  from?: boolean
  /** On the page of the product. */
  large?: boolean
  /** Always two decimals, when another price of the same column has some. */
  cents?: boolean
}) {
  const text = useText(), show = useMoney(currency, cents), less = was !== undefined && was > value
  return (
    <span className="ds-price" data-large={large || undefined} data-less={less || undefined}>
      {from && <small>{text.priceFrom}</small>}
      {less && <span className="ds-sr">{text.priceNow} </span>}<span className="ds-price-now">{value === 0 ? text.free : show(value)}</span>
      {per && <small>/ {per}</small>}
      {less && <><span className="ds-sr">, {text.priceWas} </span><s>{show(was)}</s></>}
    </span>
  )
}
