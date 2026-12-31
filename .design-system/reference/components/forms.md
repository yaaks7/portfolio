<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Forms

What the user types or chooses.

`import { TextField, TextArea } from '@/ds'`

## TextField

One line of text.

- Use it when: Names, emails, titles, links. Set `type` and `autoComplete` so that the phone shows the right keyboard.
- Not for: More than one line: use TextArea. A number: use NumberField. A known list of answers: use Select or Combobox.

```tsx
<TextField label="Email" type="email" autoComplete="email" hint="We send the receipt there." />
<TextField label="Username" defaultValue="night owl" error="Use letters, numbers and dashes only." />
<TextField label="Weight" suffix="kg" inputMode="decimal" optional />
<TextField label="Shop name" defaultValue="Corner bakery" checking />
<TextField label="Invitation" defaultValue="B7-204" readOnly hint="Set when the account was created." />
<TextField label="Company" defaultValue="Not needed for you" disabled />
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
| `value` | `string` |  |  |
| `defaultValue` | `string` |  |  |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` |  | Gets the event of the browser: `(e) => setName(e.target.value)`. SearchField, NumberField, Select and the others get the value itself. |
| `prefix` | `ReactNode` |  | Unit or symbol before the value, such as $. |
| `suffix` | `ReactNode` |  | Unit after the value, such as kg. |
| `action` | `ReactNode` |  | One small quiet button at the end of the field. |
| `checking` | `boolean` |  | An async check is running. |
| `size` | `'md' \| 'lg'` | `'md'` |  |

## TextArea

Several lines of text. It grows with what is written.

- Use it when: A message, a description, notes.
- Not for: Text with bold, lists or titles: use the rich text editor. A message to the agent: use Composer.

```tsx
<TextArea label="What happened?" hint="Two or three sentences are enough." maxLength={400} />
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
| `maxLength` | `number` |  | Stops the text there, and shows the count when it gets close. |
| `rows` | `number` | `3` | Height before anything is written. |
| `value` | `string` |  |  |
| `defaultValue` | `string` |  |  |
| `onChange` | `ChangeEventHandler<HTMLTextAreaElement>` |  | Gets the event of the browser: `(e) => setNote(e.target.value)`. |

## NumberField

A number, with buttons to go up and down.

- Use it when: Quantities, amounts, ages, settings.
- Not for: Phone numbers, postcodes, card numbers: they are text, use TextField with inputMode="numeric". An answer that can be a fraction, such as 8/9: use TextField, this one keeps the digits only. A rough value on a scale: use Slider.

```tsx
const [n, setN] = useState<number | null>(2)
<NumberField label="Guests" value={n} onChange={setN} min={1} max={12} />
<NumberField label="Budget" defaultValue={1200} step={50} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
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
| `value` | `number \| null` |  |  |
| `defaultValue` | `number` |  |  |
| `onChange` | `(value: number \| null) => void` |  | Gives null when the field is empty. |
| `min` | `number` |  |  |
| `max` | `number` |  |  |
| `step` | `number` | `1` | What one press adds. People can still type any value between two steps. |
| `format` | `Intl.NumberFormatOptions` |  | Same options as Intl.NumberFormat: currency, percent, decimals. |
| `suffix` | `ReactNode` |  | Unit after the number, such as min. |
| `buttons` | `boolean` | `true` | Turn it off when people type big numbers and never step. |

## Select

One choice from a list that opens.

- Use it when: Five to about fifteen known answers.
- Not for: Two to four short answers: use Segments or RadioGroup, everything stays visible. A long list: use Combobox. Actions: use Menu.

