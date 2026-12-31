<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Effects

The matter of the style in movement: a voice, a wait, a passage.

`import { EdgeLight, ImageReveal } from '@/ds/effects'`

## EdgeLight

Light that runs along the border of a block while something works on it, or that rises with a voice.

- Use it when: The block an agent is working on, when the work lasts more than three seconds: a card being written, a cell being filled. Composer already has it.
- Not for: Decoration: a border that is always lit says nothing. Rows of a table or a list. Loading a page: use Skeleton. A button: use its `loading`.

```tsx
const [busy, setBusy] = useState(true)
<div className="grid max-w-measure gap-6">
  <EdgeLight active={busy} after={0}>
    <Card title="Plan for the week"><p className="text-muted">{busy ? 'The agent moves two lessons to make room for the exam.' : 'Two lessons moved to Thursday.'}</p></Card>
  </EdgeLight>
  <div><Button onClick={() => setBusy(!busy)}>{busy ? 'Stop' : 'Start'}</Button></div>
</div>
```

```tsx
<div className="max-w-measure"><EdgeLight level={() => 0.45 + 0.4 * Math.sin(performance.now() / 210) * Math.sin(performance.now() / 530)}><Card title="Listening" text="The light follows the voice." /></EdgeLight></div>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `active` | `boolean` |  | The work is going on. The light waits for `after`, then runs until it is false again. |
| `level` | `Level` |  | Loudness from 0 to 1, or the function returned by `useLevel(stream)`. The light then rises along the bottom instead of running. |
| `after` | `number` | `3000` | Milliseconds of work before the light appears. Keep the default in a product. |
| `children` required | `ReactNode` |  | One block with a visible border: Card, Cell, Composer. |

## ImageReveal

The place of a picture an AI is making. The matter moves while it works, then lets the picture through.

- Use it when: A picture that takes more than two seconds to be made: generated, edited, enlarged.
- Not for: A photo that only has to load: use Picture. Several at once: show one, and Skeleton for the others.

```tsx
const [src, setSrc] = useState<string>()
<div className="grid max-w-sm gap-4">
  <ImageReveal alt="A harbour at dusk" generating={!src} src={src} ratio="4 / 3" />
  <div><Button onClick={() => setSrc(src ? undefined : 'harbour.jpg')}>{src ? 'Make another one' : 'Show the picture'}</Button></div>
</div>
```

```tsx
<div className="max-w-sm"><ImageReveal alt="A harbour at dusk" ratio="4 / 3" error="The model did not answer." onRetry={() => {}} /></div>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `src` | `string` |  | Address of the picture, once it exists. |
| `alt` required | `string` |  | What the picture shows. While it is being made, screen readers hear that it is on its way. |
| `generating` | `boolean` |  | The picture is being made. |
| `ratio` | `string` | `'1 / 1'` | Width and height, such as "4 / 3". Set it, so that nothing moves when the picture arrives. |
| `error` | `string` |  | One sentence when it failed. A picture that cannot be loaded shows this state by itself. |
| `onRetry` | `() => void` |  |  |

## Scene

The first screen of a site: the matter of the style, large, behind a title. It draws itself once, then rests.

- Use it when: The top of a landing page, or a welcome screen. Give it `values` when the product has a series that means something.
- Not for: Inside an app: the chart or the face already carry the matter. Twice on a page. Behind long text.

```tsx
<Scene>
  <h2 className="ds-title-1 max-w-[12em]">Learn a little every day</h2>
  <p className="mt-5 max-w-[30em] text-muted">Short lessons that remember what you forget.</p>
  <div className="mt-8 flex flex-wrap gap-3"><Button variant="primary" size="lg">Start</Button><Button size="lg">See a lesson</Button></div>
</Scene>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactNode` |  | Title, one sentence, one or two buttons. They keep the light away from the words. |
| `values` | `number[]` |  | The series that is drawn, at least 20 numbers. Without it, a neutral one. |
| `low` | `boolean` |  | Leaves room for what comes next in the first screen: the projects of a portfolio, the product itself. |

## ViewWave

Carries one view into another. A wave leaves the button that was pressed and uncovers the next view.

- Use it when: A strong moment inside one block: opening a review card, finishing a lesson, confirming an order.
- Not for: Every change of page or of tab: it becomes tiring. A wait: use EdgeLight or Skeleton. Blocks taller than the screen. Two views of different heights: the page would jump, so give both the same `min-h-`.

```tsx
const [done, setDone] = useState(false)
<ViewWave view={done ? 'done' : 'question'}>
  {done
    ? <div className="grid min-h-72 content-center justify-items-center gap-4 bg-surface p-8 text-center"><p className="ds-title-2">Lesson finished</p><p className="text-muted">Twelve words learned today.</p><Button onClick={() => setDone(false)}>Go back</Button></div>
    : <div className="grid min-h-72 content-center justify-items-center gap-4 border border-line p-8 text-center"><p className="ds-title-3">One question left</p><p className="text-muted">What does a moving average remove?</p><Button variant="primary" onClick={() => setDone(true)}>The noise</Button></div>}
</ViewWave>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `view` required | `string` |  | Names what is shown. The wave starts when it changes. |
| `children` required | `ReactNode` |  | The view of that name, with a background of its own. |
| `onDone` | `() => void` |  |  |

## VoiceRing

A ring that moves with a voice. It says who is talking and what the agent is doing.

- Use it when: The middle of a voice screen, when the agent has no face in the product. `Voice` shows it with `look="ring"`.
- Not for: A screen that already shows a large AgentFace or a chart with `signature`. A small size: under 160 pixels use AgentFace.

```tsx
const [state, setState] = useState<'idle' | 'listening' | 'thinking' | 'speaking' | 'attention'>('listening')
const level = () => 0.35 + 0.35 * Math.sin(performance.now() / 190) * Math.sin(performance.now() / 470)
<div className="grid justify-items-center gap-4">
  <VoiceRing name="Agent" state={state} level={level} />
  <Segments label="State" value={state} onChange={setState} options={[{ value: 'idle', label: 'Idle' }, { value: 'listening', label: 'Listens' }, { value: 'thinking', label: 'Thinks' }, { value: 'speaking', label: 'Speaks' }]} />
</div>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  | Name of the agent in this product. Screen readers hear the name and the state. |
| `state` | `FaceState` | `'idle'` |  |
| `level` | `Level` |  | Loudness from 0 to 1, or the function returned by `useLevel(stream)`. |
| `size` | `number` | `280` | Pixels, from 160 to 420. |
