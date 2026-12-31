<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Charts

Curves, bars and other drawn numbers.

`import { LineChart, BarChart } from '@/ds/charts'`

## LineChart

How one thing changes over time.

- Use it when: Weight, money, temperature, visits: a value with a date. With `signature`, it carries the light of the style, once per screen.
- Not for: Comparing categories: use BarChart. Several lines: use SeriesChart. A trend inside a table or a list: use Sparkline.

```tsx
<LineChart label="Steps, last week" height={240} xTicks={3} data={[{ x: 'Mon', y: 6200 }, { x: 'Tue', y: 8100 }, { x: 'Wed', y: 7400 }, { x: 'Thu', y: 9800 }, { x: 'Fri', y: 9100 }, { x: 'Sat', y: 12400 }, { x: 'Sun', y: 10900 }]} formatY={(v) => number(v)} />
```

```tsx
<LineChart lowIsBetter label="Time on 10 km, last six races" height={240} xTicks={2} note="Higher is faster" goal={{ value: 50, label: 'Goal, 50 min' }} data={[{ x: 'May', y: 58 }, { x: 'Jun', y: 57 }, { x: 'Jul', y: 55 }, { x: 'Aug', y: 56 }, { x: 'Sep', y: 53 }, { x: 'Oct', y: 52 }]} formatY={(v) => `${v} min`} />
```

```tsx
<LineChart label="Loading" data={[]} loading height={200} />
```

```tsx
<LineChart label="Weight" data={[]} height={200} empty={{ title: 'Not enough data', text: 'The curve starts after two entries.' }} />
```

```tsx
<LineChart label="Weight" data={[]} height={200} error="The scale did not answer." onRetry={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | What is measured and when: "Weight, last 90 days". Shown above the chart, or only read aloud with `header` or `signature`. |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. |
| `data` required | `Point[]` |  |  |
| `formatY` | `(y: number) => string` | `String` |  |
| `formatTick` | `(y: number) => string` | `formatY` | Shorter format for the axis. |
| `height` | `number` | `320` |  |
| `signature` | `boolean` |  | Draws the matter of the style. One per screen, on the chart the screen is about. |
| `emphasis` | `'recent' \| 'even'` | `'recent'` | `recent` for time series, where now matters most. `even` for a function or a curve where the whole shape matters. |
| `tone` | `'normal' \| 'alert'` | `'normal'` |  |
| `header` | `ReactNode` |  | Title and big number laid over the top left. The curve moves down to leave them free. |
| `marks` | `{ at: number \| 'high' \| 'low'; label: string }[]` | `[]` | Labels on chosen points. "high" finds the highest point. A number, with `signature`, also draws a dotted line down to the axis. |
| `goal` | `{ value: number; label: string }` |  | The value to reach, as a dashed line with its name: `goal={{ value: 210, label: 'Goal, 3 h 30' }}`. |
| `lowIsBetter` | `boolean` |  | Turns the axis over, so that a curve that goes up is always good news: a pace, a delay, a weight to lose. Say it in `note`. |
| `note` | `string` |  | One line under the curve that explains how to read it. |
| `xTicks` | `number` | `0` | Number of labels on the horizontal axis. 0 hides it. |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |

## BarChart

Compares amounts.

- Use it when: Spending by category, sales by month, votes. `across` when the names are long or when the order matters: put the largest first. Names that do not fit under the bars are left out, the pointer shows them all: with more than eight bars, give short ones, such as "12", and say what they count in `label`. `highlight` fades the other bars, so it is for one bar the text talks about, not for the current week: that is `now`.
- Not for: A change over many days: use LineChart. Parts of one total: use ShareChart.

```tsx
<BarChart label="Rain by month" data={[{ label: 'Jan', value: 54 }, { label: 'Feb', value: 41 }, { label: 'Mar', value: 48 }, { label: 'Apr', value: 63 }, { label: 'May', value: 72 }, { label: 'Jun', value: 38 }]} format={(v) => `${v} mm`} />
```

```tsx
<BarChart across label="Spending in March" data={[{ label: 'Rent', value: 820 }, { label: 'Food', value: 312 }, { label: 'Transport', value: 96 }, { label: 'Books', value: 44 }]} format={(v) => money(v, { currency: 'EUR', digits: 0 })} highlight="Food" />
```

```tsx
<BarChart label="Orders" parts={['Shop', 'Online']} data={[{ label: 'Mon', value: [12, 20] }, { label: 'Tue', value: [9, 26] }, { label: 'Wed', value: [15, 18] }, { label: 'Thu', value: [11, 31] }, { label: 'Fri', value: [22, 38] }]} />
```

```tsx
<BarChart label="Distance by week" now="Week 8" parts={['Run', { name: 'Still to run', tone: 'quiet' }]} data={[{ label: 'Week 6', value: [48, 0] }, { label: 'Week 7', value: [52, 0] }, { label: 'Week 8', value: [22, 36] }]} format={(v) => `${v} km`} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. Screen readers still hear it. |
| `height` | `number` | `260` |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |
| `data` required | `Bar[]` |  |  |
| `parts` | `Part[]` | `[]` | Names of the parts when each bar has several. Five at most. For a plan: what is done, then `{ name: 'Still to do', tone: 'quiet' }`. |
| `grouped` | `boolean` |  | Puts the parts side by side to compare them. Without it they are stacked and the total can be read. |
| `across` | `boolean` |  | Horizontal bars, with the value at the end of each. |
| `highlight` | `string` |  | Label of the bar the text talks about. The others step back. |
| `now` | `string` |  | Label of the current day, week or month: its name is in strong letters under the bar. The other bars stay as they are. |
| `format` | `(value: number) => string` | `String` |  |
| `formatTick` | `(value: number) => string` | `format` |  |

