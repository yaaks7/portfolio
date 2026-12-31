import { ButtonLink, CopyButton, KeyValue, Link, List, ListItem, Picture, Stat, useMedia } from '@/ds'
import { BarChart, SeriesChart } from '@/ds/charts'
import { Scene } from '@/ds/effects'
import { GridChart } from '@/components/grid-chart'
import { ProjectCard, ProjectGrid } from '@/components/project-card'
import { HorizonChart, MEAN, percent } from '@/components/ofi-charts'
import { Shell } from '@/components/Shell'
import ofi from '@/data/deep-ofi.json'
import { MARKET, QUINTILES } from '@/data/results'
import { price } from '@/lib/black-scholes'
import { CV, EMAIL, project, projectHref } from '@/site'

// The case of the page of the project: S = 110, K = 140, two years, volatility 18%, rate 4%.
const CASE = { s: 110, k: 140, t: 2, r: 0.04, v: 0.18, type: 'call' as const }
const SPOTS = Array.from({ length: 37 }, (_, i) => 60 + i * 5)

type Tall = { height: number }
const Horizons = ({ height }: Tall) => <HorizonChart input="OF" height={height} />
const CallChart = ({ height }: Tall) => <SeriesChart label="Call, strike 140, two years, volatility 18%" height={height} x={SPOTS.map(String)} xTicks={7} format={(v) => v.toFixed(2)} formatTick={(v) => v.toFixed(0)} series={[{ name: 'Today', values: SPOTS.map((s) => price({ ...CASE, s })) }, { name: 'At expiry', values: SPOTS.map((s) => Math.max(0, s - CASE.k)) }]} />
const MarketChart = ({ height }: Tall) => <BarChart across label="Right answers on days the models had never seen" height={height} highlight="Always up" data={MARKET.map((m) => ({ label: m.model, value: m.test }))} format={(v) => `${v.toFixed(1)}%`} />
const ToneChart = ({ height, across }: Tall & { across?: boolean }) => <BarChart across={across} label="Mean return of the next day, by tone of the news" height={height} data={QUINTILES} format={(v) => `${v.toFixed(2)}%`} />

// What each picture shows, for those who cannot see it.
const SEEN = {
  'deep-ofi': 'Out-of-sample R² of three models at ten horizons: the LSTM stays above the linear model everywhere',
  'grid-trading': 'USD/JPY in 2024: the price spends half of the year above the grid',
  'options-pricing': 'Value of a call today and at expiry, against the price of the stock',
  'ml-prediction': 'Accuracy on the test period: always up 57.1%, neural network 49.0%, random forest 43.5%',
  'sentiment-analysis': 'Mean return of the next day by fifth of sentiment: no order from negative to positive',
  'energy-optimization': 'The interface of HarmoniQ: a map of Québec with its power stations and lines',
}

export function Home() {
  // The width under which ProjectGrid has one column.
  const stacked = useMedia('(max-width: 767px)')
  return (
    <Shell current="/">
      <Scene low values={ofi.daily.lstm}>
        <h1 className="ds-title-1 max-w-[14em]">I test market ideas on real data and report what holds up</h1>
        <p className="mt-5 max-w-[34em] text-muted">Order flow, backtests and option pricing, from the raw data to the result. Each project says what worked and what did not.</p>
      </Scene>

      <ProjectGrid>
        <ProjectCard wide id="deep-ofi" label={SEEN['deep-ofi']}>
          <Horizons height={stacked ? 250 : 340} />
          <div className="mt-6 hidden grid-cols-3 gap-6 border-t border-line pt-6 md:grid">
            <Stat label="LSTM, mean out-of-sample R²" value={percent(MEAN.lstm)} />
            <Stat label="Linear model, same measure" value={percent(MEAN.linear)} />
            <Stat label="Stocks where the LSTM leads" value="10 of 10" />
          </div>
        </ProjectCard>
        <ProjectCard id="grid-trading" label={SEEN['grid-trading']}><GridChart height={stacked ? 250 : 320} /></ProjectCard>
        <ProjectCard id="options-pricing" label={SEEN['options-pricing']}><CallChart height={stacked ? 250 : 320} /></ProjectCard>
        <ProjectCard id="ml-prediction" label={SEEN['ml-prediction']}><MarketChart height={400} /></ProjectCard>
        <ProjectCard id="sentiment-analysis" label={SEEN['sentiment-analysis']}><ToneChart across={stacked} height={stacked ? 250 : 400} /></ProjectCard>
        <ProjectCard wide bare id="energy-optimization" label={SEEN['energy-optimization']}><img src="/img/harmoniq-interface.webp" alt="" width={1907} height={935} loading="lazy" className="block h-auto w-full" /></ProjectCard>
      </ProjectGrid>

      <section className="mt-16 grid gap-6 sm:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <h2 className="ds-title-2">Other projects</h2>
        <List label="Other projects">{(['ml-optimization', 'attention-comparator'] as const).map((id) => <ListItem key={id} title={project(id).title} text={project(id).text} href={projectHref(id)} arrow />)}</List>
      </section>

      <section className="mt-20 grid gap-8 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div className="max-w-xs"><Picture src="/img/portrait.webp" alt="Yanis Aksas" ratio="4 / 5" /></div>
        <div className="grid content-start gap-8">
          <h2 className="ds-title-2">About</h2>
          <div className="grid max-w-measure gap-5">
            <p>I studied mechanical engineering at Polytechnique Montréal and shaped the degree around quantitative finance: probability, numerical methods, data structures, then a semester at City University of Hong Kong on derivatives and mathematical finance. At PolyFinances I built tools for a student-managed fund.</p>
            <p>I am also a former sound engineer who co-founded a recording studio, and a lifelong basketball player.</p>
          </div>
          <KeyValue items={[
            { label: 'Now', value: 'Co-founder and CTO of DataRank' },
            { label: 'Before', value: 'Research assistant at CityU, on LLM agents for a trading platform' },
            { label: 'Degree', value: 'Mechanical engineering, Polytechnique Montréal' },
          ]} />
          <p><Link href="/background">Experience, studies and certificates</Link></p>
        </div>
      </section>

      <section className="mt-20 grid justify-items-start gap-6 border-t border-line pt-12 sm:mt-32 sm:pt-16">
        <h2 className="ds-title-2 max-w-[18em]">Open to quantitative finance roles</h2>
        <div className="flex flex-wrap gap-3"><ButtonLink href="/contact" variant="primary">Write to me</ButtonLink><ButtonLink href={CV}>Read my CV</ButtonLink><CopyButton size="md" variant="secondary" value={EMAIL} label="Copy my address" /></div>
      </section>
    </Shell>
  )
}
