<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Text

Markdown from an agent, a file or a database.

`import { RichText } from '@/ds/text'`

## RichText

Text written in Markdown, with code and formulas.

- Use it when: Answers of the agent, a lesson, a note, anything stored as Markdown. HTML inside it is never run.
- Not for: Text of the interface: write it with the components. Text the user edits: use the rich text editor.

```tsx
<RichText>{`Stake a share of your capital that depends on your **edge**, such as $f = 0.1$.

- Two bad days in a row change nothing.
- Check the result with \`kelly(0.55, 1)\`.

| Edge | Stake |
|---|---:|
| 2% | 2% of capital |
| 10% | 10% of capital |`}</RichText>
```

```tsx
// A page of documentation: a named file with a line to notice, the same command for two tools, a callout, options.
<RichText reading links>{[
  '## Settings',
  '```json title="tamis.json" {2}\n{\n  "limit": 20\n}\n```',
  '```shell tab="npm"\nnpm install tamis\n```\n\n```shell tab="pnpm"\npnpm add tamis\n```',
  '> [!WARNING]\n> The file is read again at each run.',
  '```parameters\n--limit: number = 20\n  How many lines to print.\n```',
].join('\n\n')}</RichText>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `string` |  | Markdown. Tables and task lists work. `$x$` is a formula in the line, `$$x$$` on its own line. `> [!NOTE]` is a Callout. After the language of a code block: `title="app.ts"`, `{2,4-6}` for lines to notice, `tab="npm"` for CodeTabs. |
| `reading` | `boolean` |  | The reading font, larger, at a comfortable width. For a lesson or an article, not for a chat. Titles get an id: `<PageToc items={titlesOf(text)} />` lists them. |
| `links` | `boolean` |  | With `reading`: a link beside each title, that copies its address. For a documentation. |
| `top` | `1 \| 2 \| 3` | `2` | Level of the highest title of the text, whether it is written # or ##, so that the page keeps one h1. |
