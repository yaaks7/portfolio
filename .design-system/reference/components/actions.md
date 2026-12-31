<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Actions

What the user presses.

`import { Button, IconButton } from '@/ds'`

## Button

Starts an action.

- Use it when: The user does something: save, send, add, delete. One primary per screen or dialog.
- Not for: Going to another page: use ButtonLink. Turning something on or off: use Switch or ToggleButton.

```tsx
<Button variant="primary" icon={<Plus />}>New note</Button>
<Button>Edit</Button>
<Button variant="danger">Delete the account</Button>
<Button variant="quiet">Skip</Button>
```

```tsx
const [busy, setBusy] = useState(false)
<Button variant="primary" loading={busy} onClick={() => { setBusy(true); setTimeout(() => setBusy(false), 1600) }}>Press to load</Button>
<Button loading>Saving</Button>
<Button variant="primary" disabled>Send</Button>
<Button disabled>Edit</Button>
```

```tsx
<Button size="sm">Small</Button>
<Button>Medium</Button>
<Button size="lg" variant="primary">Large</Button>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'quiet' \| 'danger'` | `'secondary'` | primary: the one main action of the screen. secondary: the rest. quiet: toolbars and rows. danger: destroys something. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | sm: bars, rows, a message. A finger still has 44 pixels around it. lg: the first screen of a site. |
| `icon` | `ReactNode` |  | A lucide icon element, shown before the label. |
| `full` | `boolean` |  | Fills the width of its container. |
| `loading` | `boolean` |  | Keeps the button in place and in focus while the action runs. |
| `keepFocus` | `boolean` |  | Stays in focus when its own press disables it, such as "Next" on the last page. |

## IconButton

A button with an icon alone. Its name shows when the pointer rests on it.

- Use it when: Repeated or well known actions where a word would crowd the screen: close, edit in a row, tools.
- Not for: The main action of a screen, or an icon people may not know: use Button with a word.

```tsx
<IconButton label="Archive" icon={<Archive />} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'quiet' \| 'danger'` | `'quiet'` | primary: the one main action of the screen. secondary: the rest. quiet: toolbars and rows. danger: destroys something. |
| `size` | `'sm' \| 'md' \| 'lg'` |  | sm: bars, rows, a message. A finger still has 44 pixels around it. lg: the first screen of a site. |
| `loading` | `boolean` |  | Keeps the button in place and in focus while the action runs. |
| `keepFocus` | `boolean` |  | Stays in focus when its own press disables it, such as "Next" on the last page. |
| `label` required | `string` |  | Says what it does. Read aloud, and shown on hover. |
| `icon` required | `ReactElement` |  | A lucide icon element. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` |  | Where the name appears. |

## ButtonGroup

Buttons that belong together, joined in one block.

- Use it when: Two to four actions of the same kind and the same weight, such as zoom in and zoom out.
- Not for: Choosing a value: use Segments. A primary next to a cancel: leave them apart.

```tsx
<ButtonGroup label="Zoom"><Button icon={<Minus />} aria-label="Zoom out" /><Button icon={<Plus />} aria-label="Zoom in" /></ButtonGroup>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `children` required | `ReactNode` |  | Button or IconButton elements, all of the same size. |

## ButtonLink

A link that looks like a button.

- Use it when: The main action of a page opens another page.
- Not for: Links inside a sentence: use Link.

```tsx
<ButtonLink href="/courses" variant="primary">See the courses</ButtonLink>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'quiet' \| 'danger'` | `'secondary'` | primary: the one main action of the screen. secondary: the rest. quiet: toolbars and rows. danger: destroys something. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | sm: bars, rows, a message. A finger still has 44 pixels around it. lg: the first screen of a site. |
| `icon` | `ReactNode` |  | A lucide icon element, shown before the label. |
| `full` | `boolean` |  | Fills the width of its container. |
| `href` required | `string` |  |  |
| `external` | `boolean` |  | Another site: opens in a new tab and shows an arrow. |

## CopyButton

Copies a text and says if it worked. A browser can refuse: show the text beside it, so that people can take it by hand.

- Use it when: Codes, links, addresses, code blocks.
- Not for: Text short enough to select by hand in a sentence.

```tsx
<CopyButton value="npm run dev" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` required | `string` |  | The text that goes to the clipboard. |
| `label` | `string` |  | Replaces the word "Copy". |
| `size` | `'sm' \| 'md'` | `'sm'` |  |
| `variant` | `'quiet' \| 'secondary'` | `'quiet'` | quiet: at the end of a line, in a bar. secondary: alone under a text. |
| `iconOnly` | `boolean` |  |  |

## Menu

A list of actions that opens from a button.

- Use it when: Actions that are used less often, or that would crowd a row: rename, move, delete.
- Not for: Choosing a value in a form: use Select. Only one or two actions: show the buttons.