## CandleChart

Prices with their opening, highest, lowest and closing values. A hollow body went up, a full body went down.

- Use it when: A market, when the range of each day matters.
- Not for: Anything that is not a price. The general direction: use LineChart.

```tsx
<CandleChart label="Price, last 12 days" data={[[90, 94, 88, 93], [93, 95, 91, 92], [92, 93, 86, 87], [87, 90, 85, 89], [89, 96, 89, 95], [95, 99, 94, 98], [98, 98, 92, 93], [93, 97, 92, 96], [96, 103, 95, 102], [102, 104, 99, 100], [100, 105, 99, 104], [104, 106, 101, 102]].map(([open, high, low, close], i) => ({ x: `Mar ${i + 1}`, open, high, low, close }))} />
```

```tsx
<CandleChart label="A trade, hour by hour" height={280} format={(v) => v.toFixed(1)} levels={[{ value: 88, label: 'Stop' }]}
  marks={[{ at: 2, label: 'Entry', value: 92.4 }, { at: 6, label: 'Exit', value: 97.2 }]}
  data={[[91, 93, 90, 92], [92, 94, 91, 91], [91, 93, 89, 93], [93, 95, 92, 94], [94, 96, 93, 96], [96, 98, 95, 95], [95, 99, 94, 97], [97, 98, 95, 96]].map(([open, high, low, close], i) => ({ x: `${9 + i}:00`, open, high, low, close }))} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. Screen readers still hear it. |
| `height` | `number` | `320` |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |
| `data` required | `Candle[]` |  |  |
| `marks` | `{ at: number; label: string; value: number }[]` | `[]` | Named moments, such as an entry and an exit: `at` is the place in `data`, `value` the price. Two, three at most. |
| `levels` | `{ value: number; label: string }[]` | `[]` | Prices to watch, drawn across: a stop, a target. |
| `format` | `(value: number) => string` | `String` |  |
| `formatTick` | `(value: number) => string` | `format` |  |
| `xTicks` | `number` |  |  |

## ChartFrame

What is around every chart: title, legend, table for screen readers, loading, error and empty states.

- Use it when: A chart that the system does not have. Draw it inside. Lines and dots: SVG, with `hue(0)` to `hue(4)`. Bars and areas: HTML elements, with `ink(0)` to `ink(4)` as their `background`, so that a style without colors can print a pattern.
- Not for: A chart the system has: they already contain it.

```tsx
<ChartFrame label="Hours by day" isEmpty={false} height={24} table={{ head: ['Day', 'Hours'], rows: [['Monday', '6'], ['Tuesday', '8']] }}>
  <svg viewBox="0 0 80 24" height="24" aria-hidden="true"><rect y="6" width="30" height="18" fill="var(--ds-series-1)" /><rect x="34" y="0" width="30" height="24" fill="var(--ds-series-1)" /></svg>
