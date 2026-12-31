'use client'
// Form in steps. One subject per step, what was typed is never lost, everything is checked once before it is sent.
import { useEffect, useRef, useState } from 'react'
import { Button, ButtonLink, Checkbox, ChoiceCards, FieldGroup, Form, KeyValue, SiteShell, Steps, TextArea, TextField, addDays, formatPeriod, money, today, type Day } from '@/ds'
import { PeriodField } from '@/ds/dates'

type Period = { from: Day; to: Day }
export type Booking = { van: string; days: Period | null; name: string; email: string; note: string }
const STEPS = ['Van', 'Days', 'You', 'Check']
const VANS = [
  { value: 'small', label: 'Small van', hint: '3 m³, a bed and four boxes', price: 48 },
  { value: 'large', label: 'Large van', hint: '11 m³, a flat with two rooms', price: 72 },
  { value: 'lift', label: 'Large van with a lift', hint: '11 m³, for a piano or a washing machine', price: 95 },
]
const nights = (p: Period) => Math.round((Date.parse(p.to) - Date.parse(p.from)) / 864e5) + 1

/** `onSend` sends the booking. When it throws, the last step says why and keeps everything. */
export function StepForm({ onSend }: { onSend: (booking: Booking) => Promise<void> }) {
  const [at, setAt] = useState(0), [draft, setDraft] = useState<Booking>({ van: 'small', days: null, name: '', email: '', note: '' })
  const [errors, setErrors] = useState<Record<string, string>>({}), [failed, setFailed] = useState(''), [sending, setSending] = useState(false)
  const title = useRef<HTMLHeadingElement>(null), first = useRef(true)
  // A new step starts at its title, for the eyes and for a screen reader.
  useEffect(() => { if (first.current) { first.current = false; return } title.current?.focus(); scrollTo({ top: 0 }) }, [at])
  const go = (step: number) => { setErrors({}); setFailed(''); setAt(step) }
  // Every field writes in the draft, so Back and the steps above lose nothing.
  const set = (values: Partial<Booking>) => setDraft((d) => ({ ...d, ...values })), forward = () => go(at + 1)
  const van = VANS.find((v) => v.value === draft.van)!, price = draft.days ? van.price * nights(draft.days) : 0
  const back = at > 0 && <Button onClick={() => go(at - 1)}>Back</Button>, next = <Button type="submit" variant="primary">Continue</Button>
  const head = (s: string) => <h1 ref={title} tabIndex={-1} className="ds-title-2 mb-8 outline-0">{s}</h1>
  const send = async () => {
    setSending(true); setFailed('')
    try { await onSend(draft); setAt(4) } catch (e) { setFailed(e instanceof Error ? e.message : 'The booking was not sent. Try again.') } finally { setSending(false) }
  }
  return (
    <SiteShell brand="Haul" width="reading" note="Free to cancel until the day before.">
      <div className="mx-auto max-w-form">
        {at < 4 && <div className="mb-12"><Steps steps={STEPS} current={at} onGo={go} /></div>}
        {at === 0 && <>{head('What do you have to move?')}
          <Form actions={next} onSubmit={forward}>
            <ChoiceCards hideLabel label="Van" name="van" cols={1} value={draft.van} onChange={(van) => set({ van })} options={VANS.map(({ price: p, ...v }) => ({ ...v, aside: `${money(p, { currency: 'EUR', digits: 0 })} a day` }))} />
          </Form></>}
        {at === 1 && <>{head('When do you need it?')}
          <Form actions={<>{next}{back}</>} errors={errors} onSubmit={() => (draft.days ? forward() : setErrors({ days: 'Choose the first and the last day.' }))}>
            <PeriodField label="Days" name="days" shortcuts={false} min={addDays(today(), 1)} value={draft.days} onChange={(days) => set({ days })} hint="Pick it up from 7:00 and bring it back before 21:00." />
          </Form></>}
        {at === 2 && <>{head('Who drives?')}
          <Form actions={<>{next}{back}</>} onSubmit={forward}>
            <TextField label="Name" name="name" autoComplete="name" value={draft.name} onChange={(e) => set({ name: e.target.value })} hint="As on the driving licence." required />
            <TextField label="Email" name="email" type="email" autoComplete="email" value={draft.email} onChange={(e) => set({ email: e.target.value })} hint="The code of the van arrives there." required />
            <TextArea label="Anything we should know" name="note" value={draft.note} onChange={(e) => set({ note: e.target.value })} optional />
          </Form></>}
        {at === 3 && <>{head('Is everything right?')}
          <Form failed={failed} actions={<><Button type="submit" variant="primary" loading={sending}>Book for {money(price, { currency: 'EUR', digits: 0 })}</Button>{back}</>} onSubmit={send}>
            <KeyValue items={[
              { label: 'Van', value: van.label }, { label: 'Days', value: draft.days && formatPeriod(draft.days) },
              { label: 'Driver', value: draft.name }, { label: 'Email', value: draft.email }, ...(draft.note ? [{ label: 'Note', value: draft.note }] : []),
              { label: 'Total', value: money(price, { currency: 'EUR' }), strong: true },
            ]} />
            <FieldGroup><Checkbox name="licence" required label="I have had my licence for more than two years" /></FieldGroup>
          </Form></>}
        {at === 4 && <>
          {head('The van is yours')}
          <p className="mb-8 text-muted">The code to open it is on its way to {draft.email}. It works from 7:00 on the first day.</p>
          <KeyValue items={[{ label: 'Van', value: van.label }, { label: 'Days', value: draft.days && formatPeriod(draft.days) }, { label: 'Paid', value: money(price, { currency: 'EUR' }), strong: true }]} />
          <p className="mt-8"><ButtonLink href="/bookings">See my bookings</ButtonLink></p>
        </>}
      </div>
    </SiteShell>
  )
}
