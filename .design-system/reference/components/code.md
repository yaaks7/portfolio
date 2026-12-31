<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Code

Showing and writing code.

`import { CodeBlock, Code } from '@/ds/code'`

## CodeBlock

Code to read and to copy.

- Use it when: Lessons, documentation, answers of the agent. The background stays dark in every mode.
- Not for: Code the user writes: use the code editor. The same thing for several tools or languages: use CodeTabs. One word in a sentence: use Code.

```tsx
<CodeBlock title="kelly.py" lang="python" marked={[3]} code={`def kelly(p, b):
    # share of the capital to stake
    return max(0, p - (1 - p) / b)

print(kelly(0.55, 1))`} />
```

```tsx
<CodeBlock lang="shell" code="npm install" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `code` required | `string` |  |  |
| `lang` | `string` |  | ts, tsx, js, jsx, python, sql, json, html, css, cpp, shell. Any other name shows plain text. |
| `title` | `string` |  | Name of the file, or what the code does. |
| `numbers` | `boolean` |  | Shows line numbers. When the text next to it refers to lines. |
| `marked` | `number[]` | `[]` | Lines to notice, from 1. |
| `maxHeight` | `number` |  | Pixels. The rest scrolls inside. |
| `actions` | `ReactNode` |  | Buttons next to "Copy": run, open. |

## Code

Code inside a sentence.

- Use it when: A name, a command, a value to type.
- Not for: More than a few words: use CodeBlock. Keys of the keyboard: use Kbd.

```tsx
<p>Set <Code>max_loss</Code> before you start.</p>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactNode` |  |  |

## CodeEditor

Code people write. It does not run it: the app does, and shows the result in RunResult.

- Use it when: An exercise, a playground, a formula, a query, a settings file.
- Not for: Code to read or to copy: use CodeBlock. A change to accept: use DiffBlock. A text: use RichEditor.

```tsx
const [code, setCode] = useState(`def kelly(p, b):
    # p: win chance, b: odds
    q = 1 - p
    return p - q / b
`)
<CodeEditor title="kelly.py" lang="python" value={code} onChange={setCode} onRun={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  | Name of the file, or what the code is for. Also its name for screen readers. |
| `value` | `string` |  |  |
| `defaultValue` | `string` | `''` | The first code, when the app only reads it with `onChange`. |
| `onChange` | `(code: string) => void` |  |  |
| `lang` | `string` |  | ts, tsx, js, jsx, python, sql, json, html, css, cpp. Any other name shows plain text. |
| `onRun` | `() => void` |  | Adds the button "Run", and Ctrl or Cmd with Enter. |
| `runButton` | `boolean` | `true` | false when the button is somewhere else, such as in an Exercise. The keys still work. |
| `running` | `boolean` |  |  |
| `readOnly` | `boolean` |  |  |
| `numbers` | `boolean` | `true` |  |
| `wrap` | `boolean` |  | Long lines continue below instead of scrolling. For text such as Markdown. |
| `lines` | `number` | `6` | Lines shown before it grows. |
| `maxHeight` | `number` | `480` | Pixels. The rest scrolls inside. |
| `placeholder` | `string` |  |  |
| `actions` | `ReactNode` |  | Small buttons on the right of the name: start again, a menu. |

## CodeTabs

The same code for several tools or several languages, one shown at a time. A choice holds for all the CodeTabs of the site that have the same label, and it is kept for the next visit.

- Use it when: npm or pnpm, JavaScript or Python: two to five ways to write one thing. In Markdown, RichText makes one from code blocks that follow each other with ```` ```shell tab="npm" ````.
- Not for: Several files of one example: use one CodeBlock with `title` for each. Parts of a page: use Tabs.

```tsx
<CodeTabs label="Install" tabs={[
  { label: 'npm', lang: 'shell', code: 'npm install tamis' },
  { label: 'pnpm', lang: 'shell', code: 'pnpm add tamis' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tabs` required | `{ label: string; code: string; /** As in CodeBlock. */ lang?: string }[]` |  | The first one shows until people choose. The same label everywhere: "npm", never "NPM" on another page. |
| `label` | `string` |  | What the code does. Read by screen readers. |

## DiffBlock

Code before and after, line by line.

- Use it when: What the agent wants to change in a file, the correction of an exercise.
- Not for: A sentence: use TextDiff. Code that did not change: use CodeBlock.

```tsx
<DiffBlock title="kelly.py" lang="python" before={`def kelly(p, b):
    return p - (1 - p) / b

print(kelly(0.55, 1))`} after={`def kelly(p, b):
    # never less than nothing
    return max(0, p - (1 - p) / b)

print(kelly(0.55, 1))`} actions={<Button size="sm">Keep it</Button>} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `before` required | `string` |  |  |
| `after` required | `string` |  |  |
| `lang` | `string` |  | Same names as CodeBlock. |
| `title` required | `string` |  | Name of the file. |
| `actions` | `ReactNode` |  | Buttons in the title bar: keep, undo. |
| `maxHeight` | `number` |  | Pixels. The rest scrolls inside. |

## Parameters

The options of a function, of a command or of a call: name, type, default, and what each one changes.

- Use it when: The reference part of a documentation, from two options. It reads without a sideways scroll on a phone. In Markdown, RichText makes one from a ```` ```parameters ```` block.
- Not for: Settings that people change here: use a form. Facts about one thing: use KeyValue.

```tsx
<Parameters label="Options of filter" items={[
  { name: 'where', type: 'string', required: true, about: 'The condition. A line stays when it is true.' },
  { name: '--limit', type: 'number', value: '20', about: 'How many lines to print. 0 prints them all.' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `Parameter[]` |  | What cannot be left out first, then the most used. |
| `label` | `string` |  | What they are the options of. Read by screen readers. |

## RunResult

What came out of a run: tests, printed text, or the error.

- Use it when: Under a CodeEditor.
- Not for: The result of an action of the app: use notify. The steps of the agent: use ToolCall.

```tsx
<RunResult tests={[{ name: 'kelly(0.55, 1.0)', ok: true, got: '0.10' }, { name: 'kelly(0.40, 2.0)', ok: true, got: '0.10' }, { name: 'kelly(0.30, 1.0)', ok: false, got: '-0.40', want: '0' }]} />
<RunResult output={'stake 0.10\ngrowth 0.005'} time="0.2 s" />
<RunResult error={'line 4, in kelly\nZeroDivisionError: division by zero'} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tests` | `Test[]` |  |  |
| `output` | `string` |  | What the code printed. |
| `error` | `string` |  | What stopped it, as the language says it. |
| `time` | `string` |  | How long it took, with its unit. |
| `running` | `boolean` |  |  |
| `empty` | `ReactNode` |  | Before the first run. By default nothing shows. |

## Types

What goes in the props above. Import them with `import type`.

### Parameter

| Field | Type | What it is |
|---|---|---|
| `name` required | `string` | As people type it: `limit`, `--by`, `user.name` for a value inside another one. |
| `type` | `string` | "string", "number", "'asc' \| 'desc'". |
| `required` | `boolean` | It fails without it. |
| `value` | `string` | What happens when it is left out, as people would type it. |
| `about` required | `ReactNode` | What it changes, then its limits. One to three sentences. |

### Test

| Field | Type | What it is |
|---|---|---|
| `name` required | `string` | The call, or what is checked in a few words. |
| `ok` required | `boolean` |  |
| `got` | `string` | What the code gave. |
| `want` | `string` | What was expected. Shown when the test fails. |
