<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Organization

Calendars, tasks, habits and time.

`import { EventCard, HabitTracker } from '@/ds/organization'`

## EventCard

Everything about one event.

- Use it when: What a calendar opens: inside a Drawer, on a computer and on a phone, or next to a list.
- Not for: An event inside a calendar: the calendar draws it. Changing it: use a Form with DateField.

```tsx
<EventCard event={{ id: 'b', title: 'Lesson: the Kelly stake', start: '2027-03-17T10:30', end: '2027-03-17T12:00', place: 'Room 12, second floor', tone: 'accent' }} people={['Maya Lind', 'Tom Reyes']} actions={<><Button variant="primary">Join</Button><Button>Change</Button></>}>Bring the results of the last exercise.</EventCard>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `event` required | `CalendarEvent` |  |  |
| `people` | `string[]` |  | Names. |
| `actions` | `ReactNode` |  | Buttons. |
| `children` | `ReactNode` |  | Notes. |
| `titleless` | `boolean` |  | When the Drawer around it already has the title. |

## HabitTracker

The last days of each habit, with a box to press per day.

- Use it when: Things people want to do every day: read, move, sleep early.
- Not for: A quantity per day: use BarChart or Heatmap. Things to do once: use TaskList.

```tsx
const [habits, setHabits] = useState<Habit[]>([
  { id: 'read', name: 'Read twenty minutes', days: ['2027-03-12', '2027-03-14', '2027-03-15', '2027-03-16', '2027-03-17'] },
  { id: 'swim', name: 'Swim', days: ['2027-03-13', '2027-03-16'] },
  { id: 'sleep', name: 'In bed before eleven', days: [] },
])
<HabitTracker label="Habits" habits={habits} until="2027-03-18" onToggle={(id, day, done) => setHabits(habits.map((h) => (h.id === id ? { ...h, days: done ? [...h.days, day] : h.days.filter((d) => d !== day) } : h)))} />
```

```tsx
<HabitTracker label="Habits" habits={[]} loading={2} until="2027-03-18" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `habits` required | `Habit[]` |  |  |
| `onToggle` | `(id: string, day: Day, done: boolean) => void` |  | Leave it out to only show them. |
| `until` | `Day` | `today()` | Last day shown, today by default. |
| `loading` | `number` |  | How many grey lines to show while the habits arrive. |

## MonthCalendar

A month with its events. On a phone, dots under the days and the list of the chosen day.

- Use it when: Seeing a month at once: a plan, a content calendar, holidays.
- Not for: Hours that matter: use WeekCalendar. Only picking a date: use Calendar or DateField.

```tsx
const [day, setDay] = useState('2027-03-18')
<MonthCalendar day={day} onDayChange={setDay} onOpen={() => {}} onAdd={() => {}} events={[
  { id: 'a', title: 'Dentist', start: '2027-03-09T10:00', end: '2027-03-09T10:45' },
  { id: 'b', title: 'Lisbon', start: '2027-03-18', end: '2027-03-22', tone: 'accent' },
  { id: 'c', title: 'Flight', start: '2027-03-18T07:20', end: '2027-03-18T09:55' },
  { id: 'd', title: 'Send the report', start: '2027-03-25', end: '2027-03-25', tone: 'alert' },
  { id: 'e', title: 'Swim', start: '2027-03-18T18:00', end: '2027-03-18T19:00' },
  { id: 'f', title: 'Dinner at the port', start: '2027-03-18T20:00', end: '2027-03-18T22:00' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `day` required | `Day` |  | A day of the month shown. On a phone, also the day whose events are listed. |
| `onDayChange` required | `(day: Day) => void` |  |  |
| `events` required | `CalendarEvent[]` |  |  |
| `onOpen` | `(event: CalendarEvent) => void` |  | Pressing an event. Show an EventCard, in a Dialog or in a Drawer. |
| `onAdd` | `(day: Day) => void` |  | Pressing a day, or the plus. |
| `actions` | `ReactNode` |  | On the right of the title, such as Segments to go from month to week. |

## TaskList

Things to do, with a box to tick. What is done goes at the bottom, folded.

- Use it when: Tasks of a day, a project or a lesson.
- Not for: Several answers in a form: use CheckboxGroup. Work that goes through several states: use Kanban.

```tsx
const [tasks, setTasks] = useState<Task[]>([
  { id: 'a', title: 'Send the report', text: 'Course', due: '2026-03-02' },
  { id: 'b', title: 'Read the chapter on ruin', text: '12 minutes', due: '2099-03-20' },
  { id: 'c', title: 'Buy a new notebook' },
  { id: 'd', title: 'Call the bank', done: true },
])
<TaskList label="Today" tasks={tasks} onToggle={(id, done) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done } : t)))} onAdd={(title) => setTasks([...tasks, { id: title, title }])} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `tasks` required | `Task[]` |  |  |
| `onToggle` required | `(id: string, done: boolean) => void` |  |  |
| `onAdd` | `(title: string) => void` |  | Adds a line at the bottom to write a new task. Enter saves it. |
| `onOpen` | `(task: Task) => void` |  | Pressing the title. |
| `action` | `(task: Task) => ReactNode` |  | A small button or a Menu at the end of each line. |
| `empty` | `ReactNode` |  | Said when there is nothing left to do. |
| `disabled` | `boolean` |  |  |

