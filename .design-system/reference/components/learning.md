<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Learning

Lessons, exercises, questions and cards to remember.

`import { CourseOutline, Exercise } from '@/ds/learning'`

## CourseOutline

The lessons of a course, with what is done and where the person is.

- Use it when: The page of a course, and the side of a lesson.
- Not for: The titles inside one lesson: use PageToc. Steps of a form: use Steps.

```tsx
<CourseOutline label="Probability" current="kelly" progress chapters={[
  { title: 'Before you bet', lessons: [{ id: 'ev', title: 'Expected value', href: '/ev', done: true, length: '9 min' }, { id: 'ruin', title: 'Variance and ruin', href: '/ruin', done: true, length: '14 min' }] },
  { title: 'The stake', lessons: [{ id: 'kelly', title: 'How much to bet', href: '/kelly', length: '12 min' }, { id: 'part', title: 'Fractional Kelly', href: '/part', length: '8 min' }, { id: 'many', title: 'Correlated bets', locked: true }] },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Name of the course. |
| `chapters` required | `Chapter[]` |  | One without a title when the course has no chapters. |
| `current` | `string` |  | Id of the lesson that is open, or, on the page of the course, of the next one to read. |
| `progress` | `boolean` |  | Shows how much of the course is done, above the list. |

## Exercise

Something to do: the question, the place to answer, hints one at a time, then the answer.

- Use it when: The practice of a lesson. In `Tabs`, give them `keep`, so that the answer stays. The place to answer is a CodeEditor, a field, or a Quiz.
- Not for: Questions with ready answers and nothing else: use Quiz alone.

```tsx
<Exercise title="Your turn" text={<>Write <Code>kelly(p, b)</Code>. When the edge is negative, the answer is to bet nothing.</>}
  hints={['What does the formula give when p is 0.3?', 'Compare it with zero before you return it.']}
  answer={<CodeBlock lang="python" code="return max(0, p - (1 - p) / b)" />}
  actions={<Button variant="primary" icon={<Play />}>Run the tests</Button>}
  result={<RunResult tests={[{ name: 'kelly(0.55, 1.0)', ok: true, got: '0.10' }, { name: 'kelly(0.30, 1.0)', ok: false, got: '-0.40', want: '0' }]} />}>
  <CodeEditor title="kelly.py" lang="python" lines={4} defaultValue={'def kelly(p, b):\n    q = 1 - p\n    return p - q / b\n'} />
</Exercise>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `ReactNode` |  | "Your turn", or what people build. On a phone it is all that says that the text is over. |
| `text` | `ReactNode` |  | What to do, in one or two sentences. |
| `children` required | `ReactNode` |  | The place to answer. |
| `result` | `ReactNode` |  | What the answer gave: a RunResult, a sentence. It comes under the buttons, so that they do not move when it changes. |
| `hints` | `ReactNode[]` | `[]` | From the vaguest to the clearest. |
| `answer` | `ReactNode` |  | Hidden until the person asks. |
| `actions` | `ReactNode` |  | The button that checks the answer. |
| `solved` | `ReactNode` |  | Replaces the hints: what to say once it is right. |

## Flashcards

Cards to remember: a question, then its answer, then how it went. It shows the cards you give, in their order: choose those of today yourself.

- Use it when: Words, formulas, facts to review every day. "Again" puts the card back at the end.
- Not for: Ready answers to choose from: use Quiz. A deck to look at: use Carousel.

