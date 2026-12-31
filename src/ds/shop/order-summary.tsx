'use client'
import { LockKeyhole } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Skeleton } from '../components/feedback/progress'
import { Placeholder } from '../components/feedback/placeholder'
import { useText } from '../lib/text'
import { hasCents, useMoney } from './price'

/**
 * What the order costs, line by line, then the total and the button.
 * @use Next to a Cart, and again on the last step before paying.
 * @avoid An invoice with many lines: use DataTable.
 * @example
 * <OrderSummary currency="EUR" total={104.9} rows={[{ label: '3 items', amount: 99 }, { label: 'Delivery', amount: 5.9, note: 'Tomorrow before noon' }, { label: 'Welcome', amount: -10 }, { label: 'Protection', amount: 10 }]}
 *   action={<Button variant="primary" full>Go to payment</Button>} note="You can send it back within 14 days." />
 */
export function OrderSummary({ title, rows, total, currency, cents, children, action, note }: {
  /** "Summary" without it. */
  title?: string
  /** A negative amount is a discount. `amount` stays out while it is not known, with the reason in `note`. */
  rows: { label: string; amount?: number; note?: ReactNode }[]
  /** Of what is known. While a row has no amount, it says "Total so far". */
  total: number
  /** EUR, USD, GBP… */
  currency: string
  /** Always two decimals, when a price of the Cart beside it has some. */
  cents?: boolean
  /** Between the lines and the total: a code, an address. */
  children?: ReactNode
  /** One primary button, full width. */
  action?: ReactNode
  /** Under the button: returns, delivery. */
  note?: ReactNode
}) {
  const text = useText(), show = useMoney(currency, cents || hasCents([...rows.map((r) => r.amount), total])), open = rows.some((r) => r.amount === undefined)
  return (
    <section className="ds-order">
      <h2 className="ds-title-4">{title ?? text.summary}</h2>
      <dl>
        {rows.map((r, i) => <div key={i}><dt>{r.label}{r.note && <small>{r.note}</small>}</dt><dd data-less={(r.amount ?? 0) < 0 || undefined}>{r.amount === undefined ? '–' : r.amount === 0 ? text.free : show(r.amount)}</dd></div>)}
      </dl>
      {children}
      <p className="ds-order-total" aria-live="polite"><span>{open ? text.totalSoFar : text.total}</span><strong>{show(total)}</strong></p>
      {action}
      {note && <p className="ds-order-note">{note}</p>}
    </section>
  )
}

/**
 * The place of the payment form of a provider. The library has no field for a card number, on purpose:
 * the form of the provider keeps the numbers away from the app.
 * @use The last step of an order. Put the element of the provider inside, and style it with the tokens.
 * @avoid Asking for a card number in a TextField.
 * @example
 * <PaymentSlot note="Paid with the form of the bank. This site never sees the card number.">
 *   <p className="p-6 text-center text-muted">The form of the provider goes here.</p>
 * </PaymentSlot>
 * <PaymentSlot loading />
 * <PaymentSlot error="The bank did not answer. Nothing was paid." onRetry={() => {}} />
 */
export function PaymentSlot({ title, children, loading, error, onRetry, note }: {
  /** "Payment" without it. */
  title?: string
  /** The element of the provider. */
  children?: ReactNode
  /** Until the provider says it is ready. */
  loading?: boolean
  /** Always say if something was paid. */
  error?: string
  onRetry?: () => void
  /** Who handles the payment. It has a lock: before a provider is chosen, say so inside, in `children`. */
  note?: ReactNode
}) {
  const text = useText()
  return (
    <section className="ds-pay" aria-busy={loading || undefined}>
      <h2 className="ds-title-4">{title ?? text.payment}</h2>
      {error ? <Placeholder kind="error" title={text.payFailed} action={onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}>{error}</Placeholder>
        : <div className="ds-pay-box">{loading && <div className="ds-pay-wait"><Skeleton height={44} /><Skeleton height={44} /></div>}<div hidden={loading}>{children}</div></div>}
      {note && <p className="ds-order-note"><LockKeyhole aria-hidden="true" />{note}</p>}
    </section>
  )
}