```tsx
const [v, setV] = useState<string | null>('fr')
<Select label="Language" value={v} onChange={setV} options={[{ value: 'en', label: 'English' }, { value: 'fr', label: 'French' }, { value: 'es', label: 'Spanish' }]} />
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
| `options` required | `(Option \| OptionGroup)[]` |  | Options, or groups of options. |
| `value` | `string \| null` |  |  |
| `defaultValue` | `string` |  |  |
| `onChange` | `(value: string \| null) => void` |  |  |
| `placeholder` | `string` |  | Shown before a choice. |
| `size` | `'md' \| 'lg'` |  |  |

## Combobox

One choice from a long list, found by typing.

- Use it when: More than fifteen answers, or answers that come from a server: countries, people, places.
- Not for: Free text where any answer is fine: use TextField. Several choices: use TagsField.

```tsx
const [v, setV] = useState<string | null>(null)
<Combobox label="City" value={v} onChange={setV} options={[{ value: 'lyo', label: 'Lyon', hint: 'France' }, { value: 'lis', label: 'Lisbon', hint: 'Portugal' }]} />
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
| `onSearch` | `(query: string) => void` |  | Called while typing. Fetch the options and pass them back in `options`. Without it, the list filters itself. |
| `loading` | `boolean` |  | The options are on their way. |
| `empty` | `string` |  | Shown when nothing matches. |
| `placeholder` | `string` |  |  |
| `options` required | `Option[]` |  |  |
| `value` | `string \| null` |  |  |
| `defaultValue` | `string \| null` | `null` | The first value, when the form holds it. |
| `onChange` | `(value: string \| null) => void` |  |  |

## Checkbox

One thing to accept or to tick.

- Use it when: Accepting terms, an option saved with the form, a row to select.
- Not for: A setting that applies right away: use Switch. Several related boxes: use CheckboxGroup.

```tsx
<Checkbox label="Send me the summary every Monday" />
<Checkbox label="I accept the terms" error="Accept the terms to create the account." />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `ReactNode` |  |  |
| `hint` | `ReactNode` |  |  |
| `error` | `ReactNode` |  |  |
| `checked` | `boolean` |  |  |
| `defaultChecked` | `boolean` |  |  |
| `onChange` | `(checked: boolean) => void` |  |  |
| `indeterminate` | `boolean` |  | Some of the things it stands for are ticked, not all. |
| `disabled` | `boolean` |  |  |
| `required` | `boolean` |  |  |
| `name` | `string` |  |  |
| `hideLabel` | `boolean` |  | Only in a table, where the row says what it is. |

## CheckboxGroup

Several answers from a short list.

- Use it when: Up to about eight answers, any number of them.
- Not for: A long list: use TagsField. One answer only: use RadioGroup.

```tsx
const [v, setV] = useState(['mail'])
<CheckboxGroup label="Tell me by" value={v} onChange={setV} options={[{ value: 'mail', label: 'Email' }, { value: 'push', label: 'Notification' }, { value: 'sms', label: 'Text message', hint: 'Only for security.' }]} />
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
| `options` required | `Choice[]` |  |  |
| `value` | `string[]` |  |  |
| `defaultValue` | `string[]` |  |  |
| `onChange` | `(value: string[]) => void` |  |  |
| `cols` | `1 \| 2` | `1` | Two columns for short labels. One on a phone. |

## RadioGroup

One answer from a short list that stays visible.

- Use it when: Two to six answers people should compare before choosing.
- Not for: A view that changes right away: use Segments. Answers that need a title, a text and an icon: use ChoiceCards.

```tsx
<RadioGroup label="Delivery" defaultValue="home" options={[{ value: 'home', label: 'At home', hint: 'Tomorrow before noon' }, { value: 'shop', label: 'In a shop', hint: 'From 2 pm' }]} />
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
| `options` required | `Choice[]` |  |  |
| `value` | `string` |  |  |
| `defaultValue` | `string` |  |  |
| `onChange` | `(value: string) => void` |  |  |

## ChoiceCards

Choices big enough to hold a title, a text and a price or an icon.

- Use it when: A plan, a level, a goal: a choice that shapes what comes next.
- Not for: More than six choices, or answers of one or two words: use RadioGroup.

```tsx
<ChoiceCards label="Your goal" defaultValue="daily" options={[
  { value: 'daily', label: 'A little every day', hint: '15 minutes, seven days a week' },
  { value: 'deep', label: 'Long sessions', hint: 'Two hours, twice a week' },
]} />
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
| `options` required | `(Choice & { icon?: ReactNode; /** On the right: a price, a count. */ aside?: ReactNode })[]` |  |  |
| `value` | `string` |  |  |
| `defaultValue` | `string` |  |  |
| `onChange` | `(value: string) => void` |  |  |
| `cols` | `1 \| 2 \| 3` | `2` | One column on a phone. |

