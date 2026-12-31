'use client'
// Documentation of a tool: a menu, one page at a time, and a search in all the pages.
// The pages are Markdown. In a real site each one is a file, and the search reads them all from one place: see reference/docs.md.
import { ButtonLink, Placeholder } from '@/ds'
import { DocsSearch, DocsShell, type DocsGroup } from '@/ds/docs'
import { RichText, titlesOf } from '@/ds/text'

type Page = { href: string; label: string; title?: string; lead: string; updated: string; text: string }

/** Outside the component, so that the texts are read once. With files: `() => fetch('/docs.json').then((r) => { if (!r.ok) throw new Error(); return r.json() })`. */
const readAll = async () => PAGES.map((p) => ({ href: p.href, title: p.title ?? p.label, text: `${p.lead}\n\n${p.text}` }))

export function Docs({ path = '/docs', load = readAll }: { path?: string; load?: typeof readAll }) {
  const page = PAGES.find((p) => p.href === path)
  return (
    <DocsShell
      brand="Tamis" home="/docs" items={[{ href: '/docs', label: 'Documentation' }, { href: '/releases', label: 'Releases' }]}
      search={<DocsSearch load={load} />}
      groups={GROUPS} current={path}
      title={page?.title ?? page?.label ?? 'This page is not here'} lead={page?.lead} titles={page && titlesOf(page.text)}
      updated={page?.updated} editHref={page && `https://example.com/tamis/edit${page.href}.md`}
      links={[{ href: 'https://example.com/tamis', label: 'Source code', external: true }, { href: '/releases', label: 'Releases' }]} note="Free, under the MIT license."
    >
      {page ? <RichText key={path} reading links>{page.text}</RichText> : <Placeholder kind="empty" title="The address may be old" action={<ButtonLink href="/docs">Go to the first page</ButtonLink>}>Search for a word of the page with the field at the top.</Placeholder>}
    </DocsShell>
  )
}

