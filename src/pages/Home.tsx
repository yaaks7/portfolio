import { ButtonLink, Cell, CopyButton, Frame, KeyValue, Link, List, ListItem, Picture, PHONE, Row, Stat, useMedia } from '@/ds'
import { BarChart, SeriesChart } from '@/ds/charts'
import { Scene } from '@/ds/effects'
import { Showcase, WorkGrid, WorkItem } from '@/ds/site'
import { GridChart } from '@/components/grid-chart'
import { HorizonChart, MEAN, percent } from '@/components/ofi-charts'
import { Shell } from '@/components/Shell'
import ofi from '@/data/deep-ofi.json'
import { MARKET, QUINTILES } from '@/data/results'
import { greeks, price } from '@/lib/black-scholes'
import { CV, EMAIL, project, projectHref, type ProjectId } from '@/site'

const item = (id: ProjectId) => { const { title, text, note } = project(id); return { level: 2 as const, href: projectHref(id), title, text, note } }

// The case of the page of the project: S = 110, K = 140, two years, volatility 18%, rate 4%.
const CASE = { s: 110, k: 140, t: 2, r: 0.04, v: 0.18, type: 'call' as const }
const SPOTS = Array.from({ length: 37 }, (_, i) => 60 + i * 5)

export function Home() {
  const phone = useMedia(PHONE), tall = (height: number) => (phone ? 230 : height)
  return (
    <Shell current="/" note="The curve at the top is real: the out-of-sample R² of my order flow model on 30 days of trading, one point a day.">
      <Scene low values={ofi.daily.lstm}>
        <h1 className="ds-title-1 max-w-[13em]">I build market models and measure what they are worth</h1>
        <p className="mt-5 max-w-[34em] text-muted">Order flow, backtests and option pricing, from the raw data to the result. Each project says what worked and what did not.</p>
      </Scene>

      <WorkGrid>
        <WorkItem {...item('deep-ofi')}>
          <Showcase title="Deep Order Flow Imbalance" label="Out-of-sample R² of three models at ten horizons: the LSTM stays above the linear model everywhere">
            <div className="p-6"><Frame>
              <Row><Cell><HorizonChart input="OF" height={tall(300)} /></Cell></Row>
              <Row cols="repeat(3, minmax(0, 1fr))">
                <Cell><Stat label="LSTM" value={percent(MEAN.lstm)} note="mean out-of-sample R²" /></Cell>
                <Cell><Stat label="Linear model" value={percent(MEAN.linear)} note="solved exactly" /></Cell>
                <Cell><Stat label="Stocks where the LSTM leads" value="10 of 10" note="30 test days" /></Cell>
              </Row>
            </Frame></div>
          </Showcase>
        </WorkItem>
        <WorkItem {...item('grid-trading')}>
          <Showcase title="Grid Trading Backtester" label="USD/JPY in 2024: the price spends half of the year above the grid">
            <div className="p-8"><GridChart height={tall(520)} /></div>
          </Showcase>
        </WorkItem>
        <WorkItem {...item('options-pricing')}>
          <Showcase title="Options Pricing" width={680} label="Value of a call today and at expiry, against the price of the stock">
            <div className="grid gap-8 p-8">
              <SeriesChart label="Call, strike 140, two years, volatility 18%" height={tall(320)} x={SPOTS.map(String)} xTicks={7} format={(v) => v.toFixed(2)} formatTick={(v) => v.toFixed(0)} series={[{ name: 'Today', values: SPOTS.map((s) => price({ ...CASE, s })) }, { name: 'At expiry', values: SPOTS.map((s) => Math.max(0, s - CASE.k)) }]} />
              <KeyValue items={[{ label: 'Price at 110', value: price(CASE).toFixed(2) }, { label: 'Delta', value: greeks(CASE).delta.toFixed(3) }, { label: 'Vega', value: greeks(CASE).vega.toFixed(3) }]} />
            </div>
          </Showcase>
        </WorkItem>
        <WorkItem {...item('ml-prediction')}>
          <Showcase title="ML Market Prediction" width={680} label="Accuracy on the test period: always up 57.1%, neural network 49.0%, random forest 43.5%">
            <div className="p-8"><BarChart across label="Right answers on days the models had never seen" height={tall(440)} highlight="Always up" data={MARKET.map((m) => ({ label: m.model, value: m.test }))} format={(v) => `${v.toFixed(1)}%`} /></div>
          </Showcase>
        </WorkItem>
        <WorkItem {...item('sentiment-analysis')}>
          <Showcase title="Financial News Sentiment" label="Mean return of the next day by fifth of sentiment: no order from negative to positive">
            <div className="p-8"><BarChart label="Mean return of the next day, by tone of the news" height={tall(480)} data={QUINTILES} format={(v) => `${v.toFixed(2)}%`} /></div>
          </Showcase>
        </WorkItem>
        <WorkItem {...item('energy-optimization')}>
          <Showcase title="HarmoniQ" src="/img/harmoniq-interface.webp" label="The interface of HarmoniQ: a map of Québec with its power stations and lines" />
        </WorkItem>
      </WorkGrid>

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
            { label: 'Looking for', value: 'Roles in quantitative finance' },
            { label: 'Now', value: 'Co-founder and CTO of DataRank' },
            { label: 'Before', value: 'Research assistant at CityU, on LLM agents for a trading platform' },
            { label: 'Degree', value: 'Mechanical engineering, Polytechnique Montréal' },
          ]} />
          <p><Link href="/background">Experience, studies and certificates</Link></p>
        </div>
      </section>

      <section className="mt-20 grid justify-items-start gap-6 border-t border-line pt-12 sm:mt-32 sm:pt-16">
        <h2 className="ds-title-2 max-w-[18em]">You need someone who checks the result before believing it</h2>
        <div className="flex flex-wrap gap-3"><ButtonLink href="/contact" variant="primary">Write to me</ButtonLink><ButtonLink href={CV}>Read my CV</ButtonLink><CopyButton size="md" variant="secondary" value={EMAIL} label="Copy my address" /></div>
      </section>
    </Shell>
  )
}