## Switch

Turns something on or off, right away.

- Use it when: Settings that apply without a save button.
- Not for: An option sent with a form: use Checkbox. Switching between two views: use Segments.

```tsx
<Switch label="Night mode" hint="From 9 pm to 7 am" defaultChecked />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `ReactNode` |  | Names the thing, not the action: "Night mode", never "Turn on night mode". |
| `hint` | `ReactNode` |  |  |
| `checked` | `boolean` |  |  |
| `defaultChecked` | `boolean` |  |  |
| `onChange` | `(checked: boolean) => void` |  |  |
| `disabled` | `boolean` |  |  |
| `name` | `string` |  |  |
| `hideLabel` | `boolean` |  |  |

## CodeField

A short code, one box per character. Pasting fills all the boxes.

- Use it when: The code received by message or shown by an authenticator app.
- Not for: Passwords and anything longer than eight characters.

```tsx
<CodeField label="Code sent to your phone" hint="It works for 10 minutes." onComplete={(code) => console.log(code)} />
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
| `length` | `number` | `6` |  |
| `value` | `string` |  |  |
| `onChange` | `(code: string) => void` |  |  |
| `onComplete` | `(code: string) => void` |  | Called once when the last box is filled. Check the code here, without a button. |
| `letters` | `boolean` |  | Also accepts letters. |

## FieldGroup

Fields that go together, under one title.

- Use it when: A form with more than five fields, or fields that only make sense together: an address, a card holder.
- Not for: A single choice with several answers: use RadioGroup.

```tsx
<FieldGroup title="Address" cols={2}>
  <TextField label="Postcode" autoComplete="postal-code" />
  <TextField label="City" autoComplete="address-level2" />
</FieldGroup>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` | `string` |  | Leave it out to only put fields side by side. |
| `text` | `ReactNode` |  | One sentence under the title. |
| `cols` | `1 \| 2 \| 3` | `1` | Side by side only when the fields are short and read together. One column on a phone. |
| `children` required | `ReactNode` |  |  |

## FileField

Files to send, dropped or chosen, with the state of each one.

- Use it when: Documents, photos, an import.
- Not for: A file inside a message to the agent: Composer has its own button.

