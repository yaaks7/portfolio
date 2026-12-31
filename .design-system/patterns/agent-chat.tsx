'use client'
// Conversation with an agent. The talk takes the window, past talks sit beside it, and the agent asks before it acts.
import { History, Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { AppShell, Button, CopyButton, Drawer, IconButton, List, ListItem, type NavItem } from '@/ds'
import { AgentFace, Approval, Composer, Conversation, Message, Sources, Suggestions, Thinking, ToolCall } from '@/ds/agent'
import { RichText } from '@/ds/text'

export type Turn = { id: number; from: 'user' | 'agent'; text: string; extra?: ReactNode; failed?: boolean }

/** `ask` sends the message and gives the answer. When it throws, the talk says so and offers to try again. */
export function AgentChat({ pages, start = [], ask }: { pages: NavItem[]; start?: Turn[]; ask: (message: string) => Promise<string> }) {
  const [turns, setTurns] = useState(start), [busy, setBusy] = useState(false), [draft, setDraft] = useState(''), [past, setPast] = useState(false)
  const add = (t: Omit<Turn, 'id'>) => setTurns((all) => [...all, { ...t, id: Date.now() + all.length }])
  const answer = async (message: string) => {
    setBusy(true)
    try { add({ from: 'agent', text: await ask(message) }) } catch { add({ from: 'agent', text: 'I lost the connection. Nothing was changed.', failed: true }) } finally { setBusy(false) }
  }
  const send = (message: string) => { add({ from: 'user', text: message }); void answer(message) }
  const again = () => { const last = turns.filter((t) => t.from === 'user').pop(); setTurns((all) => all.slice(0, -1)); if (last) void answer(last.text) }
  const fresh = () => { setTurns([]); setPast(false) }
  const talks = <List label="Past conversations">{PAST.map((p) => <ListItem key={p.title} title={p.title} text={p.when} current={p.title === PAST[0].title && turns.length > 0} onClick={() => setPast(false)} />)}</List>
  return (
    <AppShell brand="Lumen" items={pages} current="/agent" width="full" fill>
      <div className="grid grid-rows-[minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside aria-label="Past conversations" className="hidden content-start gap-4 overflow-y-auto border-r border-line p-5 lg:grid"><Button icon={<Plus />} onClick={fresh}>New conversation</Button>{talks}</aside>
        <section aria-label="Agent" className="flex min-h-0 min-w-0 flex-col">
          <h1 className="ds-sr">Agent</h1>
          <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-2.5 lg:hidden">
            <p className="ds-title-4" aria-hidden="true">Agent</p>
            <div className="flex gap-2"><IconButton variant="quiet" label="Past conversations" icon={<History />} onClick={() => setPast(true)} /><IconButton variant="quiet" label="New conversation" icon={<Plus />} onClick={fresh} /></div>
          </header>
          <div className="mx-auto min-h-0 w-full max-w-[760px] flex-1 px-5 pb-4 sm:pb-6">
            <Conversation footer={<Composer value={draft} onChange={setDraft} onSend={send} busy={busy} onStop={() => setBusy(false)} onSpeak={() => {}} onFiles={() => {}} placeholder="Write to the agent" />}>
              {!turns.length && (
                <div className="grid justify-items-center gap-6 py-10 text-center">
                  <AgentFace name="Agent" size={220} />
                  <h2 className="ds-title-2">What are we doing today?</h2>
                  <Suggestions items={['Plan my week', 'What did I miss yesterday?', 'Quiz me on variance']} onPick={send} />
                </div>
              )}
              {turns.map((t) => t.from === 'user' ? <Message key={t.id} from="user">{t.text}</Message> : (
                <Message key={t.id} from="agent" name="Agent" state={t.failed ? 'error' : undefined} actions={t.failed ? <Button size="sm" onClick={again}>Try again</Button> : <CopyButton value={t.text} iconOnly />}>
                  <RichText>{t.text}</RichText>{t.extra}
                </Message>
              ))}
              {busy && <Thinking active steps={['Read your calendar']} />}
            </Conversation>
          </div>
        </section>
      </div>
      <Drawer open={past} onOpenChange={setPast} title="Past conversations">{talks}</Drawer>
    </AppShell>
  )
}

// Replace everything below with your data.
const PAST = [{ title: 'Move the lesson', when: 'Today, 9:41' }, { title: 'Budget for the trip', when: 'Yesterday' }, { title: 'A plan for the exam', when: 'Monday' }, { title: 'Dinner for six', when: '2 December' }]
function Ask() {
  const [answer, setAnswer] = useState<'allowed' | 'denied'>()
  return <Approval title="Send this message to the teacher?" allow="Send it" answer={answer} onAllow={() => setAnswer('allowed')} onDeny={() => setAnswer('denied')}>Hello, could we move the lesson from Thursday to Friday at 18:00?</Approval>
}
export const SAMPLE: Turn[] = [
  { id: 1, from: 'user', text: 'Thursday is full. Can the lesson move?' },
  {
    id: 2, from: 'agent', text: 'Friday at **18:00** is free, right after your run. Saturday morning works too, but you planned to sleep.\n\nThe teacher has to agree. I can ask.',
    extra: <div className="mt-4 grid gap-4"><ToolCall name="Search the calendar" state="done" input="Thursday to Saturday" output="Two free places." /><Sources items={[{ title: 'Your calendar', from: 'this week', href: '/calendar' }, { title: 'Lesson notes', from: 'last Thursday', href: '/notes' }]} /><Ask /></div>,
  },
]
