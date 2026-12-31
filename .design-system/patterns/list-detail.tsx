'use client'
// List with detail. People open one thing, act, then open the next. On a phone, one of the two at a time.
import { CalendarDays, MoreHorizontal, Plus, UsersRound, Wrench } from 'lucide-react'
import { useState } from 'react'
import { AppShell, Badge, Button, IconButton, KeyValue, List, ListDetail, ListItem, Menu, PageHeader, Placeholder, SearchField, Section, Segments, Skeleton, Timeline, money, notify, toMain } from '@/ds'

export type Repair = { id: string; bike: string; owner: string; phone: string; state: 'waiting' | 'open' | 'ready'; due: string; price: number; work: string[]; history: { time: string; title: string; text?: string }[] }
const STATES = { waiting: <Badge tone="alert">Needs an answer</Badge>, open: <Badge>On the stand</Badge>, ready: <Badge tone="accent">Ready</Badge> }
const pages = (waiting?: number) => [{ href: '/', label: 'Repairs', icon: <Wrench />, count: waiting || undefined }, { href: '/week', label: 'Week', icon: <CalendarDays /> }, { href: '/people', label: 'People', icon: <UsersRound /> }]

/** Without `repairs` the list is loading. `open` comes from the address, such as /repairs/318: the way back of the browser and a shared link work. */
export function ListWithDetail({ repairs, open, onOpen, error, onRetry, onReady }: { repairs?: Repair[]; open?: string; onOpen: (id?: string) => void; error?: string; onRetry?: () => void; onReady: (id: string) => void }) {
  const [q, setQ] = useState(''), [view, setView] = useState('all')
  const shown = repairs?.filter((r) => (view === 'all' || r.state === view) && `${r.bike} ${r.owner}`.toLowerCase().includes(q.trim().toLowerCase())), one = repairs?.find((r) => r.id === open), missing = !!repairs && !!open && !one
  // Nothing to choose from: one message in place of the two panels.
  if (error || repairs?.length === 0) return (
    <AppShell brand="Spoke" items={pages()} current="/">
      <PageHeader title="Repairs" />
      {error ? <Placeholder kind="error" title="The repairs did not load" action={<Button onClick={onRetry}>Try again</Button>}>{error}</Placeholder>
        : <Placeholder kind="empty" title="No repair yet" action={<Button variant="primary">Add the first one</Button>}>Each bike you take in appears here.</Placeholder>}
    </AppShell>
  )
  return (
    <AppShell brand="Spoke" items={pages(repairs?.filter((r) => r.state === 'waiting').length)} current="/" width="full" fill>
      <ListDetail
        title="Repairs" actions={<IconButton label="New repair" icon={<Plus />} />} label="Repair" onBack={() => onOpen()} empty={{ title: 'Choose a repair', text: 'Its work, its price and its history show here.' }}
        list={<div className="grid grid-cols-1 gap-4">
          <SearchField label="Search a bike or a person" value={q} onChange={setQ} />
          <Segments full label="Show" value={view} onChange={setView} options={[{ value: 'all', label: 'All' }, { value: 'open', label: 'Open' }, { value: 'ready', label: 'Ready' }]} />
          {!shown ? <List label="Repairs" loading={6} />
            : !shown.length ? <Placeholder kind="empty" title="Nothing found" action={<Button size="sm" onClick={() => { setQ(''); setView('all'); toMain() }}>Show all</Button>}>Try the name of the owner.</Placeholder>
            : <List label="Repairs">{shown.map((r) => <ListItem key={r.id} title={r.bike} text={`${r.owner}, ${r.due}`} aside={STATES[r.state]} current={r.id === open} onClick={() => onOpen(r.id)} />)}</List>}
        </div>}
        head={!repairs && open ? <h2 className="ds-title-4">Repair</h2> : one && <div className="flex items-center justify-between gap-3">
          <h2 className="ds-title-4 truncate">{one.bike}</h2>
          <div className="flex gap-2">
            {one.state === 'open' && <Button size="sm" variant="primary" onClick={() => { onReady(one.id); notify({ title: `${one.owner} gets a message` }) }}>Mark as ready</Button>}
            <Menu trigger={<IconButton size="sm" variant="quiet" label="More" icon={<MoreHorizontal />} />} items={[{ label: 'Print the label' }, { label: 'Change the day' }, 'separator', { label: 'Cancel the repair', danger: true }]} />
          </div>
        </div>}
        detail={!repairs && open ? <Skeleton lines={6} /> : missing ? <Placeholder kind="empty" title="This repair does not exist">It was cancelled, or the link is wrong. Choose another one in the list.</Placeholder> : one && <div>
          <KeyValue items={[{ label: 'State', value: STATES[one.state] }, { label: 'Owner', value: `${one.owner}, ${one.phone}` }, { label: 'For', value: one.due }, { label: 'Price', value: money(one.price, { currency: 'EUR' }), strong: true }]} />
          <Section title="Work"><List label="Work">{one.work.map((w) => <ListItem key={w} title={w} />)}</List></Section>
          <Section title="History"><Timeline items={one.history} /></Section>
        </div>}
      />
    </AppShell>
  )
}

// Replace everything below with your data.
const came = { time: 'Mon 9:10', title: 'Bike taken in', text: 'With its lock, without the key.' }
export const SAMPLE: Repair[] = [
  { id: '318', bike: 'Red touring bike', owner: 'Noa Weiss', phone: '06 12 00 41 18', state: 'waiting', due: 'today', price: 86, work: ['Change the chain and the cassette', 'Straighten the hanger'], history: [came, { time: 'Tue 14:02', title: 'The cassette is worn too', text: 'Asked if we change it, €38 more.' }] },
  { id: '317', bike: 'Folding bike', owner: 'Sam Okoro', phone: '06 12 00 87 03', state: 'open', due: 'today', price: 42, work: ['Rear brake', 'Inner tube, 16 inches'], history: [came, { time: 'Tue 11:30', title: 'On the stand' }] },
  { id: '316', bike: 'Cargo bike', owner: 'Ida Berg', phone: '06 12 00 55 60', state: 'open', due: 'Friday', price: 164, work: ['Yearly service', 'Two tyres, puncture proof'], history: [came] },
  { id: '312', bike: 'Child bike, 20 inches', owner: 'Lee Tran', phone: '06 12 00 29 71', state: 'ready', due: 'since Monday', price: 18, work: ['Inner tube'], history: [came, { time: 'Mon 16:45', title: 'Ready', text: 'Message sent.' }] },
]