</ChartFrame>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. Screen readers still hear it. |
| `height` | `number` |  |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |
| `tone` | `'normal' \| 'alert'` |  |  |
| `isEmpty` required | `boolean` |  | true when there is nothing to draw. |
| `legend` | `{ name: string; color?: string }[]` |  |  |
| `mark` | `'fill' \| 'line' \| 'dot'` | `'fill'` | What the legend shows: a filled surface, a line or a dot. |
| `table` | `Table` |  | The same data in rows. A button shows it in place of the drawing. |
| `children` required | `ReactNode` |  | The drawing. It has the full width. |

## Heatmap

A table where the strength of the color is the value.

- Use it when: Finding when things happen: hours of the week, results by month and year.
- Not for: Exact values: use DataTable. Fewer than about twenty values: use BarChart.

```tsx
<Heatmap label="When you study" rows={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} cols={['8', '10', '12', '14', '16', '18', '20', '22']} values={[[0, 1, 0, 0, 1, 3, 4, 2], [0, 0, 1, 0, 2, 3, 5, 3], [1, 0, 0, 0, 0, 2, 4, 4], [0, 1, 0, 0, 1, 4, 5, 1], [0, 0, 0, 1, 0, 1, 0, 0], [2, 4, 5, 3, 1, 0, 0, 0], [1, 3, 4, 2, 2, 1, 3, 1]]} format={(v) => `${v} h`} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `loading` | `boolean` |  |  |
| `label` required | `string` |  | Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". |
| `error` | `string` |  |  |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. Screen readers still hear it. |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |
| `rows` required | `string[]` |  |  |
| `cols` required | `string[]` |  |  |
| `values` required | `(number \| null)[][]` |  | One line per row. null when nothing was measured. |
| `format` | `(value: number) => string` | `String` |  |
| `showValues` | `boolean` |  | Writes the values in the cells. For large cells, such as months and years. |

## ScatterChart

Shows if two measures move together.

- Use it when: Price and size, sleep and mood, effort and result.
- Not for: A value over time: use LineChart. A handful of points: use DataTable.

```tsx
<ScatterChart label="Sleep and mood, last 12 days" xLabel="Hours of sleep" yLabel="Mood out of 10" data={[[5.1, 3], [5.8, 4], [6.2, 6], [6.4, 5], [6.9, 6], [7, 8], [7.2, 7], [7.5, 7], [7.9, 9], [8.1, 8], [8.4, 9], [9.2, 7]].map(([x, y], i) => ({ x, y, label: `Day ${i + 1}` }))} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. Screen readers still hear it. |
| `height` | `number` | `300` |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |
| `data` required | `Dot[]` |  |  |
| `xLabel` required | `string` |  | What each axis measures, with its unit. |
| `yLabel` required | `string` |  |  |
| `formatX` | `(v: number) => string` | `String` |  |
| `formatY` | `(v: number) => string` | `String` |  |

## SeriesChart

Several lines on one scale, with their names at the end.

- Use it when: Comparing two to five things over time, or one thing with its target.
- Not for: Two units on the same chart: draw two charts. One line that is the subject of the screen: use LineChart with `signature`.

```tsx
<SeriesChart label="Hours of practice" x={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']} series={[{ name: 'Piano', values: [12, 14, 11, 18, 21, 24] }, { name: 'Drums', values: [8, 7, 9, 8, 12, 11] }, { name: 'Singing', values: [2, 3, 3, 5, 4, 6] }]} />
```

