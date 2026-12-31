<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Data

How information is shown.

`import { List, ListItem } from '@/ds'`

## List

Things one under the other, each on its own line.

- Use it when: Courses, messages, orders, search results: things with a title and few details.
- Not for: Several values to compare or sort: use DataTable. Things people recognize by their picture: use CardGrid. The lessons of a course: use CourseOutline.

```tsx
<List label="Lessons">
  <ListItem title="The edge" text="12 minutes" aside="Done" href="/lessons/edge" />
  <ListItem title="The Kelly stake" text="18 minutes" aside={<Badge tone="accent">Now</Badge>} href="/lessons/kelly" current />
  <ListItem title="Ruin" text="Opens after the Kelly stake" disabled />
</List>
```

```tsx
<List label="Week 9" title="Week 9" note="22 km">
  <ListItem title="Easy run" text="Tuesday" aside="10 km" />
  <ListItem title="Intervals" text="Wednesday" aside="12 km" />
</List>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `title` | `string` |  | Shown above, as an `h2`. For a long list cut in groups: one List per day, per week, per letter, in a plain `div`. The space between them comes by itself. |
| `note` | `ReactNode` |  | At the right of the title: a total, a count. |
| `loading` | `number` |  | Number of lines to wait for. Shows them empty, in place of the children. |
| `children` | `ReactNode` |  | ListItem elements. |

## ListItem

One line of a List.

- Use it when: Only inside List.
- Not for: A row of figures: use DataTable.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `ReactNode` |  |  |
| `text` | `ReactNode` |  | One or two facts: "Low Water, 44 min". A third one goes in `aside`. On a phone, when the line also has a picture and a button, `aside` has no room: put the date first here, "Today, Low Water, 44 min", with `useMedia(PHONE)`. |
| `icon` | `ReactNode` |  | A lucide icon element. |
| `lead` | `ReactNode` |  | Instead of the icon: an Avatar, a Checkbox, or a `Picture` with `ratio="1 / 1"`, which takes 48 pixels here. |
| `aside` | `ReactNode` |  | On the right: a value, a date, a Badge. |
| `action` | `ReactNode` |  | A small button or a Menu at the end. It stays separate from the line itself. |
| `href` | `string` |  | The whole line opens a page. |
| `onClick` | `() => void` |  | The whole line does something. |
| `current` | `boolean` |  | The one that is open. |
| `disabled` | `boolean` |  |  |
| `arrow` | `boolean` |  | Shows an arrow. For a line that opens another level, on a phone above all, and in a list where only some lines open. It comes after `aside`. |

## DataTable

Rows and columns people compare, sort and tick.

- Use it when: Three columns or more, numbers above all. On a phone the minor columns go under the title of the row.
- Not for: One title and one detail per line: use List. The details of one thing: use KeyValue.

```tsx
const [picked, setPicked] = useState<string[]>([])
const rows = [{ id: '1', name: 'Oat milk', stock: 24, price: 2.4 }, { id: '2', name: 'Rye bread', stock: 3, price: 4.1 }]
<DataTable label="Stock" rows={rows} rowKey={(r) => r.id} picked={picked} onPick={setPicked} pickedActions={<Button size="sm">Order again</Button>} rowActions={() => [{ label: 'Edit' }]} columns={[
  { key: 'name', label: 'Product', cell: (r) => r.name, sort: (r) => r.name },
  { key: 'stock', label: 'In stock', cell: (r) => r.stock, sort: (r) => r.stock, numeric: true, main: true, tone: (r) => (r.stock < 5 ? 'alert' : undefined) },
  { key: 'price', label: 'Price', cell: (r) => money(r.price), sort: (r) => r.price, numeric: true },
]} />
```

```tsx
<DataTable label="Loading" loading rows={[] as string[]} rowKey={(r) => r} columns={[{ key: 'a', label: 'Product', cell: (r) => r }, { key: 'b', label: 'In stock', cell: (r) => r, numeric: true, main: true }]} />
```

```tsx
<DataTable label="Orders" rows={[] as string[]} rowKey={(r) => r} columns={[]} empty={{ title: 'No order yet', text: 'The first one will appear here.', action: <Button size="sm">Share the shop</Button> }} />
```

```tsx
<DataTable label="Orders" rows={[] as string[]} rowKey={(r) => r} columns={[]} error="The server did not answer in 10 seconds." onRetry={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. Say what the table lists. |
| `columns` required | `Column<T>[]` |  |  |
| `rows` required | `T[]` |  |  |
| `rowKey` required | `(row: T) => string` |  |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  | Shown when there are no rows. Say what will appear here and how. |
| `onRowClick` | `(row: T) => void` |  |  |
| `selected` | `string` |  | Key of the row that is open. |
| `initialSort` | `{ key: string; dir: 'ascending' \| 'descending' }` |  |  |
| `picked` | `string[]` |  | Keys of the ticked rows. Setting it adds a box to each row. |
| `onPick` | `(keys: string[]) => void` |  |  |
| `pickedActions` | `ReactNode` |  | Buttons shown above the table once rows are ticked. |
| `rowActions` | `(row: T) => MenuEntry[]` |  | Menu at the end of each row. |
| `pageSize` | `number` |  | Cuts the table in pages of this many rows. |

## Stat

A label, a big value, a short note.

- Use it when: The few numbers a screen is about.
- Not for: Many values: use KeyValue or DataTable. A number that needs its past: use LineChart, with a Stat as its header.

```tsx
<Stat label="Sleep" value="7 h 24" note="22 min more than last week" />
<Stat label="Water" value="0.8 L" note="Far from the 2 L goal" tone="alert" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  |  |
| `value` | `ReactNode` |  | Leave it out while it loads: the place is kept. |
| `note` | `ReactNode` |  |  |
| `tone` | `'accent' \| 'alert'` |  |  |
| `hero` | `boolean` |  | The one number the screen is about. Use it as the `header` of the signature chart. |

## KeyValue

Names and their values.

- Use it when: The details of one thing: an order, a file, a person.
- Not for: Several things to compare: use DataTable. One big number: use Stat.

```tsx
<KeyValue items={[{ label: 'Order', value: 'A-2041' }, { label: 'Delivery', value: 'Tuesday 12 May' }, { label: 'Total', value: '€84.00', strong: true }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `{ label: string; value: ReactNode; /** The line that sums up the rest. */ strong?: boolean }[]` |  |  |
| `stacked` | `boolean` |  | The value goes under its name. For long values. |

## Avatar

The picture of a person, or their initials.

- Use it when: People and teams.
- Not for: The agent: use AgentFace. A product or a file: use a picture or an icon.

```tsx
<Avatar name="Robin Hale" />
<Avatar name="Sam Okoro" size="lg" online />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  | Also gives the initials when there is no picture. |
| `src` | `string` |  |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | sm: 28 pixels, md: 40, lg: 64. |
| `online` | `boolean` |  | Shows a dot. |
| `decorative` | `boolean` |  | The name is already written next to it, so screen readers skip the picture. |

## AvatarGroup

Several people in little space.

- Use it when: Who takes part in a task, an event, a file.
- Not for: When people must be told apart or pressed: use List.

```tsx
<AvatarGroup people={[{ name: 'Robin Hale' }, { name: 'Sam Okoro' }, { name: 'Lee Tran' }, { name: 'Noa Weiss' }, { name: 'Ida Berg' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `people` required | `{ name: string; src?: string }[]` |  |  |
| `max` | `number` | `4` |  |
| `size` | `'sm' \| 'md'` | `'sm'` |  |

## Badge

One or two words that give a state or a kind.

- Use it when: Draft, New, Late, a category.
- Not for: Something to press: use Button or ToggleButton. A sentence: use Alert.

```tsx
<Badge>Draft</Badge>
<Badge tone="accent" dot>Live</Badge>
<Badge tone="alert" icon={<Clock />}>Late</Badge>
<Badge tone="strong">New</Badge>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `'neutral' \| 'accent' \| 'alert' \| 'strong'` | `'neutral'` | neutral: a kind. accent: going well, or active. alert: needs the user. strong: to be seen first, one per screen. On a picture, `badge` of ProductCard does it, and can repeat. |
| `dot` | `boolean` |  | A small mark before the word, for a state that lives. |
| `icon` | `ReactNode` |  | A lucide icon element. |
| `children` required | `ReactNode` |  |  |

## Kbd

Keys to press.

- Use it when: Shortcuts in help, menus and hints.
- Not for: Code: use Code.

```tsx
<p>Press <Kbd keys={['Ctrl', 'K']} /> to search.</p>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `keys` required | `string[]` |  |  |

## Timeline

Events in the order they happened.

- Use it when: History of a file, tracking of an order, a day.
- Not for: Steps the user goes through: use Steps. Events with a duration: use the calendar.

```tsx
<Timeline items={[
  { time: '09:12', title: 'Order received', state: 'done' },
  { time: '14:30', title: 'Parcel handed to the carrier', text: 'It leaves the warehouse tonight.', state: 'current' },
  { time: 'Tomorrow', title: 'Delivery', state: 'todo' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `{ time: string; title: ReactNode; text?: ReactNode; /** Without it, every event is in the past. */ state?: 'done' \| 'current' \| 'todo' \| 'alert' }[]` |  |  |

## Picture

A picture that keeps its place while it loads, and says so when it fails.

- Use it when: Any photo or drawing in a page.
- Not for: A set people want to open: use Lightbox. A person: use Avatar.

```tsx
<Picture src="/harbour.jpg" alt="Fishing boats in a harbour at dawn" ratio="3 / 2" caption="The harbour, six in the morning." />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `src` | `string` |  | Leave it out when there is no picture yet: a calm block keeps the place. |
| `alt` required | `string` |  | What the picture shows. Empty when it only decorates. |
| `ratio` | `string` | `'3 / 2'` | Width over height. It keeps the page from jumping. |
| `caption` | `ReactNode` |  |  |
| `fit` | `'cover' \| 'contain'` | `'cover'` | contain for a drawing or a product that must stay whole. |
| `eager` | `boolean` |  | For the first picture of the page. |
| `loading` | `boolean` |  | Its address is still on its way. |

## TextDiff

What changed in a text, word by word.

- Use it when: A correction in a language lesson, a rewrite the agent proposes.
- Not for: Code: use DiffBlock. A text that changed from start to end: show both, one after the other.

```tsx
<TextDiff before="She have lived in Lyon since three years." after="She has lived in Lyon for three years." />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `before` required | `string` |  |  |
| `after` required | `string` |  |  |

## Tree

Things inside other things.

- Use it when: Files and folders, chapters and lessons, nested notes.
- Not for: One level: use List. More than about 500 lines: load the children when they open.

```tsx
const [at, setAt] = useState('kelly')
<Tree label="Course" selected={at} onSelect={setAt} open={['stakes']} items={[
  { id: 'stakes', label: 'Stakes', children: [{ id: 'edge', label: 'The edge' }, { id: 'kelly', label: 'The Kelly stake' }] },
  { id: 'risk', label: 'Risk', children: [{ id: 'ruin', label: 'Ruin' }] },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `items` required | `TreeItem[]` |  |  |
| `selected` | `string` |  |  |
| `onSelect` | `(id: string) => void` |  |  |
| `open` | `string[]` | `[]` | Ids open at first. |

## Types

What goes in the props above. Import them with `import type`.

### Column

| Field | Type | What it is |
|---|---|---|
| `key` required | `string` |  |
| `label` required | `string` |  |
| `cell` required | `(row: T) => ReactNode` | What the cell shows. |
| `sort` | `(row: T) => number \| string` | Value used to sort. Setting it makes the column sortable. |
| `numeric` | `boolean` | Numbers are right aligned so digits line up. |
| `tone` | `(row: T) => 'accent' \| 'alert' \| 'muted' \| undefined` | Color of the text. Always pair it with a sign or a word. |
| `main` | `boolean` | On a small screen, columns without `main` move to a second line under the row title. |

### TreeItem

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `label` required | `string` |  |
| `icon` | `ReactNode` |  |
| `aside` | `ReactNode` |  |
| `children` | `TreeItem[]` |  |
