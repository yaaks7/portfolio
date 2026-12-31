<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Overlays

What opens above the page.

`import { Dialog, ConfirmDialog } from '@/ds'`

## Dialog

A window above the page. The page waits until it closes.

- Use it when: A short task that must finish before going on: create, edit, share.
- Not for: A yes or no question: use ConfirmDialog. Long content or details of a row: use Drawer. A message: use notify.

```tsx
<Dialog
  trigger={<Button>New album</Button>} title="New album"
  footer={<><DialogClose><Button>Cancel</Button></DialogClose><Button type="submit" form="album" variant="primary">Create</Button></>}
>
  <Form id="album" onSubmit={() => {}}><TextField label="Name" name="name" required /></Form>
</Dialog>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `trigger` | `ReactElement` |  | The button that opens it. Leave it out when you control `open`. |
| `title` required | `string` |  |  |
| `description` | `ReactNode` |  | One sentence under the title. |
| `children` | `ReactNode` |  |  |
| `footer` | `ReactNode` |  | Cancel first, then the main action. On a phone they share the width. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |  |
| `open` | `boolean` |  |  |
| `onOpenChange` | `(open: boolean) => void` |  |  |
| `keepOpen` | `boolean` |  | A press outside does not close it. For a form with unsaved text. |

## ConfirmDialog

Asks before doing something that cannot be undone.

- Use it when: Deleting, leaving with unsaved work, sending money.
- Not for: Anything that can be undone: do it, then offer "Undo" with notify.

```tsx
<ConfirmDialog
  trigger={<Button variant="danger">Delete</Button>} title="Delete 12 photos?" confirm="Delete the photos" danger
  onConfirm={() => {}}
>They will be gone from every device.</ConfirmDialog>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `trigger` | `ReactElement` |  |  |
| `title` required | `string` |  | A question that names what is at stake, such as "Delete 12 photos?". |
| `children` | `ReactNode` |  | What happens if they say yes. |
| `confirm` required | `string` |  | Repeats the action: "Delete the photos". Never "OK" or "Yes". |
| `cancel` | `string` |  |  |
| `danger` | `boolean` |  |  |
| `onConfirm` required | `() => void \| Promise<unknown>` |  | Return a promise and the button waits for it. If it fails, the message of the error shows in the window. |
| `open` | `boolean` |  |  |
| `onOpenChange` | `(open: boolean) => void` |  |  |

## Drawer

A panel that slides from the side. On a phone it comes from the bottom and closes with a swipe.

- Use it when: Details of a row, filters, a cart, a long form that keeps the page in view.
- Not for: A short question: use ConfirmDialog. The main navigation: AppShell already does it.

```tsx
<Drawer trigger={<Button>Filters</Button>} title="Filters" footer={<Button variant="primary" full>Show 24 results</Button>}>
  <TextField label="City" />
</Drawer>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `trigger` | `ReactElement` |  |  |
| `title` required | `string` |  |  |
| `description` | `ReactNode` |  |  |
| `children` required | `ReactNode` |  |  |
| `footer` | `ReactNode` |  | Stays visible while the content scrolls. |
| `side` | `'right' \| 'left' \| 'bottom'` | `'right'` | On a phone it always comes from the bottom, except the left one. |
| `width` | `number` | `440` | Pixels, for a side panel. |
| `open` | `boolean` |  |  |
| `onOpenChange` | `(open: boolean) => void` |  |  |

## DialogClose

Makes a button close the window it is in.

- Use it when: Around the cancel button of a Dialog, or the button in the footer of a Drawer.
- Not for: ConfirmDialog, which has its own buttons.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactElement` |  |  |

## Lightbox

A row of pictures that open full size.

- Use it when: Photos, screenshots, scans that people want to see closely.
- Not for: A picture that only illustrates a text: use Picture.

```tsx
<Lightbox label="Photos of the place" images={[{ src: '/room.jpg', alt: 'Pale walls at noon' }, { src: '/harbour.jpg', alt: 'A harbour at dawn' }, { src: '/hills.jpg', alt: 'Hills after sunset', caption: 'From the back window.' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Names the set for screen readers. |
| `images` required | `LightboxImage[]` |  |  |

## Popover

A small panel attached to a button.

- Use it when: A short explanation, a filter, two or three fields that belong to one control.
- Not for: A list of actions: use Menu. A task that needs attention: use Dialog.

```tsx
<Popover trigger={<Button>How is it counted?</Button>} title="Streak">A day counts when you finish one lesson before midnight.</Popover>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `trigger` required | `ReactElement` |  | One Button or IconButton. |
| `title` | `string` |  |  |
| `children` required | `ReactNode` |  |  |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` |  |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` |  |
| `width` | `number` | `320` | Pixels. It never gets wider than the screen. |
| `open` | `boolean` |  |  |
| `onOpenChange` | `(open: boolean) => void` |  |  |
| `onHover` | `boolean` |  | Also opens when the pointer rests on the trigger. For an information icon. |

## HoverCard

A preview of a link, shown when the pointer rests on it.

- Use it when: A person, a source, a page people may want to check without leaving.
- Not for: Information that exists nowhere else. A phone never shows it.

```tsx
<p>Read <HoverCard href="/kelly" label="the lesson on stakes">A short lesson, 12 minutes.</HoverCard> first.</p>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `href` required | `string` |  |  |
| `label` required | `ReactNode` |  | The words of the link. |
| `children` required | `ReactNode` |  | What the card shows. |
| `width` | `number` | `300` |  |

## Tooltip

A few words that appear when the pointer rests on a control.

- Use it when: The name of an icon button, or a shortcut.
- Not for: Anything people need to know. It never shows on a phone. Use a hint, or Popover.

```tsx
<Tooltip text="Ctrl B"><Button>Bold</Button></Tooltip>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `text` required | `string` |  | At most six words. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` |  |
| `disabled` | `boolean` |  |  |
| `children` required | `ReactElement` |  | One element that can take the focus. |
