'use client'
import { Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Badge } from '../components/data/badge'
import { ListItem } from '../components/data/list'
import { Checkbox } from '../components/forms/choices'
import { daysBetween, formatDay, today, type Day } from '../lib/dates'
import { useLocale, useText } from '../lib/text'

export type Task = {
  id: string
  title: string
  done?: boolean
  /** Last day to do it. In the past, it turns to the alert color. */
  due?: Day
  /** A detail under the title: a project, a place. */
  text?: ReactNode
}

/**
 * Things to do, with a box to tick. What is done goes at the bottom, folded.
 * @use Tasks of a day, a project or a lesson.
 * @avoid Several answers in a form: use CheckboxGroup. Work that goes through several states: use Kanban.
 * @example
 * const [tasks, setTasks] = useState<Task[]>([
 *   { id: 'a', title: 'Send the report', text: 'Course', due: '2026-03-02' },
 *   { id: 'b', title: 'Read the chapter on ruin', text: '12 minutes', due: '2099-03-20' },
 *   { id: 'c', title: 'Buy a new notebook' },
 *   { id: 'd', title: 'Call the bank', done: true },
 * ])
 * <TaskList label="Today" tasks={tasks} onToggle={(id, done) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done } : t)))} onAdd={(title) => setTasks([...tasks, { id: title, title }])} />
 */
export function TaskList({ label, tasks, onToggle, onAdd, onOpen, action, empty, disabled }: {
  /** Read by screen readers. */
  label: string
  tasks: Task[]
  onToggle: (id: string, done: boolean) => void
  /** Adds a line at the bottom to write a new task. Enter saves it. */
  onAdd?: (title: string) => void
  /** Pressing the title. */
  onOpen?: (task: Task) => void
  /** A small button or a Menu at the end of each line. */
  action?: (task: Task) => ReactNode
  /** Said when there is nothing left to do. */
  empty?: ReactNode
  disabled?: boolean
}) {
  const text = useText(), locale = useLocale(), [show, setShow] = useState(false), [draft, setDraft] = useState('')
  // A task ticked just now stays in place, so that nothing moves under the finger and a mistake is easy to undo.
  const [fresh, setFresh] = useState<string[]>([])
  const open = tasks.filter((t) => !t.done || fresh.includes(t.id)), done = tasks.filter((t) => t.done && !fresh.includes(t.id))
  const due = (t: Task) => {
    if (!t.due) return undefined
    const n = daysBetween(today(), t.due), day = n === 0 ? text.today : n === 1 ? text.tomorrow : n === -1 ? text.yesterday : n > 0 && n < 7 ? formatDay(t.due, locale, { weekday: 'long' }) : formatDay(t.due, locale, { month: 'short', day: 'numeric', ...(t.due.slice(0, 4) !== today().slice(0, 4) && { year: 'numeric' }) })
    return n < 0 && !t.done ? <Badge tone="alert">{text.late}, {n === -1 ? day.toLowerCase() : day}</Badge> : day
  }
  const line = (t: Task) => (
    <ListItem key={t.id} title={<span className="ds-task-title" data-done={t.done || undefined}>{t.title}</span>} text={t.text} aside={due(t)} action={action?.(t)} onClick={onOpen && (() => onOpen(t))}
      lead={<Checkbox className="ds-task-check" hideLabel label={t.title} checked={!!t.done} disabled={disabled} onChange={(v) => { if (v) setFresh([...fresh, t.id]); onToggle(t.id, v) }} />} />
  )
  const save = () => { const title = draft.trim(); if (title) { onAdd?.(title); setDraft('') } }
  return (
    <div className="ds-tasks">
      {open.length > 0 ? <ul className="ds-list ds-list-reset" aria-label={label}>{open.map(line)}</ul> : <p className="ds-tasks-empty">{empty ?? text.empty}</p>}
      {onAdd && !disabled && (
        <form className="ds-task-add" onSubmit={(e) => { e.preventDefault(); save() }}>
          <Plus aria-hidden="true" /><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={text.addTask} aria-label={`${text.addTask}, ${label}`} enterKeyHint="done" autoComplete="off" />
          {draft.trim() && <button type="submit" className="ds-btn" data-variant="quiet" data-size="sm"><span className="ds-btn-label">{text.add}</span></button>}
        </form>
      )}
      {done.length > 0 && <><button type="button" className="ds-tasks-more" aria-expanded={show} onClick={() => setShow(!show)}>{show ? text.hide : text.show} {text.nDone(done.length)}</button>{show && <ul className="ds-list ds-list-reset" aria-label={`${label}, ${text.nDone(done.length)}`}>{done.map(line)}</ul>}</>}
    </div>
  )
}
