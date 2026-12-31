'use client'
// Home with an agent. Its face is the subject: it says one thing about the day, then the day itself.
import { BookOpen, ListTodo, Plus, Sun, Wallet } from 'lucide-react'
import { useState } from 'react'
import { AccountMenu, AppShell, Button, Cell, Checkbox, Frame, Link, List, ListItem, PageHeader, Row, Stat, Timeline, money, notify } from '@/ds'
import { AgentFace, Composer, Suggestions } from '@/ds/agent'
import { BarChart, SeriesChart } from '@/ds/charts'

const PAGES = [{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo />, count: 3 }, { href: '/courses', label: 'Learning', icon: <BookOpen /> }, { href: '/money', label: 'Money', icon: <Wallet /> }]
const euros = (v: number) => money(v, { currency: 'EUR', digits: 0 })
const hours = (v: number) => `${Math.floor(v)} h ${String(Math.round((v % 1) * 60)).padStart(2, '0')}`

/** The face is the only light of the screen, so the charts stay plain. */
export function AgentHome() {
  const [done, setDone] = useState(['plants']), [ask, setAsk] = useState(''), left = TASKS.length - done.length
  return (
    <AppShell brand="Lumen" items={PAGES} current="/" account={<AccountMenu compact name="Robin Hale" items={[{ label: 'Settings', href: '/settings' }, 'separator', { label: 'Sign out' }]} />}>
      <PageHeader title="Thursday" text={left ? `${left} ${left === 1 ? 'task' : 'tasks'} left, and a free evening.` : 'Everything is done.'} actions={<Button variant="primary" icon={<Plus />}>New task</Button>} />
      <Frame>
        <Row cols="minmax(0,1.5fr) minmax(0,1fr)">
          <Cell aria-label="Agent" className="grid content-center justify-items-center gap-6 text-center">
            <AgentFace name="Agent" size={220} values={SLEEP} labels={DAYS} />
            <div className="grid gap-2">
              <h2 className="ds-title-2">You slept 7 h 48</h2>
              <p className="text-muted">Your best night since last Friday. Keep the lesson for this morning.</p>
            </div>
            <div className="grid w-full max-w-form justify-items-center gap-3 text-left">
              <Suggestions center items={['Plan my evening', 'What can wait?']} onPick={setAsk} />
              <div className="w-full"><Composer placeholder="Ask about your day" value={ask} onChange={setAsk} onSend={() => notify({ title: 'Question sent' })} onSpeak={() => {}} /></div>
            </div>
          </Cell>
          <Cell aria-label="Today" className="grid content-start gap-5">
            <h2 className="ds-title-4">Today</h2>
            <Timeline items={[
              { time: '07:30', title: 'Run', text: '5.2 km in 28 minutes', state: 'done' },
              { time: '09:00', title: 'Lesson, variance', text: '40 minutes left', state: 'current' },
              { time: '12:30', title: 'Lunch at the market', state: 'todo' },
              { time: '14:00', title: 'Work on the report', text: 'Two hours, no meeting', state: 'todo' },
              { time: '17:30', title: 'Train tickets', text: 'The price goes up tonight', state: 'alert' },
            ]} />
          </Cell>
        </Row>
        <Row cols="repeat(4, minmax(0, 1fr))" phone={2}>
          <Cell tone="strong"><Stat label="Steps" value="6,840" note="goal 8,000" /></Cell>
          <Cell tone="strong"><Stat label="Water" value="1.2 L" note="goal 2 L" /></Cell>
          <Cell tone="strong"><Stat label="Reading" value="18 days" note="in a row" /></Cell>
          <Cell tone="strong"><Stat label="Left this month" value={euros(412)} note="9 days to go" /></Cell>
        </Row>
        <Row cols="minmax(0,1fr) minmax(0,1fr)">
          <Cell aria-label="Sleep"><SeriesChart label="Sleep, last 7 nights" height={250} x={DAYS} series={[{ name: 'Sleep', values: SLEEP }]} goal={{ value: 7.5, label: 'Goal' }} format={hours} formatTick={(v) => `${v} h`} /></Cell>
          <Cell aria-label="Tasks" className="grid content-start gap-2">
            <h2 className="ds-title-4">Tasks</h2>
            <List label="Tasks">
              {TASKS.map((t) => <ListItem key={t.id} title={done.includes(t.id) ? <s className="text-muted">{t.title}</s> : t.title} text={t.text} lead={<Checkbox hideLabel label={t.title} checked={done.includes(t.id)} onChange={(on) => setDone((d) => (on ? [...d, t.id] : d.filter((x) => x !== t.id)))} />} />)}
            </List>
          </Cell>
        </Row>
        <Row cols="minmax(0,1fr) minmax(0,1fr)">
          <Cell aria-label="Spending"><BarChart across label="Spent this month" highlight="Eating out" format={euros} data={[{ label: 'Groceries', value: 214 }, { label: 'Eating out', value: 186 }, { label: 'Transport', value: 74 }, { label: 'Books', value: 31 }]} /></Cell>
          <Cell aria-label="Learning" className="grid content-start gap-2">
            <h2 className="ds-title-4">Learning</h2>
            <List label="Courses">
              <ListItem title="Probability" text="Next: variance" aside="5 of 12" href="/courses/probability" arrow />
              <ListItem title="Italian" text="Next: ordering food" aside="31 of 40" href="/courses/italian" arrow />
              <ListItem title="Drums" text="Not opened for 9 days" aside="3 of 20" href="/courses/drums" arrow />
            </List>
            <p className="pt-2"><Link href="/courses">All courses</Link></p>
          </Cell>
        </Row>
      </Frame>
    </AppShell>
  )
}

// Replace everything below with your data.
const DAYS = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu']
const SLEEP = [7.4, 6.2, 6.4, 6.1, 6.6, 7.6, 7.8]
const TASKS = [
  { id: 'rent', title: 'Send the rent receipt', text: 'Before 18:00' },
  { id: 'dentist', title: 'Call the dentist', text: 'Open until 17:00' },
  { id: 'chapter', title: 'Read chapter 4', text: '22 pages' },
  { id: 'plants', title: 'Water the plants', text: 'Every four days' },
]