// Replace everything below with your pages.
const PAGES: Page[] = [
  {
    href: '/docs', label: 'Install', title: 'Install Tamis', updated: '2026-11-20',
    lead: 'Tamis sorts, filters and joins CSV files from the command line. It takes a minute to install.',
    text: `You need Node 22 or later. Tamis runs on macOS, Linux and Windows.

\`\`\`shell tab="npm"
npm install --global tamis
\`\`\`

\`\`\`shell tab="pnpm"
pnpm add --global tamis
\`\`\`

\`\`\`shell tab="yarn"
yarn global add tamis
\`\`\`

Check that it answers:

\`\`\`shell
tamis --version
# 2.1.0
\`\`\`

## Without installing it

For one file, let the package manager fetch it, run it and forget it:

\`\`\`shell tab="npm"
npx tamis count trips.csv --by city
\`\`\`

\`\`\`shell tab="pnpm"
pnpm dlx tamis count trips.csv --by city
\`\`\`

\`\`\`shell tab="yarn"
yarn dlx tamis count trips.csv --by city
\`\`\`

## Remove it

Tamis writes nothing outside your folder, so removing the package removes everything.

> [!NOTE]
> Tamis works on your machine. Your files are never sent anywhere.`,
  },
  {
    href: '/docs/first', label: 'First filter', title: 'Your first filter', updated: '2026-09-14',
    lead: 'From a file of 1,200 trips to the 38 that matter, in two commands.',
    text: `Take any CSV file whose first line holds the names of the columns. This guide uses the trips of a bike rental:

\`\`\`csv title="trips.csv"
id,city,day,minutes,price
1,Lyon,2026-05-02,34,3.40
2,Porto,2026-05-02,12,1.20
3,Lyon,2026-05-03,71,7.10
\`\`\`

## Look at the file

\`\`\`shell
tamis show trips.csv
\`\`\`

It prints the first 20 lines, the type that Tamis gave to each column, and how many cells are empty.

## Keep what matters

\`\`\`shell
tamis filter trips.csv --where "city = 'Lyon' and minutes > 60"
\`\`\`

The result goes to the screen. To write it to a file, name the file:

\`\`\`shell
tamis filter trips.csv --where "city = 'Lyon' and minutes > 60" --out long-trips.csv
\`\`\`

> [!WARNING]
> \`--out\` replaces the file if it is already there. Tamis asks first, except when it runs in a script.`,
  },
  {
    href: '/docs/filter', label: 'Filter rows', updated: '2026-11-20',
    lead: 'Write a condition. A line stays when it is true.',
    text: `A condition compares a column with a value. Text goes between single quotes, numbers and days do not.

\`\`\`shell
tamis filter trips.csv --where "price >= 5"
\`\`\`

## Join two conditions

Use \`and\`, \`or\`, \`not\`, and parentheses when both are there:

\`\`\`shell
tamis filter trips.csv --where "(city = 'Lyon' or city = 'Porto') and not price = 0"
\`\`\`

## By date

Days are written \`2026-05-02\`, in every country. A column of days written another way needs its format once, in the [settings file](/docs/settings):

\`\`\`json title="tamis.json" {3}
{
  "columns": {
    "day": { "type": "day", "format": "DD/MM/YYYY" }
  }
}
\`\`\`

## Empty cells

An empty cell is never equal to anything, not even to another empty cell. Ask for it by name:

\`\`\`shell
tamis filter trips.csv --where "price is empty"
\`\`\`

## What you can write

| Condition | A line stays when |
|---|---|
| \`price > 5\` | the price is above 5 |
| \`city in ('Lyon', 'Porto')\` | the city is one of the two |
| \`city starts 'Ly'\` | the name begins with these letters |
| \`price is empty\` | the cell holds nothing |

> [!TIP]
> Add \`--count\` to see how many lines would stay before you print them.`,
  },
  {
    href: '/docs/join', label: 'Join two files', updated: '2026-06-03',
    lead: 'Add the columns of one file to the lines of another.',
    text: `Both files need a column with the same values, such as the number of a station.

\`\`\`shell
tamis join trips.csv stations.csv --on station_id
\`\`\`

Every line of the first file stays. When the second file has no match, the added cells are empty.

## When the columns have two names

\`\`\`shell
tamis join trips.csv stations.csv --on "station_id = id"
\`\`\`

## When a line matches several times

The line is repeated once for each match, and Tamis says so at the end:

\`\`\`text
1,200 lines read, 1,236 written. 36 lines matched more than once.
\`\`\`

To stop there instead, add \`--once\`.`,
  },
  {
    href: '/docs/script', label: 'Use it in a script', updated: '2026-10-08',
    lead: 'The same commands, called from your code.',
    text: `\`\`\`ts tab="TypeScript"
import { filter } from 'tamis'

const long = await filter('trips.csv', { where: 'minutes > 60' })
console.log(long.length)
\`\`\`

\`\`\`python tab="Python"
import tamis

long = tamis.filter("trips.csv", where="minutes > 60")
print(len(long))
\`\`\`

## Large files

\`filter\` reads the whole result in memory. From a few hundred megabytes, read it line by line:

\`\`\`ts tab="TypeScript"
import { lines } from 'tamis'

for await (const trip of lines('trips.csv', { where: 'minutes > 60' })) {
  await save(trip)
}
\`\`\`

\`\`\`python tab="Python"
import tamis

for trip in tamis.lines("trips.csv", where="minutes > 60"):
    save(trip)
\`\`\`

## Errors

A wrong condition throws a \`TamisError\` with the place of the mistake in \`position\`. The [list of errors](/docs/errors) says what each one means.`,
  },
  {
    href: '/docs/commands', label: 'Commands', updated: '2026-11-20',
    lead: 'Every command and every option.',
    text: `All the commands take the name of a file, or \`-\` to read what another command prints.

## filter

Keeps the lines that match.

\`\`\`shell
tamis filter <file> --where <condition>
\`\`\`

\`\`\`parameters
--where: condition, required
  A line stays when it is true. See [Filter rows](/docs/filter).
--columns: names
  The columns to print, separated by commas, in the order you write them. All of them when it is left out.
--limit: number = 0
  How many lines to print. \`0\` prints them all.
--out: file
  Writes the result to a file and prints nothing.
--count: yes or no = no
  Prints only the number of lines.
\`\`\`

## join

Adds the columns of a second file.

\`\`\`shell
tamis join <file> <second file> --on <column>
\`\`\`

\`\`\`parameters
--on: column, required
  The column that both files share, or \`"left = right"\` when it has two names.
--once: yes or no = no
  Stops at the first line that matches more than once.
\`\`\`

## count

Counts the lines, in groups when you name a column.

\`\`\`shell
tamis count <file> --by <column>
\`\`\`

\`\`\`parameters
--by: column
  One number for each value of this column.
--sort: 'most' | 'least' | 'name' = most
  The order of the groups.
\`\`\``,
  },
  {
    href: '/docs/settings', label: 'Settings file', title: 'The settings file', updated: '2026-09-14',
    lead: 'What you would write in every command, written once.',
    text: `Tamis reads \`tamis.json\` in the folder where you run it, then in the folders above. An option in the command wins over the file.

\`\`\`json title="tamis.json"
{
  "separator": ";",
  "limit": 50,
  "columns": {
    "day": { "type": "day", "format": "DD/MM/YYYY" }
  }
}
\`\`\`

\`\`\`parameters
separator: string = ,
  The character between two cells. Many files from a French or a German spreadsheet use \`;\`.
encoding: 'utf-8' | 'latin-1' = utf-8
  Change it when accents come out wrong.
limit: number = 20
  How many lines \`show\` prints.
columns.<name>.type: 'text' | 'number' | 'day'
  Forces the type of a column. Without it, Tamis reads the first 1,000 lines and decides.
columns.<name>.format: string = YYYY-MM-DD
  How the days are written in this column.
\`\`\``,
  },
  {
    href: '/docs/errors', label: 'Errors', updated: '2026-10-08',
    lead: 'What each message means, and what to do.',
    text: `## The column does not exist

Tamis did not find the name in the first line of the file. Names with a space or an accent go between double quotes: \`"arrival day" > 2026-05-02\`.

If the whole first line shows as one name, the separator is wrong. Set \`separator\` in the [settings file](/docs/settings).

## The condition is not complete

A quote or a parenthesis is missing. The arrow in the message shows where Tamis stopped reading:

\`\`\`text
city = 'Lyon and minutes > 60
       ^ this quote never closes
\`\`\`

## The file is too large

The result does not fit in memory. Write it to a file with \`--out\`, or [read it line by line](/docs/script#large-files).`,
  },
]
const GROUPS: DocsGroup[] = [{ title: 'Start', pages: PAGES.slice(0, 2) }, { title: 'Guides', pages: PAGES.slice(2, 5) }, { title: 'Reference', pages: PAGES.slice(5) }]
