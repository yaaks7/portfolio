'use client'
import { Info, TriangleAlert, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useText } from '../../lib/text'

/**
 * A message that stays in the page.
 * @use Something to know before going on: a limit, a failed payment, an account to confirm.
 * @avoid The result of an action: use notify. One field that is wrong: use its `error`. An empty list: use Placeholder.
 * @example
 * <Alert title="Your trial ends on Friday" action={<Button size="sm">Choose a plan</Button>}>Your notes stay readable after that.</Alert>
 * <Alert tone="alert" title="The last payment failed">The bank refused the card ending in 4421.</Alert>
 */
export function Alert({ tone = 'info', title, children, action, onClose }: {
  /** alert: something is wrong or about to be. */
  tone?: 'info' | 'alert'
  title: string
  children?: ReactNode
  /** One small button. */
  action?: ReactNode
  /** Adds a close button. */
  onClose?: () => void
}) {
  const text = useText(), Icon = tone === 'alert' ? TriangleAlert : Info
  return (
    <div className="ds-alert" data-tone={tone} role={tone === 'alert' ? 'alert' : 'status'}>
      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
      <div className="ds-alert-words"><p>{title}</p>{children && <div>{children}</div>}</div>
      {action}
      {onClose && <button type="button" className="ds-field-btn" aria-label={text.close} onClick={onClose}><X /></button>}
    </div>
  )
}
