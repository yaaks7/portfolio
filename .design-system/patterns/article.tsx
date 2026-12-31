'use client'
// Page to read. One column of text, its titles on the side when there is room, and one way to go on.
import { Avatar, PageHeader, PageToc, Picture, SiteShell } from '@/ds'
import { NextPage } from '@/ds/site'
import { RichText, titlesOf } from '@/ds/text'

/** The text is Markdown. RichText gives it its type, its tables and the ids that PageToc needs. */
export function Article() {
  return (
    <SiteShell brand="Long way round" home="/walks" items={[{ href: '/walks', label: 'Walks' }, { href: '/about', label: 'About' }]} current="/walks" links={[{ href: '/feed.xml', label: 'Feed' }, { href: '/privacy', label: 'Privacy' }]}>
      <div className="mx-auto grid max-w-[1080px] gap-x-16 lg:grid-cols-[minmax(0,1fr)_200px]">
        <article className="min-w-0">
          <PageHeader size="lg" title="Two days on the ridge" text="38 kilometres, one hut, and a mistake about water that we will not make twice." meta={<div className="flex items-center gap-3"><Avatar name="Robin Hale" /><p className="ds-small text-muted"><span className="text-fg">Robin Hale</span><br />14 September 2026, 6 minutes. Updated on 2 December: the spring runs again.</p></div>} />
          <Picture eager src="/hills.jpg" alt="Hills in layers of mist, seen from the ridge" ratio="16 / 9" caption="From the second pass, just before eight." />
          <div className="mt-10"><RichText reading>{TEXT}</RichText></div>
        </article>
        <aside className="hidden lg:block"><div className="sticky top-8"><PageToc items={titlesOf(TEXT)} /></div></aside>
      </div>
      <NextPage label="Read next" title="What we carry for two days" text="7.4 kg, with the food." href="/walks/two-day-bag" />
    </SiteShell>
  )
}

// Replace everything below with your text.
const TEXT = `We left the car at the last farm at six. The forecast gave us one clear day, then wind from the west in the afternoon of the second. That was enough, as long as we slept past the third pass.

## The first day

The path climbs through beech for an hour and gives nothing away. Then the trees stop, all at once, and you see the whole ridge you are about to walk.

It is easy ground, but it is long. We stopped every hour for five minutes, whether we wanted to or not, and reached the hut with an hour of light left.

| | Distance | Climb | Time |
|---|---:|---:|---:|
| Day one | 21 km | 1,340 m | 8 h 10 |
| Day two | 17 km | 620 m | 6 h 25 |

## The mistake

There is a spring marked on the map below the second pass. In September it was dry.

> A blue mark on a map is a promise made in spring.

We had one litre left for two people and four hours to go. We walked more slowly, spoke less, and it was fine. It would not have been fine in July.

- Fill everything at the farm: three litres each.
- Ask the hut the day before which springs still run.
- Turn back at the first pass if you have less than two litres.

## The second day

The wind came at noon instead of three. On the ridge you lean into it and your steps get shorter without asking you. We took the lower path at the fourth pass, which adds two kilometres and removes the only part where a gust could matter.

### The way down

The descent is the hard part. It is steep, stony, and it comes when you think that you have finished. Keep something to eat for the last hour.

## Would we do it again

Yes, in June, with more water and one hour more of daylight at each end.`
