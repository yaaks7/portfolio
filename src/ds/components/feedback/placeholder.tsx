'use client'
import { Inbox, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { keepFocus } from '../../lib/keep-focus'

/**
 * What takes the place of content that is empty or that failed.
 * @use A list without items, a search without result, a block that did not load. Tables and charts do it themselves.
 * @avoid A message above content that is there: use Alert.
 * @example
 * <Placeholder kind="empty" title="No notes yet" action={<Button size="sm">Write the first one</Button>}>They will appear here, the newest first.</Placeholder>
 * <Placeholder kind="error" title="The notes did not load" action={<Button size="sm">Try again</Button>}>The connection was lost.</Placeholder>
 */
export function Placeholder({ kind, title, children, action, className, icon, page }: {
  kind: 'empty' | 'error'
  /** empty: what is missing. error: what failed. Never "Oops". */
  title: string
  /** What to do, or what will appear here. */
  children?: ReactNode
  action?: ReactNode
  className?: string
  /** Another lucide icon element, for an empty state. */
  icon?: ReactNode
  /** It is the whole page, as for an address that leads to nothing: the title becomes the h1. */
  page?: boolean
}) {
  const Title = page ? 'h1' : 'p', Icon = kind === 'error' ? TriangleAlert : Inbox
  return (
    <div ref={keepFocus} className={cx('ds-placeholder', className)} data-kind={kind} role={kind === 'error' ? 'alert' : undefined}>
      {icon ?? <Icon size={20} strokeWidth={1.5} aria-hidden="true" />}
      <Title className={page ? 'ds-title-3' : 'ds-title-4'}>{title}</Title>
      {children && <p className="ds-small ds-placeholder-text">{children}</p>}
      {action}
    </div>
  )
}
