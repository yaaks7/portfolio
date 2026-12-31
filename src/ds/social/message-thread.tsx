'use client'
import { MoreHorizontal } from 'lucide-react'
import type { ReactNode } from 'react'
import { Conversation } from '../agent/conversation'
import { Button } from '../components/actions/button'
import { Menu, type MenuEntry } from '../components/actions/menu'
import { Avatar } from '../components/data/avatar'
import { Placeholder } from '../components/feedback/placeholder'
import { addDays, dayOf, formatDay, formatTime, minutesOf, today, type Moment } from '../lib/dates'
import { useLocale, useText } from '../lib/text'
import { ReactionButton, Reactions, type Reaction } from './reactions'

export type Person = { name: string; src?: string }
export type ChatMessage = {
  id: string
  /** Who wrote it. Leave it out for the user. */
  from?: Person
  /** Local time, such as 2027-03-14T09:30. */
  at: Moment
  text?: string
  /** A Picture, a VoiceMessage, a file, a product. Under the text when there is one. The bubble is its box: do not draw another one. */
  content?: ReactNode
  /** Something that happened, on a line of its own in the middle: "Robin accepted 40 €". Leave out the text and the content. In the locale of the app: write it with `useFormat`. */
  event?: string
  /** Of a message from the user. */
  state?: 'sending' | 'sent' | 'read' | 'failed'
  reactions?: Reaction[]
}

/**
 * Messages between people, by day, the latest at the bottom.
 * @use A private conversation, a group, a talk between a buyer and a seller. With MessageField in `footer`.
 * @avoid Talking with the agent: use Conversation. Remarks under a post: use Comments.
 * @example
 * <MessageThread height={460} label="Robin Hale" onRetry={() => {}} onReact={() => {}} typing={['Robin']} footer={<MessageField onSend={() => {}} onVoice={() => {}} onFiles={() => {}} />} messages={[
 *   { id: '1', from: { name: 'Robin Hale' }, at: '2027-03-13T18:02', text: 'Hello. Is the lamp still for sale?' },
 *   { id: '2', at: '2027-03-13T18:20', text: 'Yes. I can show it to you tomorrow.', state: 'read' },
 *   { id: '3', from: { name: 'Robin Hale' }, at: '2027-03-14T09:39', text: 'Perfect.', reactions: [{ emoji: '👍', count: 1, mine: true }] },
 *   { id: '4', from: { name: 'Robin Hale' }, at: '2027-03-14T09:40', content: <VoiceMessage src="/voice.mp3" seconds={9} levels={[.1, .5, .8, .4, .7, .9, .3, .1, .4, .8, .6, .9, .5, .2, .1, .6, .9, .7]} /> },
 *   { id: '6', at: '2027-03-14T09:40', event: 'Robin accepted 40 €' },
 *   { id: '5', at: '2027-03-14T09:41', text: 'At ten, in front of the station.', state: 'failed' },
 * ]} />
 */
