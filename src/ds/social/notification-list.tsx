'use client'
import { Check } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Avatar } from '../components/data/avatar'
import { Skeleton } from '../components/feedback/progress'
import { Placeholder } from '../components/feedback/placeholder'
import { AppLink, useText } from '../lib/text'
import type { Person } from './message-thread'

export type Notice = {
  id: string
  /** The person it comes from. Otherwise `icon`. */
  who?: Person
  /** A lucide icon element, when it comes from the app. */
  icon?: ReactNode
  /** One sentence, with the name in <strong>. */
  text: ReactNode
  /** As shown: "3 min". `timeAgo` helps. */
  time: string
  unread?: boolean
  href?: string
  /** A small button: Accept, Answer. */
  action?: ReactNode
  /** Title above this one and the next ones with the same: Today, This week. */
  group?: string
}

/**
 * What happened while the person was away, the latest first.
 * @use A page or a Popover behind a bell.
 * @avoid The result of what the person just did: use notify. Something to settle before going on: use Alert.
 * @example
 * <NotificationList label="Notifications" onRead={() => {}} onReadAll={() => {}} items={[
 *   { id: '1', group: 'Today', who: { name: 'Robin Hale' }, text: <><strong>Robin Hale</strong> made an offer of 40 € for your lamp.</>, time: '3 min', unread: true, href: '/offers/1', action: <Button size="sm">Answer</Button> },
 *   { id: '2', group: 'Today', icon: <Truck />, text: 'Your parcel arrives tomorrow before noon.', time: '2 h', unread: true, href: '/orders/88' },
 *   { id: '3', group: 'This week', who: { name: 'Noa Weiss' }, text: <><strong>Noa Weiss</strong> answered your comment.</>, time: 'Mon', href: '/lessons/kelly' },
 * ]} />
 */
export function NotificationList({ label, items, onRead, onReadAll, loading, error, onRetry, empty }: {
  /** Title above. */
  label: string
  items: Notice[]
  /** Called with the id when one is opened. */
  onRead?: (id: string) => void
  onReadAll?: () => void
  loading?: boolean
  error?: string
  onRetry?: () => void
  empty?: { title: string; text?: string }
}) {
  const text = useText(), fresh = items.filter((i) => i.unread).length
  return (
    <section className="ds-notices" aria-label={label}>
      <header><h2 className="ds-title-4">{label}{fresh > 0 && <span className="ds-notices-count">{fresh}<span className="ds-sr"> {text.notRead}</span></span>}</h2>{onReadAll && fresh > 0 && <Button size="sm" variant="quiet" icon={<Check />} onClick={onReadAll}>{text.readAll}</Button>}</header>
      {error ? <Placeholder kind="error" title={text.failed} action={onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}>{error}</Placeholder>
        : loading ? <Skeleton lines={4} />
        : !items.length && <Placeholder kind="empty" title={empty?.title ?? text.noNotice}>{empty?.text}</Placeholder>}
      {!error && !loading && <ul className="ds-list-reset">
        {items.map((n, i) => {
          const inside = <>{n.text}{n.unread && <span className="ds-sr">, {text.notRead}</span>}</>
          return (
            <Fragment key={n.id}>
              {n.group && n.group !== items[i - 1]?.group && <li className="ds-notices-group">{n.group}</li>}
              <li className="ds-notice" data-unread={n.unread || undefined} data-press={n.href || onRead ? '' : undefined}>
                {n.who ? <Avatar name={n.who.name} src={n.who.src} decorative /> : <span className="ds-notice-icon" aria-hidden="true">{n.icon}</span>}
                <div className="ds-notice-words">{n.href ? <AppLink href={n.href} className="ds-notice-press" onClick={() => onRead?.(n.id)}>{inside}</AppLink> : onRead ? <button type="button" className="ds-notice-press" onClick={() => onRead(n.id)}>{inside}</button> : <p>{inside}</p>}<time>{n.time}</time></div>
                {n.action && <span className="ds-notice-action">{n.action}</span>}
              </li>
            </Fragment>
          )
        })}
      </ul>}
    </section>
  )
}
