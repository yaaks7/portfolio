'use client'
// Release notes. One page, the latest first. What stops working comes before what is new.
// Beside a documentation, give SiteShell the search of the documentation: actions={<DocsSearch load={load} />}.
import { Link, PageHeader, SiteShell } from '@/ds'
import { Release } from '@/ds/site'
import type { ComponentProps } from 'react'

export function Releases() {
  return (
    <SiteShell brand="Tamis" home="/docs" current="/releases" items={[{ href: '/docs', label: 'Documentation' }, { href: '/releases', label: 'Releases' }]} links={[{ href: 'https://example.com/tamis', label: 'Source code', external: true }, { href: '/feed.xml', label: 'Feed' }]} note="Free, under the MIT license.">
      <PageHeader size="lg" title="Releases" text={<>The current version is {RELEASES[0].version}. To know yours, type <code className="font-mono">tamis --version</code>. To update, <Link href="/docs">install it again</Link>.</>} />
      {RELEASES.map((r) => <Release key={r.version} {...r} />)}
    </SiteShell>
  )
}

// Replace everything below. Write for the person who uses the tool, not for the one who made it.
const RELEASES: ComponentProps<typeof Release>[] = [
  {
    version: '2.1.0', date: '2026-11-20', text: 'You can count the lines before you print them.',
    added: ['`tamis filter --count` says how many lines would stay.', '`city starts \'Ly\'` keeps the names that begin with these letters.'],
    changed: ['`tamis join` reads the smaller file first. Two files of 400,000 lines take 3 seconds, they took 9.'],
    fixed: ['A day between quotes is read as a day, no longer as text.'],
  },
  { version: '2.0.1', date: '2026-06-17', fixed: ['`tamis join` no longer stops on an empty line at the end of a file.', 'On Windows, `--out` writes in the folder where you are.'] },
  {
    version: '2.0.0', date: '2026-06-03', text: 'Two files can become one.',
    breaking: [
      { title: 'Node 20 is no longer enough', text: 'Install Node 22 or later before you update. With an older one, stay on 1.4.' },
      { title: '`--out` asks before it replaces a file', text: 'Answer `y`. In a script it does not ask, so nothing changes there.' },
    ],
    added: ['`tamis join` adds the columns of one file to the lines of another.', '`tamis.json` keeps the separator and the format of the days of a folder.'],
    removed: ['`tamis merge`, announced in 1.4. Use `tamis join`.'],
  },
  {
    version: '1.4.0', date: '2026-02-11', text: 'Tamis can count.',
    added: ['`tamis count trips.csv --by city` counts the lines for each value.'],
    changed: ['`tamis merge` says that it goes away in 2.0.'],
  },
  { version: '1.0.0', date: '2025-10-08', text: 'The first version that keeps its promises: `show` and `filter` will not change before 2.0.' },
]
