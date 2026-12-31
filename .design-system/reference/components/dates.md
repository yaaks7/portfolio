<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Dates

Picking days, periods and times.

`import { DateField, Calendar } from '@/ds/dates'`

## DateField

One day, in a form.

- Use it when: A deadline, a birthday (with `far`), a delivery day.
- Not for: Dates as the subject of the screen: use Calendar. A start and an end: use PeriodField.

```tsx
const [day, setDay] = useState<string | null>(null)
<DateField label="Deadline" value={day} onChange={setDay} hint="You can move it later." />
<DateField label="Birthday" name="birthday" defaultValue="1998-05-02" far min="1920-01-01" max="2026-12-31" />
<DateField label="Delivery" error="Choose a day from Monday to Friday." />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Always visible. Never use the placeholder as a label. |
| `hint` | `ReactNode` |  | One line of help under the field. The error replaces it. |
| `error` | `ReactNode` |  | Says what is wrong and how to fix it. Setting it puts the field in error. |
| `optional` | `boolean` |  | Adds "optional" to the label. Required fields carry no mark. |
| `hideLabel` | `boolean` |  | Hides the label on screen but keeps it for screen readers. Only when the place makes it obvious, such as a search. |
| `disabled` | `boolean` |  |  |
| `name` | `string` |  | Key of the value in the form. |
| `min` | `Day` |  | First and last day that can be chosen. |
| `max` | `Day` |  |  |
| `isDisabled` | `(day: Day) => boolean` |  | Days that cannot be chosen: full, closed. |
| `marks` | `Record<Day, Mark>` |  | A dot under a day: something is planned. Say it elsewhere too. |
| `far` | `boolean` |  | Lists of months and years above, to go far: a birthday. Set `min` and `max` with it. |
| `value` | `Day \| null` |  | Such as `2027-03-14`. null when nothing is chosen. A form sends the same text. |
| `defaultValue` | `Day \| null` | `null` | The first value, when the form holds it. |
| `onChange` | `(day: Day \| null) => void` |  |  |
| `placeholder` | `string` |  |  |
| `size` | `'md' \| 'lg'` |  |  |

## Calendar

A month always open on the page.

- Use it when: Picking a day when dates are the subject of the screen: booking, planning, a journal.
- Not for: A date in a form: use DateField. Events with their names: use the calendar of the organization block.

```tsx
const [day, setDay] = useState<string | null>('2027-03-18')
<Calendar value={day} onChange={setDay} marks={{ '2027-03-09': 'normal', '2027-03-18': 'accent', '2027-03-25': 'alert' }} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `min` | `Day` |  | First and last day that can be chosen. |
| `max` | `Day` |  |  |
| `isDisabled` | `(day: Day) => boolean` |  | Days that cannot be chosen: full, closed. |
| `marks` | `Record<Day, Mark>` |  | A dot under a day: something is planned. Say it elsewhere too. |
| `far` | `boolean` |  | Lists of months and years above, to go far: a birthday. Set `min` and `max` with it. |
| `value` required | `Day \| null` |  | Such as `2027-03-14`. null when nothing is chosen. |
| `onChange` required | `(day: Day) => void` |  |  |
| `months` | `1 \| 2` | `1` | Side by side, or one above the other on a phone. |

## PeriodField

A start and an end, with the usual periods one press away.

- Use it when: Filtering a dashboard, a stay, holidays.
- Not for: Three or four fixed periods: use Segments.

```tsx
const [p, setP] = useState<{ from: string; to: string } | null>({ from: '2027-03-01', to: '2027-03-14' })
<PeriodField label="Period" value={p} onChange={setP} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Always visible. Never use the placeholder as a label. |
| `hint` | `ReactNode` |  | One line of help under the field. The error replaces it. |
| `error` | `ReactNode` |  | Says what is wrong and how to fix it. Setting it puts the field in error. |
| `optional` | `boolean` |  | Adds "optional" to the label. Required fields carry no mark. |
| `hideLabel` | `boolean` |  | Hides the label on screen but keeps it for screen readers. Only when the place makes it obvious, such as a search. |
| `disabled` | `boolean` |  |  |
| `name` | `string` |  | Key of the value in the form. |
| `max` | `Day` |  |  |
| `min` | `Day` |  | First and last day that can be chosen. |
| `isDisabled` | `(day: Day) => boolean` |  | Days that cannot be chosen: full, closed. |
| `marks` | `Record<Day, Mark>` |  | A dot under a day: something is planned. Say it elsewhere too. |
| `value` | `Period \| null` |  | A form sends `2027-03-01/2027-03-14`. |
| `defaultValue` | `Period \| null` | `null` | The first value, when the form holds it. |
| `onChange` | `(period: Period) => void` |  |  |
| `placeholder` | `string` |  |  |
| `size` | `'md' \| 'lg'` |  |  |
| `shortcuts` | `boolean` | `true` | The list on the left: last 7 days, this month. false for a stay or a booking. |

## TimeField

An hour and minutes, typed or chosen.

- Use it when: The time of a meeting, a reminder, opening hours.
- Not for: A duration: use NumberField with minutes.

```tsx
<TimeField label="Reminder" defaultValue="08:30" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Always visible. Never use the placeholder as a label. |
| `hint` | `ReactNode` |  | One line of help under the field. The error replaces it. |
| `error` | `ReactNode` |  | Says what is wrong and how to fix it. Setting it puts the field in error. |
| `optional` | `boolean` |  | Adds "optional" to the label. Required fields carry no mark. |
| `hideLabel` | `boolean` |  | Hides the label on screen but keeps it for screen readers. Only when the place makes it obvious, such as a search. |
| `disabled` | `boolean` |  |  |
| `name` | `string` |  | Key of the value in the form. |
| `value` | `string` |  | 24 hours, such as `17:45`. The screen follows the habits of the user. |
| `defaultValue` | `string` |  |  |
| `onChange` | `(time: string) => void` |  |  |
| `min` | `string` |  |  |
| `max` | `string` |  |  |
| `step` | `number` |  | Minutes between two choices. |
| `required` | `boolean` |  |  |
| `size` | `'md' \| 'lg'` |  |  |

## Types

What goes in the props above. Import them with `import type`.

### Mark

`'normal' | 'accent' | 'alert'`

### Period

| Field | Type | What it is |
|---|---|---|
| `from` required | `Day` |  |
| `to` required | `Day` |  |