export function MessageThread({ label, messages, footer, height = '100%', typing = [], onRetry, onReact, menu, onMore, loadingMore, loading, error, onReload, empty }: {
  /** Name of the person or of the group. */
  label: string
  /** The oldest first. */
  messages: ChatMessage[]
  /** A MessageField. What must stay in sight, such as an agreement and what to do next, is an Alert above it. */
  footer?: ReactNode
  height?: number | string
  /** First names of the people who are writing. */
  typing?: string[]
  /** Sends again a message that failed. */
  onRetry?: (id: string) => void
  /** Lets people answer with an emoji. */
  onReact?: (id: string, emoji: string) => void
  /** What can be done with a message: copy, delete, report. */
  menu?: (message: ChatMessage) => MenuEntry[]
  /** Loads older messages. Leave it out when the first one is there. */
  onMore?: () => void
  loadingMore?: boolean
  loading?: boolean
  error?: string
  onReload?: () => void
  empty?: { title: string; text?: string }
}) {
  const text = useText(), locale = useLocale(), group = new Set(messages.map((m) => m.from?.name).filter(Boolean)).size > 1, now = today()
  const near = (a?: ChatMessage, b?: ChatMessage) => !!a && !!b && !a.event && !b.event && a.from?.name === b.from?.name && dayOf(a.at) === dayOf(b.at) && Math.abs(minutesOf(b.at) - minutesOf(a.at)) < 5
  const day = (d: string) => (d === now ? text.today : d === addDays(now, -1) ? text.yesterday : formatDay(d, locale, { weekday: 'long', day: 'numeric', month: 'long' }))
  const lastMine = messages.filter((m) => !m.from && !m.event).pop()?.id
  return (
    <Conversation label={label} height={height} footer={footer} onMore={onMore} loadingMore={loadingMore}>
      <div className="ds-thread">
        {error ? <Placeholder kind="error" title={text.failed} action={onReload && <Button size="sm" onClick={onReload}>{text.retry}</Button>}>{error}</Placeholder>
          : loading ? <div className="ds-thread-wait" role="status"><span className="ds-sr">{text.loading}</span>{[46, 62, 38, 54, 30].map((w, i) => <span key={i} className="ds-skeleton" data-mine={i % 3 === 2 || undefined} style={{ width: `${w}%` }} />)}</div>
          : !messages.length && <Placeholder kind="empty" title={empty?.title ?? text.noMessage}>{empty?.text}</Placeholder>}
        {!error && !loading && messages.map((m, i) => {
          const before = messages[i - 1], follows = near(before, m), last = !near(m, messages[i + 1]), entries = menu?.(m)
          return (
            <div key={m.id} className="ds-thread-item">
              {(!before || dayOf(before.at) !== dayOf(m.at)) && <p className="ds-thread-day">{day(dayOf(m.at))}</p>}
              {m.event ? <p className="ds-thread-event">{m.event}, <time dateTime={m.at}>{formatTime(m.at, locale)}</time></p> : <article className="ds-chat-message" data-mine={!m.from || undefined} data-follows={follows || undefined} data-state={m.state}>
                {m.from && (last ? <Avatar name={m.from.name} src={m.from.src} size="sm" decorative /> : <span />)}
                <div className="ds-chat-body">
                  {m.from && group && !follows ? <p className="ds-chat-name">{m.from.name}</p> : <span className="ds-sr">{m.from?.name ?? text.you}</span>}
                  <div className="ds-chat-line">
                    <div className="ds-chat-bubble">{m.text && <p>{m.text}</p>}{m.content}</div>
                    {(onReact || !!entries?.length) && m.state !== 'failed' && m.state !== 'sending' && <div className="ds-chat-tools">{onReact && <ReactionButton onPick={(e) => onReact(m.id, e)} />}{!!entries?.length && <Menu trigger={<Button size="sm" variant="quiet" icon={<MoreHorizontal />} aria-label={text.more} />} items={entries} />}</div>}
                  </div>
                  {!!m.reactions?.length && <Reactions items={m.reactions} addButton={false} onToggle={onReact && ((e) => onReact(m.id, e))} />}
                  {m.state === 'failed' ? <p className="ds-chat-foot" data-bad="">{text.notSent}{onRetry && <>. <button type="button" className="ds-link" onClick={() => onRetry(m.id)}>{text.retry}</button></>}</p>
                    : last && <p className="ds-chat-foot"><time dateTime={m.at}>{formatTime(m.at, locale)}</time>{m.state === 'sending' ? `, ${text.sending}` : m.id === lastMine && m.state === 'read' ? `, ${text.read}` : ''}</p>}
                </div>
              </article>}
            </div>
          )
        })}
        <p className="ds-thread-typing" role="status">{typing.length > 0 && <><span className="ds-typing" aria-hidden="true"><i /><i /><i /></span>{text.isTyping(typing)}</>}</p>
      </div>
    </Conversation>
  )
}
