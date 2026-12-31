'use client'
import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { AppLink, useText } from '../../lib/text'

/**
 * A link inside text.
 * @use Going to another page or another site from a sentence or a list.
 * @avoid Starting an action: use Button. The main action of a page: use ButtonLink.
 * @example
 * <p>Read <Link href="/guide">the guide</Link> or <Link href="https://example.com" external>the source</Link>.</p>
 */
export function Link({ href, external, quiet, className, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  /** Another site: opens in a new tab and shows an arrow. */
  external?: boolean
  /** No underline until the pointer is on it. Only in lists made of links. */
  quiet?: boolean
  children: ReactNode
}) {
  const text = useText()
  return (
    <AppLink {...rest} href={href} className={cx('ds-link', className)} data-quiet={quiet || undefined} {...(external && { target: '_blank', rel: 'noreferrer' })}>
      {children}{external && <><ArrowUpRight size="1em" strokeWidth={1.75} aria-hidden="true" className="ds-link-out" /><span className="ds-sr"> ({text.newTab})</span></>}
    </AppLink>
  )
}
