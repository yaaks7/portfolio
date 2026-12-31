'use client'
import { MoreHorizontal } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Menu, type MenuEntry } from '../components/actions/menu'
import { Avatar } from '../components/data/avatar'
import { Badge } from '../components/data/badge'
import { Placeholder } from '../components/feedback/placeholder'
import { TextArea } from '../components/forms/text-field'
import { useText } from '../lib/text'
import type { Person } from './message-thread'
import { Reactions, type Reaction } from './reactions'

export type Comment = {
  id: string
  who: Person
  /** As shown: "2 h", "Monday". `timeAgo` helps. */
  time: string
  text: ReactNode
  /** Next to the name: Author, Seller. */
  badge?: string
  reactions?: Reaction[]
  /** One level only. */
  replies?: Comment[]
}

/**
 * What people say about one thing, with their answers.
 * @use Under an article, a lesson, a product, a task.
 * @avoid A talk between people who know each other: use MessageThread. A note with stars: put Stars in the text.
 * @example
 * <Comments label="Comments" onAdd={() => {}} onReact={() => {}} comments={[
 *   { id: '1', who: { name: 'Noa Weiss' }, time: '2 h', text: 'The part about half stakes finally made it click.', reactions: [{ emoji: '👍', count: 4 }], replies: [{ id: '2', who: { name: 'Robin Hale' }, time: '1 h', badge: 'Author', text: 'Good. The next lesson starts from there.' }] },
 *   { id: '3', who: { name: 'Lee Tran' }, time: 'Monday', text: 'Is there a version without the maths?' },
 * ]} />
 */
export function Comments({ label, hideLabel, comments, onAdd, onReact, menu, count, empty }: {
  /** Title above, with the number of comments, answers not counted. */
  label: string
  /** When a Section around it already has the title: `<Section title="Reviews" action={<Stars value={4.6} count={38} />}>`. */
  hideLabel?: boolean
  comments: Comment[]
  /** Called with the text, and the id of the comment it answers. Without it, people only read. */
  onAdd?: (text: string, to?: string) => void
  onReact?: (id: string, emoji: string) => void
  /** Edit, delete, report. */
  menu?: (comment: Comment) => MenuEntry[]
  /** The total, when only some are loaded. */
  count?: number
  empty?: { title: string; text?: string }
}) {
  const text = useText(), [to, setTo] = useState<string>(), back = useRef<HTMLElement | null>(null)
  const close = () => { setTo(undefined); back.current?.focus() }
  const one = (c: Comment, root: string) => (
    <>
      <Avatar name={c.who.name} src={c.who.src} size="sm" decorative />
      <div className="ds-comment-body">
        <p className="ds-comment-top"><strong>{c.who.name}</strong>{c.badge && <Badge>{c.badge}</Badge>}<time>{c.time}</time></p>
        <div className="ds-comment-text">{c.text}</div>
        {(onAdd || onReact || c.reactions?.length || menu) && <div className="ds-comment-foot">
          {(onReact || !!c.reactions?.length) && <Reactions items={c.reactions ?? []} onToggle={onReact && ((e) => onReact(c.id, e))} />}
          {onAdd && <Button size="sm" variant="quiet" aria-label={`${text.reply}, ${c.who.name}`} onClick={(e) => { back.current = e.currentTarget; setTo(root) }}>{text.reply}</Button>}
          {!!menu?.(c).length && <Menu trigger={<Button size="sm" variant="quiet" icon={<MoreHorizontal />} aria-label={text.more} />} items={menu(c)} />}
        </div>}
      </div>
    </>
  )
  const total = count ?? comments.length
  return (
    <section className="ds-comments" aria-label={label}>
      {!hideLabel && <h2 className="ds-title-4">{label} <span>{total}</span></h2>}
      {onAdd && <Write label={text.addComment} onSend={(t) => onAdd(t)} />}
      {!comments.length && <Placeholder kind="empty" title={empty?.title ?? text.noComment}>{empty?.text}</Placeholder>}
      <ul className="ds-list-reset">
        {comments.map((c) => (
          <li key={c.id} className="ds-comment">
            {one(c, c.id)}
            {(!!c.replies?.length || to === c.id) && <div className="ds-comment-replies">
              {!!c.replies?.length && <ul className="ds-list-reset">{c.replies.map((r) => <li key={r.id} className="ds-comment">{one(r, c.id)}</li>)}</ul>}
              {to === c.id && onAdd && <Write now label={`${text.reply}, ${c.who.name}`} onSend={(t) => { onAdd(t, c.id); close() }} onCancel={close} />}
            </div>}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Write({ label, onSend, onCancel, now }: { label: string; onSend: (text: string) => void; onCancel?: () => void; now?: boolean }) {
  const text = useText(), [value, setValue] = useState('')
  return (
    <form className="ds-comment-write" onSubmit={(e) => { e.preventDefault(); if (!value.trim()) return; onSend(value.trim()); setValue('') }} onKeyDown={(e) => { if (e.key === 'Escape' && onCancel) { e.stopPropagation(); onCancel() } }}>
      <TextArea label={label} value={value} onChange={(e) => setValue(e.target.value)} rows={2} autoFocus={now} />
      <div>{onCancel && <Button size="sm" variant="quiet" onClick={onCancel}>{text.cancel}</Button>}<Button size="sm" type="submit" disabled={!value.trim()}>{text.send}</Button></div>
    </form>
  )
}
