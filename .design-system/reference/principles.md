# Principles

When two rules seem to disagree, the first one in this list wins.

1. **People can use it.** Contrast, keyboard, visible focus, 44 pixels for a finger, reduced motion. No look is worth losing one of them.
2. **The content decides.** Start from what people came to know or do. If a piece of the screen does not help with that, remove it.
3. **One thing leads.** A screen has one subject, larger than the rest. When everything is important, nothing is.
4. **Quiet by default, one strong moment.** Plain type, thin lines, space. Then one place where the matter of the style shows, because it shows real data or a real subject.
5. **Real things.** The drawing comes from a series, the face from what the agent does, the figure from the database. Nothing pretends.
6. **The same thing looks the same.** Two buttons that do the same kind of thing are the same component, in this app and in the next one.
7. **Less, then stop.** Before you finish, remove one thing. If nobody would miss it, it was in the way.

## How to choose when you hesitate

- Between two components: the last column of the [index](index.md) decides.
- Between two sizes of type: the smaller one.
- Between a box and no box: no box.
- Between an icon and a word: the word.
- Between a color and no color: no color.
- Between a dialog and a page: the page, unless it is one short decision.
- Between showing and hiding: show what is used every day, put the rest in a `Menu`.
- Between two screens and one: one, if both fit without scrolling on a desktop.

If you still hesitate, take the simplest one and tell the user in one line what you chose and why.

## Words

The words are part of the design. Write them last and read them aloud.

- **Say the fact.** "You slept 7 h 48", not "Great night!". "3 orders are late", not "Attention needed".
- **A title says what is there.** "Invoices", "Thursday", "You are over your food budget". Not "Welcome back!" or "Overview".
- **A button says what happens.** "Send the invoice", "Delete the page". Not "OK", "Submit", "Confirm", "Learn more".
- **An error says what failed and what to do.** "The photo is over 10 MB. Choose a smaller one."
- **An empty place says what will come and how to start it.**
- Sentence case. No final period in titles, buttons and labels. No exclamation mark. No emoji.
- "You" for the user. The app does not say "I". The agent does.
- Figures carry a unit and a period: "42% of what you use", "€70 last month". An arrow alone says nothing.
- Dates as people say them: "Friday", "today, 9:41", then "12 March" when it is far.
- No word that fits any product: seamless, powerful, effortless, supercharge, unlock, elevate, smart, magic.
- The language of the interface is the one the user speaks to their customers. Ask once if it is not clear.

## Accessible by construction

Components bring the roles, the keyboard and the contrast. Four things are left to you:

- one `h1` per page, then `h2`, `h3` in order, whatever their size;
- a `label` for every field and every group, even when it is hidden with `hideLabel`;
- a text in `alt` that says what the picture shows, or `alt=""`;
- never a meaning carried by color alone.
