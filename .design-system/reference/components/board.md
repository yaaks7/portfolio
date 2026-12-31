<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Board

Things people put in order by moving them.

`import { Kanban, SortableList } from '@/ds/board'`

## Kanban

Columns of cards that move from one state to the next.

- Use it when: Work that goes through three to six states: tasks, orders, applications. Also tasks by project, by person or by week, when people move them from one to the other.
- Not for: A list of things to tick: use TaskList. Things with many values to compare: use DataTable.

```tsx
type Job = { id: string; name: string; due: string; late?: boolean }
const [columns, setColumns] = useState<KanbanColumn<Job>[]>([
  { id: 'todo', title: 'To do', items: [{ id: 'a', name: 'Write the chapter on ruin', due: 'Mar 18' }, { id: 'b', name: 'Record the two examples', due: 'Mar 20' }] },
  { id: 'doing', title: 'Doing', limit: 2, items: [{ id: 'c', name: 'Check the figures of lesson 4', due: 'Mar 14', late: true }] },
  { id: 'done', title: 'Done', items: [{ id: 'd', name: 'Pick the photos', due: 'Mar 9' }] },
])
<Kanban label="Course" columns={columns} onChange={setColumns} itemKey={(j) => j.id} itemName={(j) => j.name} onAdd={() => {}} card={(j) => <><p>{j.name}</p><p className="text-small text-muted">{j.late ? <Badge tone="alert">Late, {j.due}</Badge> : j.due}</p></>} />
```

```tsx
<Kanban label="Orders" loading columns={[{ id: 'new', title: 'To send', items: [] }, { id: 'sent', title: 'Sent', items: [] }]} onChange={() => {}} itemKey={() => ''} itemName={() => ''} card={() => null} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Name of the board, for screen readers. |
| `columns` required | `KanbanColumn<T>[]` |  |  |
| `onChange` required | `(columns: KanbanColumn<T>[], moved: Moved) => void` |  | Receives every column, and what moved. |
| `itemKey` required | `(item: T) => string` |  |  |
| `itemName` required | `(item: T) => string` |  | What is announced while it moves. |
| `card` required | `(item: T) => ReactNode` |  | Content of a card: a name, then one or two details. |
| `onOpen` | `(item: T) => void` |  | Pressing a card opens it. |
| `onAdd` | `(column: string) => void` |  | Adds a plus at the bottom of each column. |
| `loading` | `boolean` |  | Grey cards while they arrive. Give the columns with their titles when they are known. |

## SortableList

A List people put in their own order: with the pointer, a finger, the keyboard, or the menu of the handle.

- Use it when: Priorities, steps of a plan, a playlist, columns to show.
- Not for: An order the app decides or that people read by date or by name: use List. Several lists: use Kanban.

```tsx
const [steps, setSteps] = useState([{ id: 'a', name: 'Read the chapter', minutes: 12 }, { id: 'b', name: 'Solve three problems', minutes: 25 }, { id: 'c', name: 'Explain it aloud', minutes: 5 }])
<SortableList label="Steps" items={steps} onChange={setSteps} itemKey={(s) => s.id} itemName={(s) => s.name} row={(s) => ({ title: s.name, aside: `${s.minutes} min` })} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `items` required | `T[]` |  |  |
| `onChange` required | `(items: T[]) => void` |  | Receives the whole list in its new order. |
| `itemKey` required | `(item: T) => string` |  |  |
| `itemName` required | `(item: T) => string` |  | What is announced while it moves. |
| `row` required | `(item: T) => RowProps` |  | The props of ListItem, except `lead`: the handle takes its place. |
| `disabled` | `boolean` |  | Keeps the list readable and removes the handles. |

## Types

What goes in the props above. Import them with `import type`.

### KanbanColumn

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `title` required | `string` |  |
| `items` required | `T[]` |  |
| `limit` | `number` | More than this many things is too many. The count then turns to the alert color. |
