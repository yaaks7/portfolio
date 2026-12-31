'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Placeholder } from '../components/feedback/placeholder'
import { useText } from '../lib/text'

export type Flashcard = { id: string; front: ReactNode; back: ReactNode }
export type Grade = 'again' | 'good' | 'easy'
const GRADES: Grade[] = ['again', 'good', 'easy']

/**
 * Cards to remember: a question, then its answer, then how it went. It shows the cards you give, in their order: choose those of today yourself.
 * @use Words, formulas, facts to review every day. "Again" puts the card back at the end.
 * @avoid Ready answers to choose from: use Quiz. A deck to look at: use Carousel.
 * @example
 * <Flashcards label="Review" cards={[
 *   { id: 'kelly', front: 'The best share of your capital to stake?', back: <Formula tex="f^* = p - \frac{1-p}{b}" /> },
 *   { id: 'half', front: 'Why do people stake half of Kelly?', back: 'Three quarters of the growth, for half of the swings.' },
 * ]} />
 */
export function Flashcards({ label, cards, onGrade, onEnd, empty }: {
  /** Read by screen readers. */
  label: string
  cards: Flashcard[]
  /** Tells how each card went, so that the app plans the next review. A card graded `again` comes back and is graded once more: the last grade counts. "Start again", at the end, is only practice and does not call it. */
  onGrade?: (id: string, grade: Grade) => void
  /** The last card is done. */
  onEnd?: () => void
  /** Said when there is no card. */
  empty?: { title: string; text?: string; action?: ReactNode }
}) {
  const text = useText(), [queue, setQueue] = useState(() => cards.map((c) => c.id)), [open, setOpen] = useState(false), box = useRef<HTMLDivElement>(null), used = useRef(false), [practice, setPractice] = useState(false)
  const card = cards.find((c) => c.id === queue[0]), left = new Set(queue).size
  useEffect(() => { if (used.current) box.current?.focus({ preventScroll: true }) }, [queue, open])
  const flip = () => { used.current = true; setOpen(true) }
  const grade = (g: Grade) => { if (!card) return; used.current = true; if (!practice) onGrade?.(card.id, g); const next = g === 'again' ? [...queue.slice(1), card.id] : queue.slice(1); setOpen(false); setQueue(next); if (!next.length && !practice) onEnd?.() }
  if (!cards.length) return <Placeholder kind="empty" title={empty?.title ?? text.noCard} action={empty?.action}>{empty?.text}</Placeholder>
  if (!card) return (
    <section className="ds-cards" aria-label={label}><div ref={box} tabIndex={-1} className="ds-card-face"><p className="ds-title-3">{text.cardsDone(cards.length)}</p></div><div className="ds-card-actions"><Button onClick={() => { setPractice(true); setQueue(cards.map((c) => c.id)) }}>{text.reset}</Button></div></section>
  )
  return (
    <section className="ds-cards" aria-label={label} onKeyDown={(e) => {
      if ((e.target as HTMLElement).closest('button, a, input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return
      if (!open && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); flip() }
      const g = GRADES[Number(e.key) - 1]
      if (open && g) { e.preventDefault(); grade(g) }
    }}>
      <p className="ds-quiz-at">{text.cardsLeft(left)}</p>
      <div ref={box} key={card.id + queue.length} tabIndex={-1} className="ds-card-face"><div className="ds-card-front">{card.front}</div>{open && <div className="ds-card-back">{card.back}</div>}</div>
      <div className="ds-card-actions">
        {open ? GRADES.map((g, i) => <Button key={g} variant={g === 'good' ? 'primary' : 'secondary'} onClick={() => grade(g)} aria-keyshortcuts={String(i + 1)}>{text.grades[g]}</Button>) : <Button variant="primary" onClick={flip}>{text.showAnswer}</Button>}
      </div>
      {open && <p className="ds-card-keys">{text.cardKeys}</p>}
    </section>
  )
}
