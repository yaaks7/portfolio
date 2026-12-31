'use client'
// Dashboard. One chart carries the screen, a row of figures reads it, a table gives what is behind, one cell asks for a decision.
import { Plug, ReceiptText, SunMedium, Zap } from 'lucide-react'
import { useState } from 'react'
import { AccountMenu, AppShell, Button, Cell, DataTable, Drawer, Frame, KeyValue, PageHeader, Placeholder, Row, Segments, Skeleton, Stat, money, notify, number, percent, useMedia, PHONE, type Column } from '@/ds'
import { BarChart, LineChart, type Point } from '@/ds/charts'

type Device = { id: string; name: string; room: string; watts: number; today: number; usual: number; week: number[] }
export type Energy = { days: Point[]; today: number; month: number; sun: number; standby: number; devices: Device[] }

const PAGES = [{ href: '/', label: 'Today', icon: <Zap /> }, { href: '/devices', label: 'Devices', icon: <Plug /> }, { href: '/roof', label: 'Roof', icon: <SunMedium /> }, { href: '/bills', label: 'Bills', icon: <ReceiptText /> }]
const DAYS = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu']
const kwh = (v: number) => `${number(v, { digits: 1 })} kWh`
const above = (d: Device) => d.today / d.usual - 1
const COLUMNS: Column<Device>[] = [
  { key: 'name', label: 'Device', main: true, sort: (d) => d.name, cell: (d) => <><strong className="font-medium">{d.name}</strong> <span className="ds-name-note text-muted">{d.room}</span></> },
  { key: 'watts', label: 'Now', numeric: true, sort: (d) => d.watts, cell: (d) => `${number(d.watts)} W` },
  { key: 'today', label: 'Today', numeric: true, main: true, sort: (d) => d.today, cell: (d) => kwh(d.today) },
  { key: 'usual', label: 'Compared with usual', numeric: true, sort: above, tone: (d) => (above(d) > 0.5 ? 'alert' : undefined), cell: (d) => percent(above(d), { digits: 0, signed: true }) },
]