```tsx
<Menu trigger={<IconButton label="More" icon={<Ellipsis />} />} items={[
  { label: 'Rename', icon: <Pencil /> },
  'separator',
  { label: 'Delete', icon: <Trash2 />, danger: true },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `trigger` required | `ReactElement` |  | One Button or IconButton. |
| `items` required | `MenuEntry[]` |  | From the most used to the least used. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` |  |
| `side` | `'top' \| 'bottom'` | `'bottom'` |  |
| `open` | `boolean` |  |  |
| `onOpenChange` | `(open: boolean) => void` |  |  |

## ContextMenu

The same menu, opened with a right click or a long press.

- Use it when: A shortcut for people who know it: files, messages, cards on a board.
- Not for: The only way to reach an action. Every item must also exist somewhere visible.

```tsx
<ContextMenu items={[{ label: 'Open' }, { label: 'Copy the link' }]}><p>Right click this line</p></ContextMenu>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `MenuEntry[]` |  |  |
| `children` required | `ReactNode` |  | The zone that reacts. |

## SplitButton

A button with its less common versions behind an arrow.

- Use it when: One action is right most of the time and the others are close to it: publish, or publish later.
- Not for: Actions that have nothing in common: use a Button and a Menu.

```tsx
<SplitButton variant="primary" items={[{ label: 'Schedule' }, { label: 'Save as a draft' }]}>Publish</SplitButton>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactNode` |  |  |
| `icon` | `ReactNode` |  | A lucide icon element, shown before the label. |
| `variant` | `'primary' \| 'secondary' \| 'quiet' \| 'danger'` | `'secondary'` | primary: the one main action of the screen. secondary: the rest. quiet: toolbars and rows. danger: destroys something. |
| `size` | `'sm' \| 'md' \| 'lg'` |  | sm: bars, rows, a message. A finger still has 44 pixels around it. lg: the first screen of a site. |
| `loading` | `boolean` |  | Keeps the button in place and in focus while the action runs. |
| `keepFocus` | `boolean` |  | Stays in focus when its own press disables it, such as "Next" on the last page. |
| `items` required | `MenuEntry[]` |  | The other versions of the action. |

## ToggleButton

A button that stays pressed.

- Use it when: An option that changes the view right away: follow, pin, mute, show the grid.
- Not for: A setting saved in a form: use Switch or Checkbox. One choice among several: use Segments.

```tsx
const [on, setOn] = useState(false)
<ToggleButton pressed={on} onChange={setOn} icon={<Star />}>Follow</ToggleButton>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `pressed` required | `boolean` |  |  |
| `onChange` required | `(pressed: boolean) => void` |  |  |
| `icon` | `ReactNode` |  |  |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `disabled` | `boolean` |  |  |
| `children` | `ReactNode` |  | Keep the same words in both states: "Follow", not "Following". The look says if it is on, and so does a screen reader. An icon that changes with it, a plus then a check, makes it clearer still. |
| `aria-label` | `string` |  | Needed when there is only an icon. |

## Toolbar

A row of tools that acts on what is next to it. One Tab stop, then the arrow keys.

- Use it when: Editors, image tools, a table with actions on the selection.
- Not for: Moving between pages: use Tabs or TopBar.

```tsx
<Toolbar label="Text">
  <ToolbarGroup><ToolbarButton label="Bold" icon={<Bold />} pressed /><ToolbarButton label="Italic" icon={<Italic />} /></ToolbarGroup>
  <ToolbarGroup><ToolbarButton label="Link" icon={<Link2 />} /></ToolbarGroup>
</Toolbar>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  |  |
| `children` required | `ReactNode` |  |  |

## ToolbarGroup

Tools that belong together.

- Use it when: Directly inside Toolbar.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactNode` |  |  |

## ToolbarButton

One tool.

- Use it when: Inside ToolbarGroup, instead of Button or IconButton.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  |  |
| `icon` | `ReactElement` |  |  |
| `pressed` | `boolean` |  | Set it for a tool that is on or off. |
| `onClick` | `() => void` |  |  |
| `disabled` | `boolean` |  |  |
| `children` | `ReactNode` |  | A word next to the icon, or instead of it. |

## Types

What goes in the props above. Import them with `import type`.

### MenuEntry

`MenuItem | 'separator' | { heading: string }`

### MenuItem

| Field | Type | What it is |
|---|---|---|
| `label` required | `string` |  |
| `icon` | `ReactNode` |  |
| `onSelect` | `() => void` |  |
| `href` | `string` | Makes it a real link. |
| `shortcut` | `string` | Shown on the right, such as "Ctrl K". The app must listen to the keys itself. |
| `danger` | `boolean` | Deletes or cancels something. Put it last, after a separator. |
| `disabled` | `boolean` |  |
| `checked` | `boolean` | Turns the item into a choice that can be on or off. The menu stays open. |
| `items` | `MenuEntry[]` | Opens a second menu. One level only. |