```tsx
<SeriesChart area label="Water in the tank" x={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} series={[{ name: 'Litres', values: [820, 760, 690, 910, 870, 640, 580] }]} goal={{ value: 500, label: 'Refill' }} format={(v) => `${number(v)} L`} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. Screen readers still hear it. |
| `height` | `number` | `280` |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |
| `x` required | `string[]` |  | Labels of the horizontal axis, one per value: days, months, steps. |
| `series` required | `Series[]` |  | One to five. More than five: keep the four that matter and add up the rest as "Other". |
| `area` | `boolean` |  | Fills under the line. For one amount that starts at zero: a stock, a volume of water. |
| `goal` | `{ value: number; label: string }` |  | A dashed line with its name: a target, a limit, an average. |
| `format` | `(value: number) => string` | `String` |  |
| `formatTick` | `(value: number) => string` | `format` | Shorter format for the axis. |
| `xTicks` | `number` |  | Most labels on the horizontal axis. Without it, as many as there is room for. |

## Sparkline

A trend the size of a word.

- Use it when: In a table, a list, next to a number.
- Not for: Reading exact values: use LineChart. Comparing two sparklines: each one has its own scale.

```tsx
<Sparkline label="Visits, last 12 weeks" values={[4, 6, 5, 8, 7, 9, 12, 10, 13, 12, 16, 18]} />
<Sparkline label="Sleep, last 7 nights" values={[7.4, 7.1, 6.8, 6.9, 6.1, 5.8, 5.6]} tone="alert" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read aloud with the first and the last value. |
| `values` required | `number[]` |  |  |
| `width` | `number` | `120` |  |
| `height` | `number` | `32` |  |
| `tone` | `'alert'` |  | alert: the trend is a problem. |

## ShareChart

The parts of one total.

- Use it when: A budget, a portfolio, time spent. Five parts at most: the smallest ones go together.
- Not for: Comparing amounts that do not add up: use BarChart. Shares that change over time: use BarChart with `parts`.

```tsx
<ShareChart label="Where the week goes" data={[{ label: 'Work', value: 41 }, { label: 'Sleep', value: 52 }, { label: 'Learning', value: 14 }, { label: 'Sport', value: 5 }, { label: 'Friends', value: 11 }, { label: 'Transport', value: 6 }, { label: 'Cooking', value: 4 }]} format={(v) => `${v} h`} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `loading` | `boolean` |  |  |
| `label` required | `string` |  | Title of the chart, shown above it. Say what is measured and when: "Weight, last 90 days". |
| `error` | `string` |  |  |
| `hideLabel` | `boolean` |  | Hides the title when the block around already says it. Screen readers still hear it. |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |
| `data` required | `{ label: string; value: number }[]` |  |  |
| `format` | `(value: number) => string` | `String` |  |

## Gauge

A level between two ends, with its limit.

- Use it when: A level that goes up and down: risk taken, battery, storage, noise.
- Not for: Something that ends at 100%: use Progress. A value without a limit: use Stat.

```tsx
<Gauge label="Storage" value={62} format={(v) => `${v}%`} />
<Gauge label="Risk taken" value={17.2} max={25} limit={20} format={(v) => `${v}%`} />
<Gauge label="Noise" value={84} max={120} limit={70} format={(v) => `${v} dB`} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  |  |
| `value` required | `number` |  |  |
| `min` | `number` | `0` |  |
| `max` | `number` | `100` |  |
| `limit` | `number` |  | Above it, the gauge turns to the alert color. |
| `format` | `(value: number) => string` | `String` |  |
| `size` | `number` | `200` | Width in pixels. |

## Types

What goes in the props above. Import them with `import type`.

### Point

| Field | Type | What it is |
|---|---|---|
| `x` required | `string` |  |
| `y` required | `number` |  |

### Bar

| Field | Type | What it is |
|---|---|---|
| `label` required | `string` |  |
| `value` required | `number \| number[]` | One number, or one per name in `parts`. |

### Part

`string | { name: string; tone?: 'quiet' | 'alert' }`

### Candle

| Field | Type | What it is |
|---|---|---|
| `x` required | `string` |  |
| `open` required | `number` |  |
| `high` required | `number` |  |
| `low` required | `number` |  |
| `close` required | `number` |  |

### Table

| Field | Type | What it is |
|---|---|---|
| `head` required | `string[]` |  |
| `rows` required | `(string \| number)[][]` |  |

### Dot

| Field | Type | What it is |
|---|---|---|
| `x` required | `number` |  |
| `y` required | `number` |  |
| `label` required | `string` |  |
| `group` | `string` |  |

### Series

| Field | Type | What it is |
|---|---|---|
| `name` required | `string` |  |
| `values` required | `(number \| null)[]` |  |
