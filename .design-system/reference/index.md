<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Component index

Find the component here, then read its page for props and an example. If two seem to fit, the "Not for" column decides.

## Actions

What the user presses. Import from `@/ds`. Details: [actions.md](components/actions.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Button` | Starts an action. | The user does something: save, send, add, delete. One primary per screen or dialog. | Going to another page: use ButtonLink. Turning something on or off: use Switch or ToggleButton. |
| `IconButton` | A button with an icon alone. Its name shows when the pointer rests on it. | Repeated or well known actions where a word would crowd the screen: close, edit in a row, tools. | The main action of a screen, or an icon people may not know: use Button with a word. |
| `ButtonGroup` | Buttons that belong together, joined in one block. | Two to four actions of the same kind and the same weight, such as zoom in and zoom out. | Choosing a value: use Segments. A primary next to a cancel: leave them apart. |
| `ButtonLink` | A link that looks like a button. | The main action of a page opens another page. | Links inside a sentence: use Link. |
| `CopyButton` | Copies a text and says if it worked. A browser can refuse: show the text beside it, so that people can take it by hand. | Codes, links, addresses, code blocks. | Text short enough to select by hand in a sentence. |
| `Menu` | A list of actions that opens from a button. | Actions that are used less often, or that would crowd a row: rename, move, delete. | Choosing a value in a form: use Select. Only one or two actions: show the buttons. |
| `ContextMenu` | The same menu, opened with a right click or a long press. | A shortcut for people who know it: files, messages, cards on a board. | The only way to reach an action. Every item must also exist somewhere visible. |
| `SplitButton` | A button with its less common versions behind an arrow. | One action is right most of the time and the others are close to it: publish, or publish later. | Actions that have nothing in common: use a Button and a Menu. |
| `ToggleButton` | A button that stays pressed. | An option that changes the view right away: follow, pin, mute, show the grid. | A setting saved in a form: use Switch or Checkbox. One choice among several: use Segments. |
| `Toolbar` | A row of tools that acts on what is next to it. One Tab stop, then the arrow keys. | Editors, image tools, a table with actions on the selection. | Moving between pages: use Tabs or TopBar. |
| `ToolbarGroup` | Tools that belong together. | Directly inside Toolbar. |  |
| `ToolbarButton` | One tool. | Inside ToolbarGroup, instead of Button or IconButton. |  |

## Forms

What the user types or chooses. Import from `@/ds`. Details: [forms.md](components/forms.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `TextField` | One line of text. | Names, emails, titles, links. Set `type` and `autoComplete` so that the phone shows the right keyboard. | More than one line: use TextArea. A number: use NumberField. A known list of answers: use Select or Combobox. |
| `TextArea` | Several lines of text. It grows with what is written. | A message, a description, notes. | Text with bold, lists or titles: use the rich text editor. A message to the agent: use Composer. |
| `NumberField` | A number, with buttons to go up and down. | Quantities, amounts, ages, settings. | Phone numbers, postcodes, card numbers: they are text, use TextField with inputMode="numeric". An answer that can be a fraction, such as 8/9: use TextField, this one keeps the digits only. A rough value on a scale: use Slider. |
| `Select` | One choice from a list that opens. | Five to about fifteen known answers. | Two to four short answers: use Segments or RadioGroup, everything stays visible. A long list: use Combobox. Actions: use Menu. |
| `Combobox` | One choice from a long list, found by typing. | More than fifteen answers, or answers that come from a server: countries, people, places. | Free text where any answer is fine: use TextField. Several choices: use TagsField. |
| `Checkbox` | One thing to accept or to tick. | Accepting terms, an option saved with the form, a row to select. | A setting that applies right away: use Switch. Several related boxes: use CheckboxGroup. |
| `CheckboxGroup` | Several answers from a short list. | Up to about eight answers, any number of them. | A long list: use TagsField. One answer only: use RadioGroup. |
| `RadioGroup` | One answer from a short list that stays visible. | Two to six answers people should compare before choosing. | A view that changes right away: use Segments. Answers that need a title, a text and an icon: use ChoiceCards. |
| `ChoiceCards` | Choices big enough to hold a title, a text and a price or an icon. | A plan, a level, a goal: a choice that shapes what comes next. | More than six choices, or answers of one or two words: use RadioGroup. |
| `Switch` | Turns something on or off, right away. | Settings that apply without a save button. | An option sent with a form: use Checkbox. Switching between two views: use Segments. |
| `CodeField` | A short code, one box per character. Pasting fills all the boxes. | The code received by message or shown by an authenticator app. | Passwords and anything longer than eight characters. |
| `FieldGroup` | Fields that go together, under one title. | A form with more than five fields, or fields that only make sense together: an address, a card holder. | A single choice with several answers: use RadioGroup. |
| `FileField` | Files to send, dropped or chosen, with the state of each one. | Documents, photos, an import. | A file inside a message to the agent: Composer has its own button. |
| `FilterBar` | The filters in use, each one with its cross. | Above a List, a DataTable or a CardGrid that people narrow down with more than one choice. | One choice among two to five views: use Segments. Tags people write: use TagsField. |
| `Form` | Holds fields, sends their values, and shows what is wrong. | Every group of fields sent together. It keeps a comfortable width by itself. | Settings that save one by one: use Switch and Select without a Form. |
| `InlineEdit` | A text that turns into a field when it is pressed. Enter saves, Escape gives the old text back. | Renaming a title, a file, a column where it is shown. Put it inside the heading: it takes its type. | A form with several values: use TextField. A long text: use TextArea in a Dialog. |
| `Rating` | Stars to give an opinion. | Reviews, how a session felt. | A precise score: use NumberField or Slider. Showing an average: use Stars. |
| `Stars` | An average note, to read. | Next to a product, a place, a course. | Asking for a note: use Rating. |
| `Segments` | Two to five short choices side by side, one always on. Four at most in the narrow list of a ListDetail. | Changing a view or a period right away: day, week, month. | More than five choices: use Select. Sections of a page with their own content: use Tabs. |
| `TagsField` | Several choices, shown as tags inside the field. | Topics, people to invite, labels. With `allowNew`, people can write their own. | Fewer than eight known answers: use CheckboxGroup, everything stays visible. |
| `Slider` | A value on a scale, set by sliding. | A value where the exact number matters less than the feel: volume, a price range, a level. | An exact number: use NumberField. A few named steps: use Segments. |
| `SearchField` | A field to look for something. | Filtering what is on the page, or searching a site. | Choosing one answer from a list: use Combobox. Jumping anywhere in the app: use CommandPalette. |
| `PasswordField` | A password, with a button to read what was typed. | Signing in, or choosing a new password with its rules. | A code received by message: use CodeField. |

## Overlays

What opens above the page. Import from `@/ds`. Details: [overlays.md](components/overlays.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Dialog` | A window above the page. The page waits until it closes. | A short task that must finish before going on: create, edit, share. | A yes or no question: use ConfirmDialog. Long content or details of a row: use Drawer. A message: use notify. |
| `ConfirmDialog` | Asks before doing something that cannot be undone. | Deleting, leaving with unsaved work, sending money. | Anything that can be undone: do it, then offer "Undo" with notify. |
| `Drawer` | A panel that slides from the side. On a phone it comes from the bottom and closes with a swipe. | Details of a row, filters, a cart, a long form that keeps the page in view. | A short question: use ConfirmDialog. The main navigation: AppShell already does it. |
| `DialogClose` | Makes a button close the window it is in. | Around the cancel button of a Dialog, or the button in the footer of a Drawer. | ConfirmDialog, which has its own buttons. |
| `Lightbox` | A row of pictures that open full size. | Photos, screenshots, scans that people want to see closely. | A picture that only illustrates a text: use Picture. |
| `Popover` | A small panel attached to a button. | A short explanation, a filter, two or three fields that belong to one control. | A list of actions: use Menu. A task that needs attention: use Dialog. |
| `HoverCard` | A preview of a link, shown when the pointer rests on it. | A person, a source, a page people may want to check without leaving. | Information that exists nowhere else. A phone never shows it. |
| `Tooltip` | A few words that appear when the pointer rests on a control. | The name of an icon button, or a shortcut. | Anything people need to know. It never shows on a phone. Use a hint, or Popover. |

## Navigation

How the user moves. Import from `@/ds`. Details: [navigation.md](components/navigation.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Link` | A link inside text. | Going to another page or another site from a sentence or a list. | Starting an action: use Button. The main action of a page: use ButtonLink. |
| `Tabs` | Parts of one page, one shown at a time. | Two to six parts of the same subject that people do not need to compare: details, history, files. | Going to another page: use TopBar. Changing how one thing is shown: use Segments. Steps in order: use Steps. |
| `TopBar` | Navigation across the top. | Two to six main pages, on a desktop. AppShell places it for you. | More than six pages, or pages in groups: use SideBar. Parts of one page: use Tabs. |
| `SideBar` | Navigation down the side. | More than six pages, or pages in groups. AppShell places it for you. | A site people read: use TopBar. A list of things to open next to their detail: use List. |
| `AccountMenu` | The person signed in, and what they can do with their account. | Once per app: at the end of TopBar, or at the foot of SideBar. | Settings of one page: use Menu. |
| `BottomBar` | Navigation at the bottom of a phone. | Two to five main pages. AppShell shows it on phones for you. | Actions. A desktop. |
| `CommandPalette` | Finds any page or action from the keyboard. | Once per app with more than ten pages or actions. It opens with Ctrl K, or Cmd K on a Mac. | The only way to reach something. Search inside one list: use SearchField. |
| `Breadcrumbs` | Where the page sits. On a phone it becomes one link to the page above. | Pages at least two levels deep. | First level pages. Steps of a form: use Steps. |
| `Pagination` | Moves through a long list, page by page. | More than about 50 results that people look through. | A feed or a chat: load more while scrolling. Fewer than two pages: it hides itself. |
| `Steps` | Where the user is in a task made of steps. | A form or a setup cut in two to six steps, always in the same order. | Free movement between parts: use Tabs. How much is done: use Progress. |
| `PageToc` | The titles of a long page. It follows the reading. | Lessons, guides, terms: pages longer than three screens with titles. | Short pages. A phone: put it in a Drawer. |

## Structure

How a screen is divided. Import from `@/ds`. Details: [structure.md](components/structure.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `AppShell` | The page around the page: navigation, content, and the bar at the bottom of a phone. | Once, around every page of an app. | A landing page, an article, a sign in page: use SiteShell. |
| `PageHeader` | The title of a page and its main action. | First thing in every page of an app. It holds the only h1. | A landing page, where the title is part of the first screen. |
| `Section` | A part of a page, with its title. | Every group of content in a page. It sets the distance between groups, so nothing else has to. | Inside a Frame: use Cell, with a title in it. |
| `Frame` | The outer frame of a screen, cut in cells by thin lines. It carries the ornament of the style. | A screen that shows several things at once: a dashboard, a place of work. One per screen. | Lists and settings: use Section. Forms: a plain page is calmer. A lesson: use LessonPage. |
| `Row` | A line of cells inside a Frame. | Directly inside Frame. One Row per line. | Outside a Frame: use CardGrid or FieldGroup. |
| `Cell` | One region of a Frame. Cells touch each other and share a line. | Directly inside Row, or alone in a Frame when it takes the full width. | Adding a gap, a shadow or a Card around or inside it. |
| `Card` | A box for one thing among several of the same kind. | Things people recognize by their picture, in a grid: a course, a project, an album. With `href`, the whole box opens it. | Grouping parts of a page: use Section. Figures of a dashboard: use Frame and Cell. A box inside a box: never. |
| `CardGrid` | Cards or pictures side by side, as many as fit. | Around Card, Picture or any set of equal blocks. | Parts of a screen with different sizes: use Frame and Row. |
| `Accordion` | Titles that open to show their text. | Questions and answers, options few people need. | Anything most people must read: leave it open. Parts of equal weight: use Tabs. |
| `Carousel` | A row that slides sideways, with the finger or with buttons. It never moves by itself. | Browsing things of the same kind when only a few fit: courses, products, photos. | Things people must see: they miss what is hidden. Use CardGrid. |
| `ListDetail` | A list on the left and the thing that is open on the right. On a phone, one at a time, with a way back. | Messages, orders, files, contacts: people open one, then the next. In an AppShell with `width="full"` and `fill`. | Two things used together: use SplitPane. A detail of three lines: use a Drawer over the list. |
| `Opening` | The top of a screen people open many times a day: a face or a picture, then the one sentence that matters. | The home of a phone app, first thing in AppShell. It holds the only h1, so there is no PageHeader. The style decides how strong it is. | A page of work, or a second one on the same screen. In Trame it is the inverted block of the screen, so no Cell has tone="strong" under it. |
| `Columns` | A main part and a smaller one on its right. On a narrow screen, one after the other. | The page of one thing: a product with its price, a person with their details, a project with its dates. | Figures and charts: use Frame and Row. A list and what it opens: use ListDetail. Two parts people resize: use SplitPane. |
| `Setting` | One setting: its name on the left, its control on the right. | Settings pages. Put several inside one SettingList. | A form sent with a button: use Form. |
| `SettingList` | Settings one under the other. | Around Setting. |  |
| `Divider` | A thin line, with or without a word. | Between two ways of doing something: "or". | Between sections or list items: Section and List already separate them. |
| `ScrollArea` | A part of the page that scrolls by itself, with thin bars. | A panel with a fixed height: a list next to a detail, a log. | The page itself. Two areas that scroll one inside the other. |
| `SiteShell` | The page around a page that is not inside an app: the bar at the top, the content, the foot. | A landing page, an article, a sign in page, a public page. On a phone the links go behind a menu button. | A page people come back to every day to do something: use AppShell. |
| `SplitPane` | Two areas with a border that can be moved. On a narrow screen they go one above the other. | Work that needs two things at once: a text and its translation, a file and its preview, a problem and the code that solves it. As a whole page: `flush`, `className="px-[var(--ds-gutter)]"` on what each area holds, in an AppShell with `width="full"` and `fill`. | Fixed parts of a page: use Row. A list and what it opens: use ListDetail. A lesson with a text and a short exercise: use LessonPage. |

## Data

How information is shown. Import from `@/ds`. Details: [data.md](components/data.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `List` | Things one under the other, each on its own line. | Courses, messages, orders, search results: things with a title and few details. | Several values to compare or sort: use DataTable. Things people recognize by their picture: use CardGrid. The lessons of a course: use CourseOutline. |
| `ListItem` | One line of a List. | Only inside List. | A row of figures: use DataTable. |
| `DataTable` | Rows and columns people compare, sort and tick. | Three columns or more, numbers above all. On a phone the minor columns go under the title of the row. | One title and one detail per line: use List. The details of one thing: use KeyValue. |
| `Stat` | A label, a big value, a short note. | The few numbers a screen is about. | Many values: use KeyValue or DataTable. A number that needs its past: use LineChart, with a Stat as its header. |
| `KeyValue` | Names and their values. | The details of one thing: an order, a file, a person. | Several things to compare: use DataTable. One big number: use Stat. |
| `Avatar` | The picture of a person, or their initials. | People and teams. | The agent: use AgentFace. A product or a file: use a picture or an icon. |
| `AvatarGroup` | Several people in little space. | Who takes part in a task, an event, a file. | When people must be told apart or pressed: use List. |
| `Badge` | One or two words that give a state or a kind. | Draft, New, Late, a category. | Something to press: use Button or ToggleButton. A sentence: use Alert. |
| `Kbd` | Keys to press. | Shortcuts in help, menus and hints. | Code: use Code. |
| `Timeline` | Events in the order they happened. | History of a file, tracking of an order, a day. | Steps the user goes through: use Steps. Events with a duration: use the calendar. |
| `Picture` | A picture that keeps its place while it loads, and says so when it fails. | Any photo or drawing in a page. | A set people want to open: use Lightbox. A person: use Avatar. |
| `TextDiff` | What changed in a text, word by word. | A correction in a language lesson, a rewrite the agent proposes. | Code: use DiffBlock. A text that changed from start to end: show both, one after the other. |
| `Tree` | Things inside other things. | Files and folders, chapters and lessons, nested notes. | One level: use List. More than about 500 lines: load the children when they open. |

## Feedback

What the system answers. Import from `@/ds`. Details: [feedback.md](components/feedback.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Alert` | A message that stays in the page. | Something to know before going on: a limit, a failed payment, an account to confirm. | The result of an action: use notify. One field that is wrong: use its `error`. An empty list: use Placeholder. |
| `notify` | A short message in a corner. A function, not a tag: call it from anywhere. | The result of an action that is not visible on screen, above all with a way to undo it. | Something the user must read or decide: use Alert or Dialog. A field that is wrong: use its `error`. |
| `Placeholder` | What takes the place of content that is empty or that failed. | A list without items, a search without result, a block that did not load. Tables and charts do it themselves. | A message above content that is there: use Alert. |
| `Callout` | A part of a text that stands out of it. | In a lesson, a guide or a documentation: a definition, an example, a warning, the one sentence to keep. One or two per page. In Markdown, RichText makes one from `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`. | A message of the app: use Alert. Most of the text: then nothing stands out. |
| `Loader` | A small mark that something runs. | Next to a word, for an action of a few seconds. | A whole page: use Skeleton. A button: use its `loading`. More than ten seconds: use Progress. |
| `Progress` | How much is done. | A course, an upload, an import. Leave `value` out when the length is unknown. | A level that goes up and down: use Gauge. A wait of less than two seconds: use `loading` on the component. |
| `Skeleton` | Grey shapes in the place of what is coming. | The first load of a block whose shape is known. Most components do it themselves with `loading`. It can sit where the text will be, such as the `text` of PageHeader. A Stat without `value` draws its own. | A refresh: keep the old content on screen. An action: use `loading` on the button. |
| `SaveState` | Says if the work is saved. | Editors and settings that save by themselves. Next to the title. | A form with a button: the button shows it. |

## Charts

Curves, bars and other drawn numbers. Import from `@/ds/charts`. Details: [charts.md](components/charts.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `LineChart` | How one thing changes over time. | Weight, money, temperature, visits: a value with a date. With `signature`, it carries the light of the style, once per screen. | Comparing categories: use BarChart. Several lines: use SeriesChart. A trend inside a table or a list: use Sparkline. |
| `BarChart` | Compares amounts. | Spending by category, sales by month, votes. `across` when the names are long or when the order matters: put the largest first. Names that do not fit under the bars are left out, the pointer shows them all: with more than eight bars, give short ones, such as "12", and say what they count in `label`. `highlight` fades the other bars, so it is for one bar the text talks about, not for the current week: that is `now`. | A change over many days: use LineChart. Parts of one total: use ShareChart. |
| `CandleChart` | Prices with their opening, highest, lowest and closing values. A hollow body went up, a full body went down. | A market, when the range of each day matters. | Anything that is not a price. The general direction: use LineChart. |
| `ChartFrame` | What is around every chart: title, legend, table for screen readers, loading, error and empty states. | A chart that the system does not have. Draw it inside. Lines and dots: SVG, with `hue(0)` to `hue(4)`. Bars and areas: HTML elements, with `ink(0)` to `ink(4)` as their `background`, so that a style without colors can print a pattern. | A chart the system has: they already contain it. |
| `Heatmap` | A table where the strength of the color is the value. | Finding when things happen: hours of the week, results by month and year. | Exact values: use DataTable. Fewer than about twenty values: use BarChart. |
| `ScatterChart` | Shows if two measures move together. | Price and size, sleep and mood, effort and result. | A value over time: use LineChart. A handful of points: use DataTable. |
| `SeriesChart` | Several lines on one scale, with their names at the end. | Comparing two to five things over time, or one thing with its target. | Two units on the same chart: draw two charts. One line that is the subject of the screen: use LineChart with `signature`. |
| `Sparkline` | A trend the size of a word. | In a table, a list, next to a number. | Reading exact values: use LineChart. Comparing two sparklines: each one has its own scale. |
| `ShareChart` | The parts of one total. | A budget, a portfolio, time spent. Five parts at most: the smallest ones go together. | Comparing amounts that do not add up: use BarChart. Shares that change over time: use BarChart with `parts`. |
| `Gauge` | A level between two ends, with its limit. | A level that goes up and down: risk taken, battery, storage, noise. | Something that ends at 100%: use Progress. A value without a limit: use Stat. |

## Dates

Picking days, periods and times. Import from `@/ds/dates`. Details: [dates.md](components/dates.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `DateField` | One day, in a form. | A deadline, a birthday (with `far`), a delivery day. | Dates as the subject of the screen: use Calendar. A start and an end: use PeriodField. |
| `Calendar` | A month always open on the page. | Picking a day when dates are the subject of the screen: booking, planning, a journal. | A date in a form: use DateField. Events with their names: use the calendar of the organization block. |
| `PeriodField` | A start and an end, with the usual periods one press away. | Filtering a dashboard, a stay, holidays. | Three or four fixed periods: use Segments. |
| `TimeField` | An hour and minutes, typed or chosen. | The time of a meeting, a reminder, opening hours. | A duration: use NumberField with minutes. |

## Code

Showing and writing code. Import from `@/ds/code`. Heavy: it is there only if it was installed with `--add=code`. Details: [code.md](components/code.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `CodeBlock` | Code to read and to copy. | Lessons, documentation, answers of the agent. The background stays dark in every mode. | Code the user writes: use the code editor. The same thing for several tools or languages: use CodeTabs. One word in a sentence: use Code. |
| `Code` | Code inside a sentence. | A name, a command, a value to type. | More than a few words: use CodeBlock. Keys of the keyboard: use Kbd. |
| `CodeEditor` | Code people write. It does not run it: the app does, and shows the result in RunResult. | An exercise, a playground, a formula, a query, a settings file. | Code to read or to copy: use CodeBlock. A change to accept: use DiffBlock. A text: use RichEditor. |
| `CodeTabs` | The same code for several tools or several languages, one shown at a time. A choice holds for all the CodeTabs of the site that have the same label, and it is kept for the next visit. | npm or pnpm, JavaScript or Python: two to five ways to write one thing. In Markdown, RichText makes one from code blocks that follow each other with ```` ```shell tab="npm" ````. | Several files of one example: use one CodeBlock with `title` for each. Parts of a page: use Tabs. |
| `DiffBlock` | Code before and after, line by line. | What the agent wants to change in a file, the correction of an exercise. | A sentence: use TextDiff. Code that did not change: use CodeBlock. |
| `Parameters` | The options of a function, of a command or of a call: name, type, default, and what each one changes. | The reference part of a documentation, from two options. It reads without a sideways scroll on a phone. In Markdown, RichText makes one from a ```` ```parameters ```` block. | Settings that people change here: use a form. Facts about one thing: use KeyValue. |
| `RunResult` | What came out of a run: tests, printed text, or the error. | Under a CodeEditor. | The result of an action of the app: use notify. The steps of the agent: use ToolCall. |

## Board

Things people put in order by moving them. Import from `@/ds/board`. Heavy: it is there only if it was installed with `--add=board`. Details: [board.md](components/board.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Kanban` | Columns of cards that move from one state to the next. | Work that goes through three to six states: tasks, orders, applications. Also tasks by project, by person or by week, when people move them from one to the other. | A list of things to tick: use TaskList. Things with many values to compare: use DataTable. |
| `SortableList` | A List people put in their own order: with the pointer, a finger, the keyboard, or the menu of the handle. | Priorities, steps of a plan, a playlist, columns to show. | An order the app decides or that people read by date or by name: use List. Several lists: use Kanban. |

## Organization

Calendars, tasks, habits and time. Import from `@/ds/organization`. Details: [organization.md](components/organization.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `EventCard` | Everything about one event. | What a calendar opens: inside a Drawer, on a computer and on a phone, or next to a list. | An event inside a calendar: the calendar draws it. Changing it: use a Form with DateField. |
| `HabitTracker` | The last days of each habit, with a box to press per day. | Things people want to do every day: read, move, sleep early. | A quantity per day: use BarChart or Heatmap. Things to do once: use TaskList. |
| `MonthCalendar` | A month with its events. On a phone, dots under the days and the list of the chosen day. | Seeing a month at once: a plan, a content calendar, holidays. | Hours that matter: use WeekCalendar. Only picking a date: use Calendar or DateField. |
| `TaskList` | Things to do, with a box to tick. What is done goes at the bottom, folded. | Tasks of a day, a project or a lesson. | Several answers in a form: use CheckboxGroup. Work that goes through several states: use Kanban. |
| `Timer` | Counts down a length of time, or counts up when it has none. | A session of work, a break, the time of an exercise. | A date to come: write it, or use Stat. How long a task of the app takes: use Progress. |
| `WeekCalendar` | Days side by side with their hours. One day at a time on a phone, with the week above. | Appointments, classes, shifts: things that start and end at a given hour. | A view of the month: use MonthCalendar. What comes today, on a home: use Timeline. Tasks without an hour: a List beside it. |

## Editor

Text with titles, lists and links, written by people. Import from `@/ds/editor`. Heavy: it is there only if it was installed with `--add=editor`. Details: [editor.md](components/editor.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `RichEditor` | A text people write with titles, lists, links and code. | Notes, a lesson, a description, an article. The usual keys work, and so do the signs of Markdown: `## `, `- `, `> `. | A short text without style: use TextArea. A message to the agent: use Composer. Text stored as Markdown that is only read: use RichText. |

## Learning

Lessons, exercises, questions and cards to remember. Import from `@/ds/learning`. Details: [learning.md](components/learning.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `CourseOutline` | The lessons of a course, with what is done and where the person is. | The page of a course, and the side of a lesson. | The titles inside one lesson: use PageToc. Steps of a form: use Steps. |
| `Exercise` | Something to do: the question, the place to answer, hints one at a time, then the answer. | The practice of a lesson. In `Tabs`, give them `keep`, so that the answer stays. The place to answer is a CodeEditor, a field, or a Quiz. | Questions with ready answers and nothing else: use Quiz alone. |
| `Flashcards` | Cards to remember: a question, then its answer, then how it went. It shows the cards you give, in their order: choose those of today yourself. | Words, formulas, facts to review every day. "Again" puts the card back at the end. | Ready answers to choose from: use Quiz. A deck to look at: use Carousel. |
| `LessonPage` | A lesson: the course on the left, the text in the middle, the practice on the right. Below 1100 pixels the course opens from a button, and below 820 the practice comes after the text, before the next lesson. The parts of the text all have the same width. A practice taller than the window scrolls by itself. While it loads: keep `course` and `outline`, "Lesson" as the title, and `<Skeleton lines={8} />` in place of the text. | A course read on a screen. Put it in an AppShell with `width="full"`. Formulas and code in the text need the modules `text`, `math` and `code`. | An article without a course: use PageHeader and RichText with `reading`. |
| `Quiz` | Questions with ready answers, one at a time, each with its explanation. The result lists what was missed, with the answer given and the right one. | At the end of a lesson, to check what stays. | An exam where answers come at the end, or an opinion: use a Form with RadioGroup. |

## Media

Sound, voices and films. Import from `@/ds/media`. Details: [media.md](components/media.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `AudioPlayer` | Plays a sound that has a title: a podcast, a piece of music, a lesson to listen to. | Anything longer than a minute. Starting one stops the other sounds of the page. | Something that must go on when people change page: use NowPlaying. A message someone recorded: use VoiceMessage. A film: use VideoPlayer. |
| `PlayerProvider` | Keeps one sound going while people change page. Put it once, around the app, outside the pages. | Podcasts, music, courses to listen to. Read and drive it from any page with `useNowPlaying`. | One sound that belongs to one page: use AudioPlayer. |
| `NowPlaying` | The player that stays at the bottom of every page. On the page of what plays, it opens in full by itself. | In `dock` of AppShell, inside a PlayerProvider. It shows nothing while the player is empty. | In a page: use AudioPlayer, or Chapters for the list. |
| `Chapters` | The parts of a sound. The one that plays is marked, and a press on another starts there. | On the page of an episode, inside a PlayerProvider. | The lessons of a course: use CourseOutline. |
| `VideoPlayer` | Plays a film. The controls sit under the picture and stay visible. Keys: Space, the left and right arrows, M for the sound, C for the words, F for the whole screen. | A lesson, a demo, a clip. | A film that moves alone as a background: it tires the eye and the battery. A film from another site: use its own frame. |
| `VoiceMessage` | A recorded voice, to listen to. The bars are its loudness. | Inside a message, a comment, a note. | A long sound with a title: use AudioPlayer. The agent speaking: use Voice. |
| `VoiceRecorder` | Records a voice, lets the person listen, then send or throw away. The browser asks for the microphone at the first press. It needs a page in https. | A voice note, an answer to say aloud. MessageField already has one. | Talking with the agent: use Voice. Turning speech into text: use Composer with `listening`. |

## Social

People who write to each other. Import from `@/ds/social`. Details: [social.md](components/social.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Comments` | What people say about one thing, with their answers. | Under an article, a lesson, a product, a task. | A talk between people who know each other: use MessageThread. A note with stars: put Stars in the text. |
| `ConversationList` | The conversations of a person, the latest first. | The first screen of a messaging app, or the left side next to a MessageThread. | Things the app tells: use NotificationList. Other lines with a picture: use List. |
| `MessageField` | Where someone writes to someone else: a text, files, a voice. | In `footer` of MessageThread. | Writing to the agent: use Composer. A remark under a post: Comments has its own field. |
| `MessageThread` | Messages between people, by day, the latest at the bottom. | A private conversation, a group, a talk between a buyer and a seller. With MessageField in `footer`. | Talking with the agent: use Conversation. Remarks under a post: use Comments. |
| `NotificationList` | What happened while the person was away, the latest first. | A page or a Popover behind a bell. | The result of what the person just did: use notify. Something to settle before going on: use Alert. |
| `ProfileHeader` | Who someone is: picture, name, a few words, figures, and what can be done. | At the top of the page of a person, a seller, a group. | The account of the user in a menu: use AccountMenu. A person inside a text or a list: use Avatar. |
| `Reactions` | Small answers under a message or a post, with how many people gave each one. | Messages, comments, posts. | A note from one to five: use Rating. Keeping something for later: use ToggleButton. |

## Shop

Products, carts and orders. Import from `@/ds/shop`. Details: [shop.md](components/shop.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Cart` | What the person is about to buy, with the counts. | The page of the cart, or a Drawer. Put OrderSummary next to it, or in the footer of the Drawer. | An order that is already paid: use List with `lead`. |
| `OptionPicker` | The size, the color, the model of a product. What is out of stock stays visible, crossed out. | The page of a product, two or three in a row. | A choice that needs an explanation: use ChoiceCards. More than twelve: use Select. |
| `OrderSummary` | What the order costs, line by line, then the total and the button. | Next to a Cart, and again on the last step before paying. | An invoice with many lines: use DataTable. |
| `PaymentSlot` | The place of the payment form of a provider. The library has no field for a card number, on purpose: the form of the provider keeps the numbers away from the app. | The last step of an order. Put the element of the provider inside, and style it with the tokens. | Asking for a card number in a TextField. |
| `Price` | What something costs. | On a product, in a plan, in a list of offers. | An amount in a dashboard: use Stat with money(). |
| `ProductGrid` | Products side by side: two on a phone, more when there is room. | Around ProductCard: results, a category, the page of a seller. | Cards without a price: use CardGrid. A few products on the side of a page: use Carousel. |
| `ProductCard` | One product among others: its picture, its name, its price. | Inside ProductGrid, or in a Carousel. | A line of a cart: use Cart. Anything without a price: use Card. |
| `ProductGallery` | The pictures of one product: one large, the others below. A finger slides them on a phone. A press opens them full size. | At the top of the page of a product, a flat, a car. | Photos without a main one: use Lightbox. Different products: use Carousel. |

## Site

Public pages: a product in its frame, projects, one idea with what shows it. Import from `@/ds/site`. Details: [site.md](components/site.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `FeatureRow` | One idea and what shows it, side by side. On a phone the words come first. | A public page: what a product does, a choice explained in a project. Two or three in a row, each with another `show` or `flip`. | Inside an app. Six small ideas with an icon each: write a List, or keep the three that matter. |
| `NextPage` | The way on, at the end of a page people read to the end. | Last thing in a project or an article: the next one. The last page leads to the first one, or to the contact page. | A list of related pages: use List. Pages with a number: use Pagination. The next lesson: LessonPage does it. |
| `PlanTable` | What differs between plans, line by line. The names stay in view. On a phone, people choose a plan and read its column. | Under Plans, when plans differ by more than five lines, or when people compare figures: days, boats, gigabytes. | Repeating the lines of Plans. Rows with the same value everywhere: say it once, in a sentence. Data people sort: use DataTable. |
| `Plans` | The offers of a product, side by side: for whom, how much, the button, and what each one adds. | A page of prices, or the price in the page of a product. Two to four plans, the cheapest first. Under it, PlanTable when they differ by more than five lines. | A product people buy once in a shop: use Price. A free product: a sentence is enough. "Most popular" when no figure says it. |
| `Release` | One version of a tool or an app: its number, its day, what it changes for the people who use it. | A page of release notes, the latest first, one under the other. Each one has its address: `/releases#v2-1-0`. | What someone did in an app: use Timeline. An article about a new version: write it in the blog, and link it from here. |
| `Showcase` | A frame around a product, so that people see it at work: a window or a phone. It holds real components, or a capture. | A public page that shows an app: the first screen of a product, a project of a portfolio, a step explained. The frame belongs to the style, it copies no real device. | Inside an app. A photo of a real thing: use Picture. A film: use VideoPlayer, or put it inside with `live`. |
| `Terminal` | What a command line tool shows, in a window. | A tool without a screen: its place in a portfolio, on the page of a product. A real session, cut to the lines that matter, ten at most. | Code people read or copy: use CodeBlock. The result of an exercise: use RunResult. |
| `WorkGrid` | Projects, large, in the order you want them seen. The first takes the whole width, the next ones go two by two with uneven sizes. One column on a phone. | Around WorkItem: the projects of a portfolio, the case studies of a studio. Three to seven of them. | Many things of equal weight: use CardGrid. Things with a price: use ProductGrid. Articles: use List. |
| `WorkItem` | One project among others: what it looks like, its name, what it changed. | Inside WorkGrid. | Alone, or in a CardGrid: use Card. |

## Documentation

A guide or a reference with its menu and its search. Import from `@/ds/docs`. Details: [docs.md](components/docs.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `DocsSearch` | Finds a word in all the pages of a documentation, and leads to the right title. It reads the text, not only the titles, ignores accents and forgives one wrong letter. It needs no server: the pages are read when people open it. | Once, in the `search` of DocsShell. It brings its own button, and opens with Ctrl K, Cmd K or `/`. | Pages and actions of an app: use CommandPalette. A list on the screen: use SearchField. |
| `DocsShell` | A page of a documentation: the menu on the left, the text in the middle, the titles of the page on the right. Below 1180 pixels the titles open from a button, and below 900 the menu too. The page before and the page after come from the menu. With more than 30 pages, only the group of the page on screen is open. | The guide or the reference of a tool, from three pages. It is the whole screen: no SiteShell or AppShell around it. | One page to read: use SiteShell, PageHeader and RichText. A course with exercises: use LessonPage. |

## Math

Formulas. Import from `@/ds/math`. Heavy: it is there only if it was installed with `--add=math`. Details: [math.md](components/math.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `Formula` | A formula written in LaTeX. | Lessons, exercises, explanations. With `block`, it gets its own line and scrolls sideways when it is wide. | A plain number or a simple sum such as 2 + 2: write it as text. A whole text with formulas: use RichText. |

## Text

Markdown from an agent, a file or a database. Import from `@/ds/text`. Heavy: it is there only if it was installed with `--add=text`. Details: [text.md](components/text.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `RichText` | Text written in Markdown, with code and formulas. | Answers of the agent, a lesson, a note, anything stored as Markdown. HTML inside it is never run. | Text of the interface: write it with the components. Text the user edits: use the rich text editor. |

## Agent

The assistant: its face, its messages, its work. Import from `@/ds/agent`. Details: [agent.md](components/agent.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `AgentFace` | The face of the assistant. It says what it is doing. | Next to its messages, in a notice, or large as the subject of a phone screen. | A person: use Avatar. More than one large face per screen. |
| `AgentNote` | The agent tells the user one thing. | A fact with what the agent suggests. In a Cell with tone="alert" when it needs an answer. | A screen that already shows the face in large: a title, a text and two buttons in the Cell are enough there. A conversation: use Message. A message from the app itself: use Alert. |
| `Message` | One message of a conversation with the agent. | Inside Conversation. For a text written in Markdown, put a RichText in it. | A notice from the agent on a page: use AgentNote. |
| `Composer` | Where the user writes to the agent. Enter sends, Shift and Enter goes to the next line. | At the bottom of a Conversation, or alone as the way into a phone screen. | A message to a person: use MessageField. A comment: use Comments. A search: use SearchField. |
| `Suggestions` | Things to ask, ready to press. | An empty conversation, or after an answer when the next step is clear. Three or four at most. | Choices the agent needs an answer to: use Approval or RadioGroup. |
| `Conversation` | The messages, the latest at the bottom. It follows the new ones, and stops when the user scrolls up. | Around Message, with Composer in `footer`. | Messages between people: use MessageThread. |
| `Voice` | Talking with the agent, the face as the subject. | A whole phone screen, or a Drawer, while the microphone is on. | A short dictation: put the text in Composer. |
| `Thinking` | What the agent is doing before it answers. | While it works for more than two seconds. Once finished it stays, closed, for people who want to check. | One call to a tool that matters by itself: use ToolCall. |
| `ToolCall` | One tool used by the agent, with what it sent and what it received. | A call that changes something or that people may want to check: a search, an email, a file. | Every small call: group them in Thinking. |
| `Approval` | The agent asks before it acts. | Anything that spends money, sends something to someone, or cannot be undone. And anything at all when the user wants to say yes first. | A question of the app itself: use ConfirmDialog. A choice without consequence: let the agent decide and say it. |
| `Sources` | Where an answer comes from. | Under every answer that states facts found somewhere. | Links the agent only suggests: put them in the text. |

## Effects

The matter of the style in movement: a voice, a wait, a passage. Import from `@/ds/effects`. Details: [effects.md](components/effects.md)

| Component | What it is | Use it when | Not for |
|---|---|---|---|
| `EdgeLight` | Light that runs along the border of a block while something works on it, or that rises with a voice. | The block an agent is working on, when the work lasts more than three seconds: a card being written, a cell being filled. Composer already has it. | Decoration: a border that is always lit says nothing. Rows of a table or a list. Loading a page: use Skeleton. A button: use its `loading`. |
| `ImageReveal` | The place of a picture an AI is making. The matter moves while it works, then lets the picture through. | A picture that takes more than two seconds to be made: generated, edited, enlarged. | A photo that only has to load: use Picture. Several at once: show one, and Skeleton for the others. |
| `Scene` | The first screen of a site: the matter of the style, large, behind a title. It draws itself once, then rests. | The top of a landing page, or a welcome screen. Give it `values` when the product has a series that means something. | Inside an app: the chart or the face already carry the matter. Twice on a page. Behind long text. |
| `ViewWave` | Carries one view into another. A wave leaves the button that was pressed and uncovers the next view. | A strong moment inside one block: opening a review card, finishing a lesson, confirming an order. | Every change of page or of tab: it becomes tiring. A wait: use EdgeLight or Skeleton. Blocks taller than the screen. Two views of different heights: the page would jump, so give both the same `min-h-`. |
| `VoiceRing` | A ring that moves with a voice. It says who is talking and what the agent is doing. | The middle of a voice screen, when the agent has no face in the product. `Voice` shows it with `look="ring"`. | A screen that already shows a large AgentFace or a chart with `signature`. A small size: under 160 pixels use AgentFace. |
