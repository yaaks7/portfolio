<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Editor

Text with titles, lists and links, written by people.

`import { RichEditor } from '@/ds/editor'`

## RichEditor

A text people write with titles, lists, links and code.

- Use it when: Notes, a lesson, a description, an article. The usual keys work, and so do the signs of Markdown: `## `, `- `, `> `.
- Not for: A short text without style: use TextArea. A message to the agent: use Composer. Text stored as Markdown that is only read: use RichText.

```tsx
const [note, setNote] = useState('<h2>What I keep</h2><p>Stake a share of the capital, <strong>never all of it</strong>. See <a href="https://example.com">the proof</a>.</p><ul><li><p>The edge decides the size.</p></li><li><p>Half of Kelly sleeps better.</p></li></ul>')
<RichEditor label="Note" value={note} onChange={setNote} />
<RichEditor label="Description" tools="short" placeholder="What should people know?" hint="A few lines are enough." />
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
| `value` | `string` |  | HTML. Tags the editor does not know are dropped, so a stored text cannot run code. Clean it on the server too if you show it elsewhere. |
| `defaultValue` | `string` | `''` | The first text, when the form holds it. |
| `onChange` | `(html: string) => void` |  | Receives HTML, and an empty text when nothing is written. |
| `placeholder` | `string` |  |  |
| `tools` | `'all' \| 'short'` | `'all'` | `short` keeps bold, italic, link and lists. |
| `readOnly` | `boolean` |  | Shows the text without the tools and without the frame. |
