'use client'
import { ImageOff, ShoppingBag, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Placeholder } from '../components/feedback/placeholder'
import { NumberField } from '../components/forms/number-field'
import { AppLink, useText } from '../lib/text'
import { hasCents, Price } from './price'

export type CartLine = {
  id: string
  name: string
  href?: string
  src?: string
  /** Size, color, seller. */
  note?: ReactNode
  /** For one. */
  price: number
  was?: number
  count: number
  /** What is left in stock. 1 hides the counter, for things that exist once. */
  max?: number
  /** The price changed, the last one was sold. */
  problem?: ReactNode
}

/**
 * What the person is about to buy, with the counts.
 * @use The page of the cart, or a Drawer. Put OrderSummary next to it, or in the footer of the Drawer.
 * @avoid An order that is already paid: use List with `lead`.
 * @example
 * const [lines, setLines] = useState<CartLine[]>([
 *   { id: 'lamp', name: 'Desk lamp', note: 'Good condition, from Robin', src: '/room.jpg', href: '/lamp', price: 40, count: 1, max: 1 },
 *   { id: 'print', name: 'Harbour, print', note: '30 × 40 cm', src: '/harbour.jpg', href: '/print', price: 29.5, was: 40, count: 2, max: 3, problem: 'Only 3 left.' },
 * ])
 * <Cart label="Cart" currency="EUR" lines={lines} onCount={(id, count) => setLines(lines.map((l) => (l.id === id ? { ...l, count } : l)))} onRemove={(id) => setLines(lines.filter((l) => l.id !== id))} />
 */
export function Cart({ label, lines, currency, onCount, onRemove, empty }: {
  /** Read by screen readers. */
  label: string
  lines: CartLine[]
  /** EUR, USD, GBP… */
  currency: string
  onCount: (id: string, count: number) => void
  onRemove: (id: string) => void
  /** What to do when nothing is in it. */
  empty?: { title: string; text?: string; action?: ReactNode }
}) {
  const text = useText(), cents = hasCents(lines.map((l) => l.price * l.count)), full = (l: CartLine) => (typeof l.note === 'string' ? `${l.name}, ${l.note}` : l.name)
  if (!lines.length) return <Placeholder kind="empty" icon={<ShoppingBag size={20} strokeWidth={1.5} aria-hidden="true" />} title={empty?.title ?? text.emptyCart} action={empty?.action}>{empty?.text}</Placeholder>
  return (
    <ul className="ds-cart ds-list-reset" aria-label={label}>
      {lines.map((l) => (
        <li key={l.id} className="ds-cart-line">
          {l.src ? <img src={l.src} alt="" /> : <span className="ds-cart-blank" aria-hidden="true"><ImageOff /></span>}
          <div className="ds-cart-words">
            <p className="ds-cart-name">{l.href ? <AppLink href={l.href}>{l.name}</AppLink> : l.name}</p>{l.note && <p className="ds-cart-note">{l.note}</p>}
            {l.problem && <p className="ds-cart-problem"><TriangleAlert aria-hidden="true" />{l.problem}</p>}
          </div>
          <div className="ds-cart-price"><Price value={l.price * l.count} was={l.was && l.was * l.count} currency={currency} cents={cents} /></div>
          <div className="ds-cart-keys">
            {l.max !== 1 && <NumberField label={`${text.count}, ${full(l)}`} hideLabel value={l.count} min={1} max={l.max} onChange={(n) => { if (n) onCount(l.id, n) }} />}
            <Button size="sm" variant="quiet" aria-label={`${text.remove}, ${full(l)}`} onClick={() => onRemove(l.id)}>{text.remove}</Button>
          </div>
        </li>
      ))}
    </ul>
  )
}