```tsx
<FileField label="Photos of the room" accept="image/*" multiple hint="JPG or PNG, 10 MB each." onAdd={(files) => console.log(files)} files={[
  { id: '1', name: 'window.jpg', size: 2400000 },
  { id: '2', name: 'desk.jpg', size: 4100000, progress: 0.6 },
  { id: '3', name: 'door.tiff', size: 48000000, error: 'Too big. The limit is 10 MB.' },
]} onRemove={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Always visible. Never use the placeholder as a label. |
| `hint` | `ReactNode` |  | One line of help under the field. The error replaces it. |
| `error` | `ReactNode` |  | Says what is wrong and how to fix it. Setting it puts the field in error. |
| `optional` | `boolean` |  | Adds "optional" to the label. Required fields carry no mark. |
| `hideLabel` | `boolean` |  | Hides the label on screen but keeps it for screen readers. Only when the place makes it obvious, such as a search. |
| `disabled` | `boolean` |  |  |
| `name` | `string` |  | Key of the value in the form. The key of its message in `errors` of Form. The files themselves are not in the values: the app has them. |
| `files` | `FileItem[]` | `[]` | What to show under the zone. The first one is the cover, if the app says so in `hint`. The app owns the list and the upload. |
| `onAdd` required | `(files: File[]) => void` |  | Called with what was dropped or chosen. The browser does not check dropped files against `accept`: do it here. |
| `onRemove` | `(id: string) => void` |  |  |
| `accept` | `string` |  | Same as the HTML attribute: "image/*", ".pdf". |
| `multiple` | `boolean` |  |  |

## FilterBar

The filters in use, each one with its cross.

- Use it when: Above a List, a DataTable or a CardGrid that people narrow down with more than one choice.
- Not for: One choice among two to five views: use Segments. Tags people write: use TagsField.

```tsx
const [filters, setFilters] = useState([{ id: 'level', label: 'Level', value: 'Easy' }, { id: 'time', label: 'Length', value: 'Under 15 minutes' }])
<FilterBar filters={filters} count={filters.length ? 12 : 48} onRemove={(id) => setFilters(filters.filter((f) => f.id !== id))} onClear={() => setFilters([])}>
  <Menu trigger={<Button icon={<ListFilter />}>Filter</Button>} items={[{ label: 'Subject', items: [{ label: 'Maths', onSelect: () => setFilters([...filters.filter((f) => f.id !== 'subject'), { id: 'subject', label: 'Subject', value: 'Maths' }]) }, { label: 'Code', onSelect: () => setFilters([...filters.filter((f) => f.id !== 'subject'), { id: 'subject', label: 'Subject', value: 'Code' }]) }] }]} />
</FilterBar>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `filters` | `Filter[]` | `[]` | Leave the three out when the bar only holds a count or a way to sort. |
| `onRemove` | `(id: string) => void` |  |  |
| `onClear` | `() => void` |  |  |
| `order` | `ReactNode` |  | How the results are sorted: a Select with `hideLabel`. It stays at the end, next to the count. |
| `count` | `number \| string` |  | How many things are left. Always give it: it tells people the filter worked. A number says "12 results", a text says what you want: "12 objects". |
| `children` | `ReactNode` |  | What adds a filter: a Menu, or a Select for each kind, up to three. A Select shows its own value: leave `filters` out. From four kinds, one Button that opens a Drawer, with one entry in `filters` for each value chosen. |

## Form

Holds fields, sends their values, and shows what is wrong.

- Use it when: Every group of fields sent together. It keeps a comfortable width by itself.
- Not for: Settings that save one by one: use Switch and Select without a Form.

```tsx
<Form onSubmit={(values) => console.log(values)} errors={{ name: 'This name has no letters.', email: 'This address already has an account. Sign in instead.' }} actions={<Button type="submit" variant="primary">Create the account</Button>}>
  <TextField label="Name" name="name" required autoComplete="name" />
  <TextField label="Email" name="email" type="email" required autoComplete="email" />
</Form>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `id` | `string` |  | For a submit button outside the form, such as the `footer` of a Dialog: `<Button type="submit" form="price">`. |
| `onSubmit` | `(values: Record<string, unknown>) => void` |  | Called with the values by field name, once the browser checks pass. |
| `errors` | `Record<string, string>` | `{}` | What the server or the app refused, by field name. Each message shows under its field, and in a summary from two of them, and the first wrong field takes the focus. Use it for everything the app checks. `required` on a field is checked by the browser before that: choose one of the two for a whole form. |
| `failed` | `ReactNode` |  | The whole form failed, for example no connection. The message comes in sight by itself: no `notify` with it. |
| `actions` | `ReactNode` |  | The submit button first, then a way out. |
| `wide` | `boolean` |  | Uses all the width, for forms with columns. |
| `children` required | `ReactNode` |  |  |

## InlineEdit

A text that turns into a field when it is pressed. Enter saves, Escape gives the old text back.

- Use it when: Renaming a title, a file, a column where it is shown. Put it inside the heading: it takes its type.
- Not for: A form with several values: use TextField. A long text: use TextArea in a Dialog.

```tsx
const [name, setName] = useState('Trading desk')
<h2 className="ds-title-2"><InlineEdit label="Name of the project" value={name} onChange={setName} /></h2>
```

```tsx
<InlineEdit label="Name of the file" value="kelly.py" onChange={() => {}} check={(v) => (v.includes(' ') ? 'A file name has no space.' : undefined)} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | What is being renamed. Read by screen readers. |
| `value` required | `string` |  |  |
| `onChange` required | `(value: string) => void \| Promise<unknown>` |  | Called with the new text. Return a promise when it is saved elsewhere: if it fails, the field opens again. |
| `check` | `(value: string) => string \| undefined` |  | Says what is wrong, or nothing. An empty text is never accepted. |
| `placeholder` | `string` |  | Shown when there is no text yet. |
| `disabled` | `boolean` |  |  |

