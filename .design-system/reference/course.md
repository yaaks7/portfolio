# Something people learn

A course, lessons, exercises, cards to review. The parts are in `@/ds/learning`. No file in `patterns` shows these screens except the lesson, whose example is in [learning](components/learning.md): build the others from this page.

## Before you start

`Formula` is in the module `math`, `CodeEditor`, `CodeBlock` and `RunResult` in `code`, `RichText` in `text`. They are heavy, so a project often does not have them. Look in `src/ds`. If the course needs one that is missing, run the install script again with `--add=`, or give the command to the user when you cannot reach the script. Do not write a copy. Until it comes, use a `TextArea` for code and plain paragraphs for text, and say it.

## The screens

Two pages in the navigation: Courses, the home, and Review. More only when the request names them, such as Progress or Settings. A course and a lesson keep Courses as `current`.

With one course only, there is no list of courses. The home says what is left to do today: an `Opening` with one button, then the steps in the first `Cell` of the `Frame`, then the week and the figures. The course has its own entry in the navigation, so its page has no `Breadcrumbs`.

- **The courses.** `PageHeader`, then a `List`: title, "Next: variance" in `text`, "5 of 12" in `aside`, `href`, `arrow`. A finished course says "Finished" in `text`. One that is not open yet says "Opens 1 February" and keeps its link: its page shows what is in it. `CardGrid` only when each course has a picture. The course people opened last comes first. On top of a home, it is an `Opening` with "Resume".
- **One course.** `Breadcrumbs`, `PageHeader` with one sentence on what people will be able to do. Then `Columns sideFirst`: `CourseOutline progress` in the main part, with `label="Lessons"`, because the title of the page already names the course. In `side`: the primary button, "Start", "Continue" or "Start again", then a `KeyValue` for the length and the level. On a phone the button is in `dock` and no longer in `side`. `current` is the next lesson to read. The button follows it: "Start", then "Continue", then, when all the open lessons are done and others are locked, no button and "Next lesson on Friday" as a sentence in its place. "Start again", once everything is done, opens the first lesson and erases nothing.
- **A lesson.** `LessonPage` in an `AppShell` with `width="full"`, with `courseHref`: it is the way back to the course. The text, one or two `Callout`, then the `Quiz` in a `Section title="Questions"`, with `level={3}`. The exercise goes in `practice`, whose address is `#practice`: it stays beside the text, and on a phone it comes after the questions and before the next lesson. No `PageToc`: a lesson that needs one is two lessons.
- **A page of practice,** where people write code or long answers: no `LessonPage`, whose side is 420 pixels at most. An `AppShell` with `width="full"` and `fill`, a `SplitPane flush min={430}`, and in each side `className="px-[var(--ds-gutter)]"`. On the left `Breadcrumbs`, `PageHeader`, the text. On the right the `Exercise`, with an editor of 9 lines, so that the result shows without scrolling, and a `SaveState` under the editor. On a phone the two are one above the other: `fill={!narrow}`, with `useMedia(NARROW)`, so that the page scrolls as one.
- **A bank of exercises.** A `List` for each subject with its count in `title`, "Probability, 2 of 8 solved", and `SearchField` and `FilterBar` above. The level is plain text: a color would look like a result. The way back keeps the filters.
- **The review.** `Flashcards`, one card at a time, in a page with `width="reading"`. Under it, a `Section title="Later"` with a `List`: a few words that name the card, the lesson it comes from in `text`, the day it comes back in `aside`, the nearest first, five at most. The number of cards of today is the `count` of the page in the navigation. When all is done, `empty` says when the next card comes.
- **Notes of the reader.** On a computer, in `practice`: `Tabs keep`, "Practice" then "Notes". Below 860 pixels, with `useMedia(NARROW)`, a `Button` "Notes" in `actions` of `AppShell`, which opens a `Drawer`. A `TextArea`, and a `SaveState` under it, on the left. `note` of `LessonPage` is for a remark of the agent.
- **A lesson without a text yet,** because the sample or the author has not written it: no `locked`, which would take its link away. `length="No text yet"`, and its page says so with a `Placeholder`.
- **A lesson that is not open yet.** Its line in the outline has `locked="Opens Friday"`. Its address keeps the `LessonPage`, with its title and the outline, and a `Placeholder` with the same words instead of the text. No practice. The lesson before it has no `next`.

## The rules

- A lesson is done when its questions are finished, whatever the score. Without questions, when people press the link to the next one. Without either, a primary button "Mark as done" at the end of the text.
- What was missed in a `Quiz` becomes a card, due tomorrow. `Quiz` lists it at the end by itself.
- When a card comes back: "Again", today. "Good", in 3 days, then twice the last wait. "Easy", in 7 days, then three times. After "Again", a card starts from 3 days as a new one.
- `Quiz` and `Flashcards` have their own primary button, and so has an `Exercise`: "Check", "Show the answer", "Run". They do not count in the rule of one primary per screen, as the send button of a message does not. Nothing else is primary on such a page.
- The cards of `Flashcards` are chosen when the page opens. A grade changes the count in the navigation, not the list you gave.
- The answer can be opened from the start, and opening it does not count as solved. A prepared result that is right counts, with the line that says the code is not run.
- An answer that is a number or a formula: `TextField`. A number may be written 8/9, a formula is drawn under the field as people type, "How it reads". What cannot be read goes in `errors` of the `Form`. A wrong answer is one sentence in `result`, in `text-alert`.
- `Exercise`: the editor inside, a `RunResult` in `result`. When nothing runs the code yet, the button says "Show a sample result", not "Run".
- Code in a lesson has 34 characters per line at most, and 28 in a `CodeEditor`, whose letters are larger on a touch screen: that is what a phone shows. Above, it scrolls sideways.
- A new word is in `<strong>`, once, where it is explained. No capitals, no color.
- Order of two buttons at the top of a page: the primary one last. Everywhere else, first.
- A formula wider than its block scrolls sideways and hides its end. A phone leaves about 290 pixels, and Moire writes formulas large. Past about 12 signs on a line, cut it in two with `\\` in `aligned`, so that the result shows, and look at it at 390.
- Code that cannot run here, or a result that is a sample: one line in `text-muted` above it, "Sample result".
- While a lesson loads: `LessonPage` with the course, the outline if it is known, and `<Skeleton lines={8} />`. In error, a `Placeholder` replaces the text and the practice. The outline stays, without error of its own: when it is the one that failed, leave `outline` out.
- The curve of a function is `LineChart signature` with `emphasis="even"`. It is the subject of the lesson, not an effect on the text: one per lesson.
- An exercise in a language that the browser does not run asks for the number the code prints, in a `TextField`: that answer can be checked. The page says it in one line, in `text-muted`.
- Without a server, `localStorage` keeps all that people did: notes, the code of an exercise, lessons done, the day of each card. A note that a reload loses is not "Saved".
- Two values to compare, such as before and after: `BarChart across`.
