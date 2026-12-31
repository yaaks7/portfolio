'use client'
import { Popover } from '@base-ui/react/popover'
import { SmilePlus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/actions/button'
import { usePortal, useText } from '../lib/text'

export type Reaction = { emoji: string; count: number; /** The user is one of them. */ mine?: boolean }
const CHOICES = ['👍', '❤️', '😂', '😮', '😢', '🙏']

/**
 * Small answers under a message or a post, with how many people gave each one.
 * @use Messages, comments, posts.
 * @avoid A note from one to five: use Rating. Keeping something for later: use ToggleButton.
 * @example
 * const [r, setR] = useState<Reaction[]>([{ emoji: '👍', count: 3, mine: true }, { emoji: '🙏', count: 1 }])
 * <Reactions items={r} onToggle={(emoji) => setR((l) => {
 *   const it = l.find((x) => x.emoji === emoji)
 *   if (!it) return [...l, { emoji, count: 1, mine: true }]
 *   return l.map((x) => (x === it ? { ...x, mine: !x.mine, count: x.count + (x.mine ? -1 : 1) } : x)).filter((x) => x.count > 0)
 * })} />
 */
export function Reactions({ items, onToggle, choices = CHOICES, addButton = true }: {
  items: Reaction[]
  /** Adds the answer of the user, or takes it back. Without it, people only read. */
  onToggle?: (emoji: string) => void
  /** What the button offers. About six. */
  choices?: string[]
  /** false when the button is somewhere else. */
  addButton?: boolean
}) {
  const text = useText()
  return (
    <div className="ds-reactions" role="group" aria-label={text.reactions}>
      {items.map((r) => <button key={r.emoji} type="button" className="ds-reaction" aria-pressed={!!r.mine} disabled={!onToggle} onClick={() => onToggle?.(r.emoji)}><span>{r.emoji}</span> {r.count}</button>)}
      {onToggle && addButton && <ReactionButton onPick={onToggle} choices={choices} />}
    </div>
  )
}

/** The button that opens the choices. MessageThread puts it next to each message. */
export function ReactionButton({ onPick, choices = CHOICES }: { onPick: (emoji: string) => void; choices?: string[] }) {
  const text = useText(), container = usePortal(), [open, setOpen] = useState(false)
  return (
    <Popover.Root open={open} onOpenChange={(v) => setOpen(v)}>
      <Popover.Trigger render={<Button size="sm" variant="quiet" icon={<SmilePlus />} aria-label={text.react} />} />
      <Popover.Portal container={container}>
        <Popover.Positioner className="ds-layer" side="top" sideOffset={6} collisionPadding={8}>
          <Popover.Popup className="ds-pop ds-emojis" aria-label={text.reactions}>{choices.map((e) => <button key={e} type="button" onClick={() => { setOpen(false); onPick(e) }}>{e}</button>)}</Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
