'use client'
import { Check, Minus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Segments } from '../components/forms/segments'
import { Select } from '../components/forms/select'
import { useText } from '../lib/text'

export interface PlanGroup {
  title: string
  /** `values` follows the order of `plans`. true: it is in the plan. false: it is not. */
  rows: { label: string; /** One sentence, when the words are not enough. */ about?: string; values: (ReactNode | boolean)[] }[]
}

/**
 * What differs between plans, line by line. The names stay in view. On a phone, people choose a plan and read its column.
 * @use Under Plans, when plans differ by more than five lines, or when people compare figures: days, boats, gigabytes.
 * @avoid Repeating the lines of Plans. Rows with the same value everywhere: say it once, in a sentence. Data people sort: use DataTable.
 * @example
 * <PlanTable label="What differs" plans={['One harbour', 'Every harbour', 'Club']} start={1} groups={[
 *   { title: 'Forecast', rows: [{ label: 'Days ahead', values: ['2', '7', '7'] }, { label: 'Wind against tide', about: 'A message when the sea gets rough.', values: [false, true, true] }] },
 * ]} />
 */
export function PlanTable({ label, plans, groups, start = 0 }: {
  /** Read by screen readers, and by nobody else: the title of the section says it on the screen. */
  label: string
  /** Names, in the order of Plans. */
  plans: string[]
  groups: PlanGroup[]
  /** The plan a phone shows first: its place in `plans`. */
  start?: number
}) {
  const text = useText(), [at, setAt] = useState(start), options = plans.map((p, i) => ({ value: String(i), label: p }))
  const said = (v: ReactNode | boolean) => (v === true ? <><Check aria-hidden="true" /><span className="ds-sr">{text.included}</span></> : v === false || v === undefined ? <><Minus aria-hidden="true" /><span className="ds-sr">{text.notIncluded}</span></> : v)
  // Two plans fit side by side on a phone. From three, the others wait.
  const wait = (i: number) => (plans.length > 2 && i !== at) || undefined
  return (
    <div className="ds-plan-table" data-n={plans.length}>
      {plans.length > 2 && <div className="ds-plan-choice">{plans.length === 3 && plans.join('').length < 27 ? <Segments full label={text.plan} value={String(at)} onChange={(v) => setAt(Number(v))} options={options} /> : <Select label={text.plan} value={String(at)} onChange={(v) => setAt(Number(v))} options={options} />}</div>}
      <table aria-label={label}>
        <colgroup><col />{plans.map((p, i) => <col key={p} data-wait={wait(i)} />)}</colgroup>
        <thead><tr><td />{plans.map((p, i) => <th key={p} scope="col" data-wait={wait(i)}>{p}</th>)}</tr></thead>
        {groups.map((g) => (
          <tbody key={g.title}>
            <tr><th scope="rowgroup" colSpan={2}><span className="ds-title-3">{g.title}</span></th></tr>
            {g.rows.map((r) => (
              <tr key={r.label}><th scope="row">{r.label}{r.about && <small>{r.about}</small>}</th>{plans.map((p, i) => <td key={p} data-wait={wait(i)} data-no={r.values[i] === false || undefined}>{said(r.values[i])}</td>)}</tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  )
}
