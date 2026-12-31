'use client'
import { Button as Base } from '@base-ui/react/button'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cx } from '../../lib/cx'
import { AppLink, useText } from '../../lib/text'
import { Loader } from '../feedback/loader'

type Look = {
  /** primary: the one main action of the screen. secondary: the rest. quiet: toolbars and rows. danger: destroys something. */
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger'
  /** sm: bars, rows, a message. A finger still has 44 pixels around it. lg: the first screen of a site. */
  size?: 'sm' | 'md' | 'lg'
  /** A lucide icon element, shown before the label. */
  icon?: ReactNode
  /** Fills the width of its container. */
  full?: boolean
}
export type ButtonProps = Look & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> & {
  /** Keeps the button in place and in focus while the action runs. */
  loading?: boolean
  /** Stays in focus when its own press disables it, such as "Next" on the last page. */
  keepFocus?: boolean
  ref?: Ref<HTMLButtonElement>
}

/**
 * Starts an action.
 * @use The user does something: save, send, add, delete. One primary per screen or dialog.
 * @avoid Going to another page: use ButtonLink. Turning something on or off: use Switch or ToggleButton.
 * @example
 * <Button variant="primary" icon={<Plus />}>New note</Button>
 * <Button>Edit</Button>
 * <Button variant="danger">Delete the account</Button>
 * <Button variant="quiet">Skip</Button>
 * @example
 * const [busy, setBusy] = useState(false)
 * <Button variant="primary" loading={busy} onClick={() => { setBusy(true); setTimeout(() => setBusy(false), 1600) }}>Press to load</Button>
 * <Button loading>Saving</Button>
 * <Button variant="primary" disabled>Send</Button>
 * <Button disabled>Edit</Button>
 * @example
 * <Button size="sm">Small</Button>
 * <Button>Medium</Button>
 * <Button size="lg" variant="primary">Large</Button>
 */
export function Button({ variant = 'secondary', size = 'md', icon, full, loading, disabled, keepFocus, className, children, ...rest }: ButtonProps) {
  const text = useText()
  return (
    <Base
      {...rest}
      disabled={disabled || loading}
      focusableWhenDisabled={loading || keepFocus}
      aria-busy={loading || undefined}
      className={cx('ds-btn', className)}
      data-variant={variant} data-size={size} data-full={full || undefined}
      data-loading={loading || undefined} data-icon-only={(icon && !children) || undefined}
    >
      {icon && <span className="ds-btn-icon" aria-hidden="true">{icon}</span>}
      {children && <span className="ds-btn-label">{children}</span>}
      {loading && <><Loader /><span className="ds-sr">{text.loading}</span></>}
    </Base>
  )
}

/**
 * A link that looks like a button.
 * @use The main action of a page opens another page.
 * @avoid Links inside a sentence: use Link.
 * @example
 * <ButtonLink href="/courses" variant="primary">See the courses</ButtonLink>
 */
export function ButtonLink({ variant = 'secondary', size = 'md', icon, full, external, className, children, ...rest }: Look & AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  /** Another site: opens in a new tab and shows an arrow. */
  external?: boolean
}) {
  const text = useText()
  return (
    <AppLink {...rest} {...(external && { target: '_blank', rel: 'noreferrer' })} className={cx('ds-btn', className)} data-variant={variant} data-size={size} data-full={full || undefined}>
      {icon && <span className="ds-btn-icon" aria-hidden="true">{icon}</span>}
      <span className="ds-btn-label">{children}{external && <span className="ds-sr"> ({text.newTab})</span>}</span>
      {external && <span className="ds-btn-icon" aria-hidden="true"><ArrowUpRight /></span>}
    </AppLink>
  )
}
