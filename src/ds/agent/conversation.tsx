'use client'
import { ArrowDown } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { IconButton } from '../components/actions/icon-button'
import { cx } from '../lib/cx'
import { useText } from '../lib/text'
import { AgentFace, type FaceState } from './agent-face'

/**
 * The messages, the latest at the bottom. It follows the new ones, and stops when the user scrolls up.
 * @use Around Message, with Composer in `footer`.
 * @avoid Messages between people: use MessageThread.
 * @example
 * <Conversation height={420} footer={<Composer onSend={() => {}} />}>
 *   <Message from="user">Move my lesson to tomorrow.</Message>
 *   <Message from="agent" name="Agent">Done. It is on Friday at 18:00, right after your run.</Message>
 * </Conversation>
 */
export function Conversation({ children, footer, height = '100%', label, onMore, loadingMore }: {
  /** Message elements, and what goes between them: Thinking, ToolCall, Approval. */
  children: ReactNode
  /** Usually the Composer. It stays in place while the messages scroll. */
  footer?: ReactNode
  height?: number | string
  /** Read aloud. "Conversation" without it. */
  label?: string
  /** Loads older messages. Leave it out when the first one is there. */
  onMore?: () => void
  loadingMore?: boolean
}) {
  const text = useText(), view = useRef<HTMLDivElement>(null), inside = useRef<HTMLDivElement>(null), stuck = useRef(true), [away, setAway] = useState(false), asked = useRef(0), size = useRef('')
  const measure = (v: HTMLElement) => `${v.scrollHeight}/${v.clientHeight}`
  const down = (behavior: ScrollBehavior = 'auto') => view.current?.scrollTo({ top: view.current.scrollHeight, behavior })
  useEffect(() => {
    if (!inside.current) return
    const ro = new ResizeObserver(() => {
      const v = view.current
      // Older messages arrive above: what was being read stays where it is.
      if (v && asked.current && v.scrollHeight > asked.current) { v.scrollTop += v.scrollHeight - asked.current; asked.current = 0 } else if (stuck.current) down()
      if (v) size.current = measure(v)
    })
    // The view shrinks when the footer grows.
    ro.observe(inside.current); ro.observe(view.current!); return () => ro.disconnect()
  }, [])
  const scroll = () => { const v = view.current!
    // The browser moved it because something grew or went away, not the person.
    if (stuck.current && size.current !== measure(v)) return
    stuck.current = v.scrollHeight - v.scrollTop - v.clientHeight < 48; setAway(!stuck.current)
  }
  return (
    <div className="ds-talk" style={{ height }}>
      <div ref={view} className="ds-talk-view" role="log" aria-label={label ?? text.conversation} tabIndex={0} onScroll={scroll}><div ref={inside} className="ds-talk-in">{onMore && <div className="ds-talk-more"><Button size="sm" variant="quiet" loading={loadingMore} onClick={() => { asked.current = view.current?.scrollHeight ?? 0; stuck.current = false; onMore() }}>{text.olderMessages}</Button></div>}{children}</div></div>
      {away && <div className="ds-talk-down"><IconButton size="sm" variant="secondary" label={text.newMessages} icon={<ArrowDown />} onClick={() => { stuck.current = true; down('smooth') }} /></div>}
      {footer && <div className="ds-talk-foot">{footer}</div>}
    </div>
  )
}

/**
 * One message of a conversation with the agent.
 * @use Inside Conversation. For a text written in Markdown, put a RichText in it.
 * @avoid A notice from the agent on a page: use AgentNote.
 * @example
 * <Message from="user">How much should I stake tomorrow?</Message>
 * <Message from="agent" name="Agent" actions={<CopyButton value="Two shares" iconOnly />}>Two shares. A third one would put you over your 5% limit.</Message>
 * <Message from="agent" name="Agent" state="error">I lost the connection to your calendar. Nothing was changed.</Message>
 */
export function Message({ from, name, state, writing, time, actions, children, className }: {
  from: 'user' | 'agent'
  /** Name of the agent. Needed when it speaks. */
  name?: string
  /** Face of the agent on this message. Leave it out once the message is finished. */
  state?: FaceState
  /** The text is still coming: a cursor blinks at the end. */
  writing?: boolean
  time?: string
  /** Under the message: copy, try again. */
  actions?: ReactNode
  children: ReactNode
  className?: string
}) {
  const text = useText()
  return (
    <article className={cx('ds-message', className)} data-from={from} data-writing={writing || undefined} aria-busy={writing || undefined}>
      {from === 'agent' ? <AgentFace name={name ?? 'Agent'} size={32} state={state ?? (writing ? 'speaking' : 'idle')} /> : <span className="ds-sr">{text.you}</span>}
      <div className="ds-message-body">
        <div className="ds-message-text">{children}</div>
        {(actions || time) && <div className="ds-message-foot">{actions}{time && <time>{time}</time>}</div>}
      </div>
    </article>
  )
}
