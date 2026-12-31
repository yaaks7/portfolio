'use client'
// Phone screen. One subject, one sentence, a few lines, one thing to do at the bottom. Nothing scrolls sideways.
import { ChartNoAxesColumn, NotebookPen, Sun, Wallet } from 'lucide-react'
import { useState } from 'react'
import { AppShell, Drawer, List, ListItem, Opening, money } from '@/ds'
import { AgentFace, Composer, Message } from '@/ds/agent'
import { BarChart } from '@/ds/charts'

const PAGES = [{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/week', label: 'Week', icon: <ChartNoAxesColumn /> }, { href: '/money', label: 'Money', icon: <Wallet /> }, { href: '/notes', label: 'Notes', icon: <NotebookPen /> }]
const hours = (v: number) => `${Math.floor(v)} h ${String(Math.round((v % 1) * 60)).padStart(2, '0')}`

/** The main action sits in `dock`, where the thumb is. On a desktop the same screen stays one column. */
export function PhoneHome() {
  const [asked, setAsked] = useState('')
  return (
    <AppShell brand="Lumen" items={PAGES} current="/" phoneBar={false} width="reading" dock={<Composer placeholder="Ask about your week" onSend={setAsked} onSpeak={() => {}} />}>
      <div className="grid gap-8">
        <Opening title="You slept less on work days" text="6 h 52 a night this week, goal 7 h 30" face={<AgentFace name="Agent" size={220} values={SLEEP} labels={DAYS} />} />
        <BarChart hideLabel label="Sleep, last 7 nights" height={150} data={DAYS.map((label, i) => ({ label, value: SLEEP[i] }))} format={hours} formatTick={(v) => `${v} h`} />
        <List label="This week">
          {WEEK.map((w) => <ListItem key={w.title} title={w.title} text={w.text} aside={<span className="ds-title-3 text-fg">{w.value}</span>} href={w.href} />)}
        </List>
      </div>
      <Drawer open={!!asked} onOpenChange={(on) => !on && setAsked('')} title="Your week">
        <div className="grid gap-5"><Message from="user">{asked}</Message><Message from="agent" name="Agent">You sleep 48 minutes less before a work day. On Tuesday and Thursday the screen was on until midnight.</Message></div>
      </Drawer>
    </AppShell>
  )
}

// Replace everything below with your data.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const SLEEP = [6.9, 6.2, 6.4, 6.1, 6.6, 7.8, 8]
const WEEK = [
  { title: 'Training', text: '1 to go', value: '3 of 4', href: '/training' },
  { title: 'Deep work', text: '2 h 10 more than last week', value: '21 h 40', href: '/work' },
  { title: 'Spending', text: 'of $600', value: money(412, { digits: 0 }), href: '/money' },
]
