<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Feedback

What the system answers.

`import { Alert, notify } from '@/ds'`

## Alert

A message that stays in the page.

- Use it when: Something to know before going on: a limit, a failed payment, an account to confirm.
- Not for: The result of an action: use notify. One field that is wrong: use its `error`. An empty list: use Placeholder.

```tsx
<Alert title="Your trial ends on Friday" action={<Button size="sm">Choose a plan</Button>}>Your notes stay readable after that.</Alert>
<Alert tone="alert" title="The last payment failed">The bank refused the card ending in 4421.</Alert>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `'info' \| 'alert'` | `'info'` | alert: something is wrong or about to be. |
| `title` required | `string` |  |  |
| `children` | `ReactNode` |  |  |
| `action` | `ReactNode` |  | One small button. |
| `onClose` | `() => void` |  | Adds a close button. |

## notify

A short message in a corner. A function, not a tag: call it from anywhere.

- Use it when: The result of an action that is not visible on screen, above all with a way to undo it.
- Not for: Something the user must read or decide: use Alert or Dialog. A field that is wrong: use its `error`.

```tsx
<Button onClick={() => notify({ title: 'Task moved to Friday', action: { label: 'Undo', onClick: () => {} } })}>Move the task</Button>
<Button onClick={() => notify({ title: 'Not sent', text: 'The connection was lost. Your message is kept.', tone: 'alert' })}>Fail</Button>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  | What happened, in a few words. |
| `text` | `string` |  |  |
| `tone` | `'normal' \| 'alert'` | `'normal'` | alert: it failed. The message then stays until it is closed. |
| `action` | `{ label: string; onClick: () => void }` |  | Undo, above all. |
| `id` | `string` |  | Calling again with the same id replaces the message. |

## Placeholder

What takes the place of content that is empty or that failed.

- Use it when: A list without items, a search without result, a block that did not load. Tables and charts do it themselves.
- Not for: A message above content that is there: use Alert.

```tsx
<Placeholder kind="empty" title="No notes yet" action={<Button size="sm">Write the first one</Button>}>They will appear here, the newest first.</Placeholder>
<Placeholder kind="error" title="The notes did not load" action={<Button size="sm">Try again</Button>}>The connection was lost.</Placeholder>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `kind` required | `'empty' \| 'error'` |  |  |
| `title` required | `string` |  | empty: what is missing. error: what failed. Never "Oops". |
| `children` | `ReactNode` |  | What to do, or what will appear here. |
| `action` | `ReactNode` |  |  |
| `icon` | `ReactNode` |  | Another lucide icon element, for an empty state. |
| `page` | `boolean` |  | It is the whole page, as for an address that leads to nothing: the title becomes the h1. |

## Callout

A part of a text that stands out of it.

- Use it when: In a lesson, a guide or a documentation: a definition, an example, a warning, the one sentence to keep. One or two per page. In Markdown, RichText makes one from `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`.
- Not for: A message of the app: use Alert. Most of the text: then nothing stands out.

```tsx
<Callout kind="definition" title="Edge">The part of your capital you gain on average, per unit you stake.</Callout>
<Callout kind="warning">Past twice the best stake, you lose money in the long run, even when you are right.</Callout>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `kind` | `'note' \| 'tip' \| 'definition' \| 'example' \| 'warning' \| 'key'` | `'note'` |  |
| `title` | `ReactNode` |  |  |
| `children` required | `ReactNode` |  |  |

## Loader

A small mark that something runs.

- Use it when: Next to a word, for an action of a few seconds.
- Not for: A whole page: use Skeleton. A button: use its `loading`. More than ten seconds: use Progress.

```tsx
<Loader size={20} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `number` | `16` |  |

## Progress

How much is done.

- Use it when: A course, an upload, an import. Leave `value` out when the length is unknown.
- Not for: A level that goes up and down: use Gauge. A wait of less than two seconds: use `loading` on the component.

```tsx
<Progress label="Probability" value={0.4} detail="5 of 12 lessons" />
<Progress label="Import" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  |  |
| `value` | `number` |  | From 0 to 1. Without it, the bar moves on its own. |
| `detail` | `string` |  | Replaces the percentage. |
| `hideLabel` | `boolean` |  |  |
| `ring` | `boolean` |  | A circle, for a small place. |
| `size` | `number` | `56` | Pixels, for the circle. |

## Skeleton

Grey shapes in the place of what is coming.

- Use it when: The first load of a block whose shape is known. Most components do it themselves with `loading`. It can sit where the text will be, such as the `text` of PageHeader. A Stat without `value` draws its own.
- Not for: A refresh: keep the old content on screen. An action: use `loading` on the button.

```tsx
<Skeleton lines={3} />
<Skeleton height={160} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `lines` | `number` | `1` |  |
| `height` | `number` |  |  |

## SaveState

Says if the work is saved.

- Use it when: Editors and settings that save by themselves. Next to the title.
- Not for: A form with a button: the button shows it.

```tsx
<SaveState state="saved" detail="2 minutes ago" />
<SaveState state="failed" onRetry={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `state` required | `'unsaved' \| 'saving' \| 'saved' \| 'failed'` |  |  |
| `detail` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
