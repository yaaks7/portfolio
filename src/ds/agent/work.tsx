'use client'
import { Collapsible } from '@base-ui/react/collapsible'
import { Check, ChevronRight, CircleAlert, Hand, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../components/actions/button'
import { Loader } from '../components/feedback/loader'
import { AppLink, useText } from '../lib/text'

const Head = ({ mark, children, aside, plain }: { mark: ReactNode; children: ReactNode; aside?: ReactNode; plain?: boolean }) => {
  const inside = <><span className="ds-work-mark" aria-hidden="true">{mark}</span><span className="ds-work-name">{children}</span>{aside && <span className="ds-work-aside">{aside}</span>}</>
  return plain ? <div className="ds-work-head">{inside}</div> : <Collapsible.Trigger className="ds-work-head">{inside}<ChevronRight className="ds-work-arrow" aria-hidden="true" /></Collapsible.Trigger>
}

/**
 * What the agent is doing before it answers.
 * @use While it works for more than two seconds. Once finished it stays, closed, for people who want to check.
 * @avoid One call to a tool that matters by itself: use ToolCall.
 * @example
 * <Thinking active steps={['Read your calendar', 'Compare with last week']} />
 * <Thinking seconds={8} steps={['Read your calendar', 'Compared with last week', 'Found a free slot']} />
 */
export function Thinking({ active, seconds, steps = [], defaultOpen }: {
  /** It is still working. */
  active?: boolean
  /** How long it took. */
  seconds?: number
  /** What it did, in the words of the user, the latest at the end. */
  steps?: string[]
  defaultOpen?: boolean
}) {
  const text = useText(), last = steps.length - 1
  const name = active ? (steps[last] ?? text.working) : `${text.thought}${seconds === undefined ? '' : `, ${seconds} s`}`
  return (
    <Collapsible.Root className="ds-work" defaultOpen={defaultOpen} data-active={active || undefined}>
      <Head plain={!steps.length} mark={active ? <Loader size={14} /> : <Check />} aside={steps.length > 1 && !active ? text.steps(steps.length) : undefined}><span role="status">{name}</span></Head>
      {steps.length > 0 && <Collapsible.Panel className="ds-work-panel"><ol className="ds-list-reset ds-work-steps">{steps.map((s, i) => <li key={i} aria-current={active && i === last ? 'step' : undefined}>{s}</li>)}</ol></Collapsible.Panel>}
    </Collapsible.Root>
  )
}

/**
 * One tool used by the agent, with what it sent and what it received.
 * @use A call that changes something or that people may want to check: a search, an email, a file.
 * @avoid Every small call: group them in Thinking.
 * @example
 * <ToolCall name="Search the calendar" state="running" />
 * <ToolCall name="Create an event" state="done" input="Lesson, Friday 18:00, 45 minutes" output="Created. No conflict." />
 * <ToolCall name="Send an email" state="failed" output="The address does not exist." />
 */
export function ToolCall({ name, state, input, output, defaultOpen }: {
  /** The action in plain words, not the name of the function. */
  name: string
  state: 'running' | 'done' | 'failed' | 'stopped'
  input?: ReactNode
  output?: ReactNode
  defaultOpen?: boolean
}) {
  const text = useText(), word = { running: text.working, done: text.finished, failed: text.failed_, stopped: text.stopped }[state]
  return (
    <Collapsible.Root className="ds-work ds-tool" defaultOpen={defaultOpen ?? state === 'failed'} data-state={state}>
      <Head plain={!input && !output} mark={{ running: <Loader size={14} />, done: <Check />, failed: <CircleAlert />, stopped: <X /> }[state]} aside={<span role="status">{word}</span>}>{name}</Head>
      {(input || output) && <Collapsible.Panel className="ds-work-panel"><dl className="ds-kv" data-stacked>{input && <div><dt>{text.input}</dt><dd>{input}</dd></div>}{output && <div><dt>{text.output}</dt><dd>{output}</dd></div>}</dl></Collapsible.Panel>}
    </Collapsible.Root>
  )
}

/**
 * The agent asks before it acts.
 * @use Anything that spends money, sends something to someone, or cannot be undone. And anything at all when the user wants to say yes first.
 * @avoid A question of the app itself: use ConfirmDialog. A choice without consequence: let the agent decide and say it.
 * @example
 * <Approval title="Send this email to the landlord?" onAllow={() => {}} onDeny={() => {}} allow="Send it">
 *   Hello, the heating stopped again this morning. Could someone come before Friday?
 * </Approval>
 * <Approval title="Book the 18:00 class for €14?" answer="allowed" />
 */
export function Approval({ title, children, allow, deny, onAllow, onDeny, busy, answer, said }: {
  /** The action as a question, with the amount or the person in it. */
  title: string
  /** Exactly what will be sent or changed. */
  children?: ReactNode
  /** Names the action: "Send it", "Pay €14". */
  allow?: string
  deny?: string
  onAllow?: () => void
  onDeny?: () => void
  busy?: boolean
  /** The user has answered. The buttons go, the answer stays. */
  answer?: 'allowed' | 'denied'
  /** In place of "Allowed" and "Not allowed", when the question was not a permission: "Moved", "Left as it was", "No longer needed". */
  said?: string
}) {
  const text = useText()
  return (
    <section className="ds-approval" data-answer={answer} aria-label={title}>
      <p className="ds-approval-title">{answer === 'allowed' ? <Check aria-hidden="true" /> : answer === 'denied' ? <X aria-hidden="true" /> : <Hand aria-hidden="true" />}<span>{title}</span></p>
      {children && <div className="ds-approval-body">{children}</div>}
      {answer ? <p className="ds-approval-answer">{said ? said : answer === 'allowed' ? text.allowed : text.denied}</p> : <div className="ds-approval-foot"><Button variant="primary" loading={busy} onClick={onAllow}>{allow ?? text.allow}</Button><Button disabled={busy} onClick={onDeny}>{deny ?? text.deny}</Button></div>}
    </section>
  )
}

/**
 * Where an answer comes from.
 * @use Under every answer that states facts found somewhere.
 * @avoid Links the agent only suggests: put them in the text.
 * @example
 * <Sources items={[{ title: 'Kelly criterion', from: 'Course, lesson 4', href: '/kelly' }, { title: 'Your trades in March', from: 'Journal', href: '/journal' }]} />
 */
export function Sources({ items }: {
  items: {
    title: string
    /** The site, the file, the date. */
    from?: string
    href: string
  }[]
}) {
  const text = useText()
  return (
    <div className="ds-sources"><p>{text.sources}</p>
      <ol className="ds-list-reset">{items.map((s, i) => <li key={i}><AppLink href={s.href} {...(/^https?:/.test(s.href) && { target: '_blank', rel: 'noreferrer' })}><span className="ds-sources-n">{i + 1}</span><span className="ds-truncate">{s.title}</span>{s.from && <small>{s.from}</small>}</AppLink></li>)}</ol>
    </div>
  )
}