```tsx
<Flashcards label="Review" cards={[
  { id: 'kelly', front: 'The best share of your capital to stake?', back: <Formula tex="f^* = p - \frac{1-p}{b}" /> },
  { id: 'half', front: 'Why do people stake half of Kelly?', back: 'Three quarters of the growth, for half of the swings.' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `cards` required | `Flashcard[]` |  |  |
| `onGrade` | `(id: string, grade: Grade) => void` |  | Tells how each card went, so that the app plans the next review. A card graded `again` comes back and is graded once more: the last grade counts. "Start again", at the end, is only practice and does not call it. |
| `onEnd` | `() => void` |  | The last card is done. |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  | Said when there is no card. |

## LessonPage

A lesson: the course on the left, the text in the middle, the practice on the right. Below 1100 pixels the course opens from a button, and below 820 the practice comes after the text, before the next lesson. The parts of the text all have the same width. A practice taller than the window scrolls by itself. While it loads: keep `course` and `outline`, "Lesson" as the title, and `<Skeleton lines={8} />` in place of the text.

- Use it when: A course read on a screen. Put it in an AppShell with `width="full"`. Formulas and code in the text need the modules `text`, `math` and `code`.
- Not for: An article without a course: use PageHeader and RichText with `reading`.

```tsx
<LessonPage title="How much to bet" course="Probability" courseHref="/probability" place="lesson 3 of 5"
  outline={<CourseOutline label="Probability" current="kelly" chapters={[{ lessons: [{ id: 'ruin', title: 'Variance and ruin', href: '/ruin', done: true }, { id: 'kelly', title: 'How much to bet', href: '/kelly' }] }]} />}
  previous={{ title: 'Variance and ruin', href: '/ruin' }} next={{ title: 'Fractional Kelly', href: '/part' }}>
  <RichText reading>{`You have an edge. The question is what share of your capital to put behind it.

$$f^* = p - \\frac{1-p}{b}$$

Bet too little and the edge is wasted. Bet too much and a losing streak ruins you.`}</RichText>
  <Callout kind="key">Stake the edge, not the hope.</Callout>
</LessonPage>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `ReactNode` |  |  |
| `course` required | `string` |  | Name of the course. |
| `courseHref` | `string` |  | The page of the course. Its name becomes a link. |
| `place` | `ReactNode` |  | Such as "lesson 3 of 5". |
| `outline` | `ReactNode` |  | A CourseOutline. |
| `children` required | `ReactNode` |  | RichText, charts, Callout, Quiz. |
| `practice` | `ReactNode` |  | An Exercise. It stays in view while the text scrolls. Its address is `#practice`. With notes too: `Tabs keep`, "Practice" then "Notes". |
| `note` | `ReactNode` |  | Under the practice, such as a remark of the agent. |
| `previous` | `{ title: string; href: string }` |  |  |
| `next` | `{ title: string; href: string }` |  | Leave it out while the next lesson is locked: the outline says when it opens. |

## Quiz

Questions with ready answers, one at a time, each with its explanation. The result lists what was missed, with the answer given and the right one.

- Use it when: At the end of a lesson, to check what stays.
- Not for: An exam where answers come at the end, or an opinion: use a Form with RadioGroup.

```tsx
<Quiz label="Check" questions={[
  { id: 'a', title: 'You win 55% of the time and double your stake. What share do you bet?', answer: 1, text: 'The edge is 0.55 − 0.45, so 10% of the capital.', options: [{ label: '5%' }, { label: '10%' }, { label: '55%', why: 'That is how often you win, not how much you gain.' }] },
  { id: 'b', title: 'What makes the best stake smaller?', answer: [0, 2], text: 'Both make the edge smaller, or less sure.', options: [{ label: 'Lower odds' }, { label: 'A larger capital', why: 'The stake is a share, so its size does not matter.' }, { label: 'A win chance you only guess' }] },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `questions` required | `Question[]` |  |  |
| `level` | `2 \| 3` | `2` | 3 when a Section around it has its own title. |
| `onAnswer` | `(id: string, right: boolean) => void` |  | After each question. |
| `onEnd` | `(right: number) => void` |  | After the last one, with the number of right answers. |
| `onRestart` | `() => void` |  | "Start again". The next answers call `onAnswer` too. |

## Types

What goes in the props above. Import them with `import type`.

### Chapter

| Field | Type | What it is |
|---|---|---|
| `title` | `string` |  |
| `lessons` required | `Lesson[]` |  |

### Lesson

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `title` required | `string` |  |
| `href` | `string` |  |
| `done` | `boolean` |  |
| `locked` | `boolean \| string` | Opens later. A text says when, or after what: "Opens Friday". Its page says the same in a Placeholder. |
| `length` | `string` | Such as "12 min". In the side of a lesson, only the lessons that are left show it. |

### Flashcard

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `front` required | `ReactNode` |  |
| `back` required | `ReactNode` |  |

### Grade

`'again' | 'good' | 'easy'`

### Question

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `title` required | `ReactNode` |  |
| `options` required | `{ label: ReactNode; why?: ReactNode }[]` |  |
| `answer` required | `number \| number[]` | Place of the right option, from 0. Several places for several answers. |
| `text` | `ReactNode` | Shown once the question is checked. |
