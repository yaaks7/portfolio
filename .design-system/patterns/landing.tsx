'use client'
// Landing page. The product shows itself before anyone describes it. One light: the first screen.
import { Accordion, Button, ButtonLink, Cell, Frame, KeyValue, Link, List, ListItem, Picture, Row, SiteShell, Stat } from '@/ds'
import { SeriesChart } from '@/ds/charts'
import { Scene } from '@/ds/effects'
import { FeatureRow, Plans, Showcase } from '@/ds/site'

const LINKS = [{ href: '/harbours', label: 'Harbours' }, { href: '/price', label: 'Price' }, { href: '/help', label: 'Help' }]

export function Landing() {
  return (
    <SiteShell brand="Tideline" items={LINKS} actions={<ButtonLink href="/start" size="sm">Sign in</ButtonLink>} note="Made for small boats." links={[{ href: '/help', label: 'Help' }, { href: '/terms', label: 'Terms' }, { href: '/privacy', label: 'Privacy' }]}>
      {/* The series is a real one: the tide of the next three days. Say what your product draws, or leave `values` out. */}
      <Scene values={DAYS}>
        <h1 className="ds-title-1 max-w-[11em]">Know the water before you cast off</h1>
        <p className="mt-5 max-w-[32em] text-muted">Tide, wind and swell for your harbour, on one page you can read with wet hands.</p>
        <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/start" variant="primary" size="lg">Choose a harbour</ButtonLink><ButtonLink href="#today" size="lg">See today</ButtonLink></div>
      </Scene>

      {/* The product itself, with its own components, not a picture of it. */}
      <section id="today" aria-labelledby="today-title" className="mt-16 scroll-mt-8 sm:mt-24">
        <h2 id="today-title" className="ds-title-2 max-w-[18em]">The whole day, and the two hours that suit you</h2>
        <Frame className="mt-8">
          <Row cols="minmax(0,1.7fr) minmax(0,1fr)">
            <Cell aria-label="Tide"><SeriesChart area label="Tide at the old harbour, today" height={260} x={HOURS} series={[{ name: 'Water', values: TIDE }]} goal={{ value: 2.4, label: 'Your keel' }} format={(v) => `${v.toFixed(1)} m`} xTicks={7} /></Cell>
            <Cell aria-label="When to leave" className="grid content-center gap-5">
              <h3 className="ds-title-3">Leave between 10:00 and 12:00</h3>
              <KeyValue items={[{ label: 'Water over the bar', value: '4.6 m' }, { label: 'Wind', value: 'South west, 11 knots' }, { label: 'Swell', value: '0.6 m, every 7 s' }, { label: 'Back before', value: '18:20' }]} />
            </Cell>
          </Row>
          <Row cols="repeat(3, minmax(0, 1fr))">
            <Cell tone="strong"><Stat label="Low water" value="06:12" note="1.1 m" /></Cell>
            <Cell tone="strong"><Stat label="High water" value="12:24" note="5.2 m" /></Cell>
            <Cell tone="strong"><Stat label="Sunset" value="19:48" note="1 h 28 after your return" /></Cell>
          </Row>
        </Frame>
      </section>

      <FeatureRow size="narrow" title="One hand is enough" show={
        <Showcase kind="phone" label="Tideline on a phone: leave between 10 and 12, back before 18:20">
          <div className="flex flex-col gap-6 p-6">
            <Stat label="Leave between" value="10 and 12" note="4.6 m over the bar" />
            <List label="Why"><ListItem title="Wind" text="South west" aside="11 knots" /><ListItem title="Swell" text="Every 7 seconds" aside="0.6 m" /><ListItem title="Back before" text="The bar closes after" aside="18:20" /><ListItem title="High water" text="Then it falls for six hours" aside="12:24" /><ListItem title="Sunset" text="1 h 28 after your return" aside="19:48" /></List>
            <div className="mt-auto"><Button variant="primary" size="lg" full>I leave at 10:00</Button></div>
          </div>
        </Showcase>
      }>
        <p>The answer comes first, in the largest letters. What people press sits at the bottom, and is large enough for wet fingers.</p>
        <p>Tell it how deep your keel goes. It hides the hours when you would touch the bottom, and warns you when the wind turns against the tide.</p>
      </FeatureRow>

      <FeatureRow flip size="wide" title="It works where the network stops" show={<Picture src="/harbour.jpg" alt="Fishing boats in a harbour at dawn" ratio="3 / 2" />}>
        <p>The next seven days are kept on your phone each time you open the page at the quay. At sea, nothing has to load.</p>
      </FeatureRow>

      <section aria-labelledby="price-title" className="mt-20 sm:mt-32">
        <h2 id="price-title" className="ds-title-2">Two prices, no trial that forgets to end</h2>
        <Plans level={3} label="Prices" currency="EUR" terms={<>VAT included. Stop when you want, in your account. <Link href="/price">Everything that differs</Link></>} plans={[
          { name: 'One harbour', who: 'You go out from the same quay every time.', price: 0, adds: ['Tide, wind and swell, today and tomorrow', 'The hours that suit your keel'], action: <ButtonLink href="/start">Start with one</ButtonLink> },
          { name: 'Every harbour', who: 'You follow the coast, or spend the night somewhere else.', price: 24, per: 'a year', adds: ['Every harbour, seven days ahead', 'A message when the wind turns against the tide'], action: <ButtonLink href="/start?plan=all">Take every harbour</ButtonLink> },
        ]} />
      </section>

      <section aria-labelledby="ask-title" className="mt-20 grid gap-8 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <h2 id="ask-title" className="ds-title-2">Before you ask</h2>
        <Accordion items={[
          { title: 'Where do the tides come from?', content: 'From the hydrographic office of each country, updated once a year.' },
          { title: 'Can I trust it to navigate?', content: 'No. It helps you choose an hour. Your chart and your eyes decide the rest.' },
          { title: 'What happens when I stop paying?', content: 'You keep one harbour for free, with everything you wrote in your log.' },
        ]} />
      </section>

      <section aria-labelledby="start-title" className="mt-20 grid justify-items-start gap-6 border-t border-line pt-12 sm:mt-32 sm:pt-16">
        <h2 id="start-title" className="ds-title-2 max-w-[16em]">High water is at 12:24 today</h2>
        <ButtonLink href="/start" variant="primary" size="lg">Choose a harbour</ButtonLink>
      </section>
    </SiteShell>
  )
}

// Replace everything below with your data.
const HOURS = Array.from({ length: 25 }, (_, h) => `${String(h % 24).padStart(2, '0')}:00`)
const at = (h: number) => 3.15 - 2.05 * Math.cos(((h - 6.2) / 12.4) * 2 * Math.PI)
const TIDE = HOURS.map((_, h) => at(h))
const DAYS = Array.from({ length: 73 }, (_, h) => 3 - (1.3 + 0.8 * Math.sin((h / 72) * Math.PI)) * Math.cos(((h - 6.2) / 12.4) * 2 * Math.PI))
