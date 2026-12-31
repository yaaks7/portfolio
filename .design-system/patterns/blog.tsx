'use client'
// A blog. The latest article in large, the others by year. The topics come with the tenth article.
import { ButtonLink, FilterBar, List, ListItem, PageHeader, Picture, Placeholder, Segments, SiteShell, useFormat } from '@/ds'
import { FeatureRow } from '@/ds/site'

export type Post = { href: string; title: string; text: string; date: string; minutes: number; topic?: string; src?: string; alt?: string }

/** `topic` is in the address, `/walks?topic=gear`, so that a list can be shared. */
export function Blog({ posts = POSTS, topic, onTopic }: { posts?: Post[]; topic?: string; onTopic: (topic?: string) => void }) {
  const { day } = useFormat(), topics = [...new Set(posts.flatMap((p) => p.topic ?? []))], shown = topic ? posts.filter((p) => p.topic === topic) : posts
  const [last, ...older] = shown, full = (p: Post) => `${day(p.date, { day: 'numeric', month: 'long', year: 'numeric' })}, ${p.minutes} ${p.minutes === 1 ? 'minute' : 'minutes'}`
  // A topic is a list to look through: nothing in large then.
  const rest = topic ? shown : older, years = [...new Set(rest.map((p) => p.date.slice(0, 4)))]
  return (
    <SiteShell brand="Long way round" home="/walks" current="/walks" items={[{ href: '/walks', label: 'Walks' }, { href: '/about', label: 'About' }]} links={[{ href: '/feed.xml', label: 'Feed' }, { href: '/privacy', label: 'Privacy' }]}>
      <PageHeader size="lg" title="Walks of several days, with what went wrong" text="Two people, the Pyrenees most of the time, and one article after each walk." />
      {posts.length >= 10 && (
        <FilterBar count={topic ? `${shown.length} of ${posts.length}` : undefined}>
          <Segments label="Topic" value={topic ?? 'all'} onChange={(v) => onTopic(v === 'all' ? undefined : v)} options={[{ value: 'all', label: 'Everything' }, ...topics.map((t) => ({ value: t, label: TOPICS[t] ?? t }))]} />
        </FilterBar>
      )}
      {!shown.length && <Placeholder kind="empty" title={posts.length ? 'Nothing on this topic' : 'The first article comes soon'} action={posts.length > 0 && <ButtonLink href="/walks">See everything</ButtonLink>}>{posts.length ? 'The address may be old.' : 'The feed at the foot of the page tells you when it is here.'}</Placeholder>}
      {last && !topic && (last.src
        ? <FeatureRow flip size="wide" title={last.title} href={last.href} show={<Picture eager src={last.src} alt={last.alt ?? ''} ratio="3 / 2" />}><p>{last.text}</p><p className="ds-small text-muted">{full(last)}</p></FeatureRow>
        : <FeatureRow title={last.title} href={last.href}><p>{last.text}</p><p className="ds-small text-muted">{full(last)}</p></FeatureRow>)}
      {years.length > 0 && (
        <div className={topic ? 'mt-10' : 'mt-20 sm:mt-28'}>
          {years.map((y) => <List key={y} label={y} title={y}>{rest.filter((p) => p.date.startsWith(y)).map((p) => <ListItem key={p.href} title={p.title} text={p.text} aside={day(p.date, { day: 'numeric', month: 'short' })} href={p.href} />)}</List>)}
        </div>
      )}
    </SiteShell>
  )
}

// Replace everything below. The latest first.
const TOPICS: Record<string, string> = { walks: 'Walks', gear: 'Gear', huts: 'Huts' }
export const POSTS: Post[] = [
  { href: '/walks/ridge', title: 'Two days on the ridge', text: '38 kilometres, one hut, and a mistake about water that we will not make twice.', date: '2026-09-14', minutes: 6, topic: 'walks', src: '/hills.jpg', alt: 'Hills in layers of mist, seen from the ridge' },
  { href: '/walks/two-day-bag', title: 'What we carry for two days', text: '7.4 kg, with the food.', date: '2026-08-30', minutes: 4, topic: 'gear' },
  { href: '/walks/full-hut', title: 'The hut was full', text: 'Where to sleep when nobody answers the phone.', date: '2026-07-19', minutes: 5, topic: 'huts' },
  { href: '/walks/three-valleys', title: 'Three valleys and one bus', text: 'A walk that ends where no train goes.', date: '2026-06-08', minutes: 8, topic: 'walks' },
  { href: '/walks/shoes', title: 'Low shoes, after 900 kilometres', text: 'Why we went back to boots for snow, and only for snow.', date: '2026-04-22', minutes: 5, topic: 'gear' },
  { href: '/walks/coast', title: 'The coast path in winter', text: 'Short days and empty huts.', date: '2026-01-17', minutes: 7, topic: 'walks' },
  { href: '/walks/stove', title: 'No stove', text: 'Four days of cold food. We would do it again in July.', date: '2025-10-05', minutes: 3, topic: 'gear' },
  { href: '/walks/warden', title: 'A morning with a hut keeper', text: 'Bread at four, and the weather for sixty people.', date: '2025-08-23', minutes: 9, topic: 'huts' },
  { href: '/walks/snow', title: 'Turning back at the second pass', text: 'Snow in June, and the decision that took us an hour.', date: '2025-06-15', minutes: 6, topic: 'walks' },
  { href: '/walks/first', title: 'The first five days', text: 'Too much in the bag, not enough on the feet.', date: '2024-09-02', minutes: 7, topic: 'walks' },
]