## Rating

Stars to give an opinion.

- Use it when: Reviews, how a session felt.
- Not for: A precise score: use NumberField or Slider. Showing an average: use Stars.

```tsx
const [n, setN] = useState(4)
<Rating label="How was the session?" value={n} onChange={setN} />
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
| `value` | `number` |  |  |
| `defaultValue` | `number` | `0` |  |
| `onChange` | `(value: number) => void` |  |  |
| `max` | `number` | `5` |  |

## Stars

An average note, to read.

- Use it when: Next to a product, a place, a course.
- Not for: Asking for a note: use Rating.

```tsx
<Stars value={4.3} count={128} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` required | `number` |  |  |
| `count` | `number` |  |  |
| `max` | `number` | `5` |  |

## Segments

Two to five short choices side by side, one always on. Four at most in the narrow list of a ListDetail.

- Use it when: Changing a view or a period right away: day, week, month.
- Not for: More than five choices: use Select. Sections of a page with their own content: use Tabs.

```tsx
const [v, setV] = useState('week')
<Segments label="Period" value={v} onChange={setV} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `options` required | `{ value: T; label: string; /** Shown before the word. */ icon?: ReactNode }[]` |  |  |
| `value` required | `T` |  |  |
| `onChange` required | `(value: T) => void` |  |  |
| `full` | `boolean` |  | Shares the width between the choices. For a phone. |

## TagsField

Several choices, shown as tags inside the field.

- Use it when: Topics, people to invite, labels. With `allowNew`, people can write their own.
- Not for: Fewer than eight known answers: use CheckboxGroup, everything stays visible.

```tsx
const [v, setV] = useState<string[]>(['maths'])
<TagsField label="Topics" value={v} onChange={setV} allowNew options={[{ value: 'maths', label: 'Maths' }, { value: 'music', label: 'Music' }, { value: 'cooking', label: 'Cooking' }]} />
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
| `onSearch` | `(query: string) => void` |  | Called while typing. Fetch the options and pass them back in `options`. Without it, the list filters itself. |
| `loading` | `boolean` |  | The options are on their way. |
| `empty` | `string` |  | Shown when nothing matches. |
| `placeholder` | `string` |  |  |
| `options` | `Option[]` | `[]` |  |
| `value` | `string[]` |  |  |
| `defaultValue` | `string[]` | `[]` | The first values, when the form holds them. |
| `onChange` | `(value: string[]) => void` |  |  |
| `allowNew` | `boolean` |  | Enter adds what was typed, even if it is not in the list. |

## Slider

A value on a scale, set by sliding.

- Use it when: A value where the exact number matters less than the feel: volume, a price range, a level.
- Not for: An exact number: use NumberField. A few named steps: use Segments.

```tsx
const [v, setV] = useState(40)
<Slider label="Volume" value={v} onChange={(x) => setV(x)} format={(x) => `${x}%`} />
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
| `value` | `T` |  | Two numbers make a range with two handles. |
| `defaultValue` | `T` |  |  |
| `onChange` | `(value: T) => void` |  |  |
| `onCommit` | `(value: T) => void` |  | Called when the handle is released. Save here, not in onChange. |
| `min` | `number` | `0` |  |
| `max` | `number` | `100` |  |
| `step` | `number` | `1` |  |
| `largeStep` | `number` |  | With Shift and an arrow, or Page up and Page down. Without it: ten steps, or a fifth of a short scale. |
| `format` | `(value: number) => string` | `String` |  |
| `ends` | `[string, string]` |  | Words under the two ends, such as "Easy" and "Hard". |