/** Without `data` the screen is loading. Without any day in it, the account is new. With `error` it says so and offers to try again. */
export function Dashboard({ data, error, onRetry }: { data?: Energy; error?: string; onRetry?: () => void }) {
  const [range, setRange] = useState('30'), [open, setOpen] = useState<string>(), phone = useMedia(PHONE)
  const days = data?.days.slice(-Number(range)) ?? [], device = data?.devices.find((d) => d.id === open), high = data?.devices.find((d) => above(d) > 0.5)
  const fresh = data?.days.length === 0 // A new account: nothing measured yet.
  return (
    <AppShell brand="Hearth" items={PAGES} current="/" account={<AccountMenu compact name="Robin Hale" items={[{ label: 'Settings', href: '/settings' }, 'separator', { label: 'Sign out' }]} />}>
      <PageHeader title="Today" text={error ? undefined : !data ? <Skeleton /> : fresh ? 'Your meter is ready.' : high ? 'One device uses more than it should.' : 'Everything runs as usual.'} />
      {error ? <Placeholder kind="error" title="The meter did not answer" action={<Button onClick={onRetry}>Try again</Button>}>{error}</Placeholder> : (
        <Frame>
          {fresh ? <Cell><Placeholder kind="empty" title="Nothing measured yet" action={<Button variant="primary">Add a device</Button>}>The first figures arrive an hour after you plug a device in.</Placeholder></Cell> : <>
          <Cell pad={false} foot={<Segments label="Period" value={range} onChange={setRange} options={[{ value: '30', label: '30 days' }, { value: '90', label: '90 days' }]} />}>
            <LineChart
              signature label={`Electricity per day, last ${range} days`} height={phone ? 360 : 440} loading={!data} data={days} formatY={kwh} formatTick={(v) => number(v, { digits: 0 })} marks={[{ at: 'high', label: 'Highest' }]}
              header={<Stat hero label="Used today" value={data && kwh(data.today)} note={data && `${percent(data.today / 11.2 - 1, { digits: 0, signed: true })} compared with a usual Thursday`} />}
            />
          </Cell>
          <Row cols="repeat(4, minmax(0, 1fr))" phone={2}>
            <Cell tone="strong"><Stat label="This month" value={data && money(data.month, { currency: 'EUR', digits: 0 })} note={data && '€70 last month'} /></Cell>
            <Cell tone="strong"><Stat label="From the roof" value={data && percent(data.sun, { digits: 0 })} note={data && 'of what you use'} /></Cell>
            <Cell tone="strong"><Stat label="On standby" value={data && `${data.standby} W`} note={data && 'all night long'} /></Cell>
            <Cell tone="strong"><Stat label="Cheapest hours" value={data && '22 to 6'} note={data && 'starts in 5 hours'} /></Cell>
          </Row>
          <Row cols={high ? 'minmax(0,2fr) minmax(0,1fr)' : '1fr'}>
            <Cell aria-label="Devices"><DataTable label="Devices" loading={!data} columns={COLUMNS} rows={data?.devices ?? []} rowKey={(d) => d.id} onRowClick={(d) => setOpen(d.id)} selected={open} initialSort={{ key: 'today', dir: 'descending' }} empty={{ title: 'No device yet', text: 'Plug a meter in and it appears here.' }} /></Cell>
            {high && (
              <Cell tone="alert" aria-label="To check" className="grid content-center justify-items-start gap-5">
                <div className="grid gap-2">
                  <h2 className="ds-title-3">The {high.name.toLowerCase()} uses twice its usual power</h2>
                  <p>It started on Tuesday. A door left open or ice inside are the usual reasons.</p>
                </div>
                <div className="flex flex-wrap gap-3"><Button variant="primary" onClick={() => setOpen(high.id)}>See its week</Button><Button onClick={() => notify({ title: 'We remind you tomorrow at 9:00' })}>Remind me tomorrow</Button></div>
              </Cell>
            )}
          </Row>
          </>}
        </Frame>
      )}
      <Drawer open={!!device} onOpenChange={(on) => !on && setOpen(undefined)} title={device?.name ?? ''} description={device?.room}>
        {device && <div className="grid gap-6">
          <BarChart label="Last 7 days" height={200} data={DAYS.map((label, i) => ({ label, value: device.week[i] }))} format={kwh} formatTick={(v) => number(v, { digits: 1 })} />
          <KeyValue items={[{ label: 'Now', value: `${device.watts} W` }, { label: 'Today', value: kwh(device.today) }, { label: 'Usual day', value: kwh(device.usual) }]} />
        </div>}
      </Drawer>
    </AppShell>
  )
}

// Replace everything below with your data.
const start = new Date(2026, 8, 12), use = Array.from({ length: 90 }, (_, i) => 10.4 + Math.sin(i / 11) * 2.1 + Math.sin(i * 2.4) * 0.9 + Math.sin(i / 3.1) * 0.8 + (i % 7 > 4 ? 1.6 : 0))
export const SAMPLE: Energy = {
  days: use.map((y, i) => ({ x: new Date(start.getFullYear(), start.getMonth(), start.getDate() + i).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), y })),
  today: use[89], month: 61, sun: 0.42, standby: 96,
  devices: [
    { id: 'heat', name: 'Water heater', room: 'Cellar', watts: 0, today: 3.6, usual: 3.4, week: [3.2, 3.9, 4.1, 3.3, 3.4, 3.5, 3.6] },
    { id: 'freezer', name: 'Freezer', room: 'Garage', watts: 142, today: 1.9, usual: 0.9, week: [0.9, 0.9, 1, 0.9, 1.4, 1.8, 1.9] },
    { id: 'oven', name: 'Oven', room: 'Kitchen', watts: 0, today: 1.2, usual: 1.1, week: [0, 1.4, 2.2, 0, 0.8, 0, 1.2] },
    { id: 'desk', name: 'Desk', room: 'Office', watts: 88, today: 0.8, usual: 0.9, week: [0.9, 0.2, 0.1, 1, 0.9, 1, 0.8] },
    { id: 'wash', name: 'Washing machine', room: 'Bathroom', watts: 0, today: 0.6, usual: 0.6, week: [0, 0.9, 0.6, 0, 0, 0, 0.6] },
  ],
}
