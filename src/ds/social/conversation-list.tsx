'use client'
import { BellOff } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Avatar } from '../components/data/avatar'
import { Placeholder } from '../components/feedback/placeholder'
import { AppLink, useText } from '../lib/text'

export type Talk = {
  id: string
  /** A person, a group, or the subject. */
  name: string
  /** Picture of the person. */
  src?: string
  /** Last message, as one line. */
  preview?: ReactNode
  /** As shown: "9:41", "Mon". `formatWhen` helps. */
  time?: string
  /** Messages not read yet. */
  unread?: number
  online?: boolean
  /** Someone is writing. Replaces the preview. */
  typing?: boolean
  muted?: boolean
  href?: string
}

/**
 * The conversations of a person, the latest first.
 * @use The first screen of a messaging app, or the left side next to a MessageThread.
 * @avoid Things the app tells: use NotificationList. Other lines with a picture: use List.
 * @example
 * <ConversationList label="Messages" current="robin" onOpen={() => {}} talks={[
 *   { id: 'robin', name: 'Robin Hale', preview: 'Is the lamp still for sale?', time: '9:41', unread: 2, online: true },
 *   { id: 'sam', name: 'Sam Okoro', time: '9:12', typing: true },
 *   { id: 'band', name: 'Thursday band', preview: 'Lee: I bring the small amp', time: 'Mon', muted: true },
 * ]} />
 */
export function ConversationList({ label, talks, current, onOpen, loading, error, onRetry, empty }: {
  /** Read by screen readers. */
  label: string
  talks: Talk[]
  /** Id of the open one. */
  current?: string
  /** Called with the id. With `href` on each one, it is not needed. */
  onOpen?: (id: string) => void
  loading?: boolean
  error?: string
  onRetry?: () => void
  empty?: { title: string; text?: string; action?: ReactNode }
}) {
  const text = useText()
  if (error) return <Placeholder kind="error" title={text.failed} action={onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}>{error}</Placeholder>
  if (loading) return <div className="ds-chats" role="status"><span className="ds-sr">{text.loading}</span>{[62, 48, 70, 54].map((w) => <div key={w} className="ds-chat" aria-hidden="true"><span className="ds-skeleton ds-chat-wait" /><span className="ds-chat-words"><span className="ds-skeleton" style={{ width: `${w - 20}%` }} /><span className="ds-skeleton" style={{ width: `${w}%` }} /></span></div>)}</div>
  if (!talks.length) return <Placeholder kind="empty" title={empty?.title ?? text.empty} action={empty?.action}>{empty?.text}</Placeholder>
  return (
    <ul className="ds-chats ds-list-reset" aria-label={label}>
      {talks.map((t) => {
        const on = t.id === current, name = <>{t.name}{!!t.unread && <span className="ds-sr">, {text.unread(t.unread)}</span>}{t.online && <span className="ds-sr">, {text.online}</span>}</>
        return (
          <li key={t.id} className="ds-chat" data-current={on || undefined} data-unread={!!t.unread || undefined}>
            <Avatar name={t.name} src={t.src} online={t.online} decorative />
            <div className="ds-chat-words">
              <div className="ds-chat-top">
                {t.href ? <AppLink className="ds-chat-press" href={t.href} aria-current={on || undefined} onClick={() => onOpen?.(t.id)}>{name}</AppLink> : <button type="button" className="ds-chat-press" aria-current={on || undefined} onClick={() => onOpen?.(t.id)}>{name}</button>}
                {t.muted && <BellOff size={14} role="img" aria-label={text.muted} />}
                {t.time && <time>{t.time}</time>}
              </div>
              <div className="ds-chat-last"><span className="ds-truncate" data-typing={t.typing || undefined}>{t.typing ? text.typing : t.preview}</span>{!!t.unread && <span className="ds-chat-count" aria-hidden="true">{t.unread > 99 ? '99+' : t.unread}</span>}</div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