## SearchField

A field to look for something.

- Use it when: Filtering what is on the page, or searching a site.
- Not for: Choosing one answer from a list: use Combobox. Jumping anywhere in the app: use CommandPalette.

```tsx
const [q, setQ] = useState('')
<SearchField label="Search recipes" value={q} onChange={setQ} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Not shown, but read by screen readers. It is also the placeholder. |
| `value` required | `string` |  |  |
| `onChange` required | `(value: string) => void` |  |  |
| `placeholder` | `string` |  | Replaces the label in the empty field. |
| `checking` | `boolean` |  |  |
| `size` | `'md' \| 'lg'` |  |  |

## PasswordField

A password, with a button to read what was typed.

- Use it when: Signing in, or choosing a new password with its rules.
- Not for: A code received by message: use CodeField.

```tsx
<PasswordField label="Password" autoComplete="current-password" />
<PasswordField label="New password" autoComplete="new-password" rules={[{ text: '12 characters or more', ok: true }, { text: 'Not one of your old passwords', ok: false }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `disabled` | `boolean` |  |  |
| `name` | `string` |  | Key of the value in the form. |
| `value` | `string` |  |  |
| `defaultValue` | `string` |  |  |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` |  | Gets the event of the browser: `(e) => setName(e.target.value)`. SearchField, NumberField, Select and the others get the value itself. |
| `size` | `'md' \| 'lg'` |  |  |
| `label` required | `string` |  | Always visible. Never use the placeholder as a label. |
| `hint` | `ReactNode` |  | One line of help under the field. The error replaces it. |
| `error` | `ReactNode` |  | Says what is wrong and how to fix it. Setting it puts the field in error. |
| `optional` | `boolean` |  | Adds "optional" to the label. Required fields carry no mark. |
| `hideLabel` | `boolean` |  | Hides the label on screen but keeps it for screen readers. Only when the place makes it obvious, such as a search. |
| `checking` | `boolean` |  | An async check is running. |
| `autoComplete` required | `'current-password' \| 'new-password'` |  | current-password to sign in, new-password to choose one. Password managers need it. |
| `rules` | `{ text: string; ok: boolean }[]` |  | Shown while typing. The app decides what is ok. |

## Types

What goes in the props above. Import them with `import type`.

### Option

| Field | Type | What it is |
|---|---|---|
| `value` required | `string` |  |
| `label` required | `string` |  |
| `hint` | `string` | Smaller line under the label. |
| `icon` | `ReactNode` |  |
| `disabled` | `boolean` |  |

### OptionGroup

| Field | Type | What it is |
|---|---|---|
| `group` required | `string` |  |
| `options` required | `Option[]` |  |

### Choice

| Field | Type | What it is |
|---|---|---|
| `value` required | `string` |  |
| `label` required | `string` |  |
| `hint` | `ReactNode` | One line that helps to choose. |
| `disabled` | `boolean` |  |

### FileItem

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `name` required | `string` |  |
| `size` | `number` | Bytes. |
| `progress` | `number` | 0 to 1 while it uploads. Leave it out when it is done. |
| `error` | `string` | Why this file failed. |
| `preview` | `string` | Small picture shown instead of the icon. |

### Filter

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `label` required | `string` |  |
| `value` required | `string` |  |