## Timer

Counts down a length of time, or counts up when it has none.

- Use it when: A session of work, a break, the time of an exercise.
- Not for: A date to come: write it, or use Stat. How long a task of the app takes: use Progress.

```tsx
<Timer label="Reading" seconds={1500} />
```

```tsx
<Timer label="Time spent" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | What the time is for. |
| `seconds` | `number` |  | Leave it out to count up. |
| `start` | `boolean` |  | Starts by itself. |
| `onEnd` | `() => void` |  | The countdown reaches zero. |
| `onChange` | `(spent: number) => void` |  | Every second, with the seconds spent. |

## WeekCalendar

Days side by side with their hours. One day at a time on a phone, with the week above.

- Use it when: Appointments, classes, shifts: things that start and end at a given hour.
- Not for: A view of the month: use MonthCalendar. What comes today, on a home: use Timeline. Tasks without an hour: a List beside it.

```tsx
const [day, setDay] = useState('2027-03-17')
const [events, setEvents] = useState<CalendarEvent[]>([
  { id: 'a', title: 'Review of the week', start: '2027-03-15T09:00', end: '2027-03-15T10:00', done: true },
  { id: 'b', title: 'Lesson: the Kelly stake', start: '2027-03-17T10:30', end: '2027-03-17T12:00', tone: 'accent' },
  { id: 'c', title: 'Call the bank', start: '2027-03-17T11:00', end: '2027-03-17T11:30', tone: 'alert' },
  { id: 'd', title: 'Swim', start: '2027-03-18T12:15', end: '2027-03-18T13:15', place: 'Pool' },
  { id: 'e', title: 'Lisbon', start: '2027-03-19', end: '2027-03-21' },
])
<WeekCalendar day={day} onDayChange={setDay} events={events} from={8} to={15} onOpen={() => {}} onAdd={() => {}} onMove={(e, when) => setEvents(events.map((x) => (x.id === e.id ? { ...x, ...when } : x)))} />
```

```tsx
<WeekCalendar loading day="2027-03-17" onDayChange={() => {}} events={[]} from={8} to={13} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `day` required | `Day` |  | A day of the week shown. |
| `onDayChange` required | `(day: Day) => void` |  |  |
| `events` required | `CalendarEvent[]` |  |  |
| `days` | `1 \| 3 \| 7` | `7` | How many days side by side. A phone always shows one. |
| `from` | `number` | `8` | First and last hour shown. An event outside makes it longer. |
| `to` | `number` | `20` |  |
| `onOpen` | `(event: CalendarEvent) => void` |  | Pressing an event. Show an EventCard in a Drawer. |
| `onAdd` | `(start: string) => void` |  | Pressing an empty hour, or the plus. Receives the start of a one hour event. The plus takes the first free hour of the day from 9:00, and never one that is past. Two events may share an hour. |
| `addLabel` | `string` |  | Name of the plus, for screen readers. "Add an event" without it. |
| `onMove` | `(event: CalendarEvent, when: { start: string; end: string }) => void` |  | Lets people move events with the pointer or the keyboard. Also let them change the hours in the panel you open. |
| `loading` | `boolean` |  | The events are not here yet: the days and the hours show, and the places of what comes. |
| `actions` | `ReactNode` |  | On the right of the title, such as Segments to go from week to month. |

## Types

What goes in the props above. Import them with `import type`.

### CalendarEvent

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `title` required | `string` |  |
| `start` required | `string` | `2027-03-14T09:30`, or `2027-03-14` when it takes the whole day. |
| `end` required | `string` | Same form as `start`. For whole days, the last day included. |
| `tone` | `'normal' \| 'accent' \| 'alert'` | accent for what matters most this week, alert for what needs the person, such as a move to accept. normal for the rest. |
| `place` | `string` |  |
| `done` | `boolean` | A task that is done. It keeps its place, struck through. |

### Habit

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `name` required | `string` |  |
| `days` required | `Day[]` | The days it was done. |

### Task

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `title` required | `string` |  |
| `done` | `boolean` |  |
| `due` | `Day` | Last day to do it. In the past, it turns to the alert color. |
| `text` | `ReactNode` | A detail under the title: a project, a place. |
