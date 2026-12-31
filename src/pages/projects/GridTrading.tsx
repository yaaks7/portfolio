import { Cell, Frame, KeyValue, Row, Stat } from '@/ds'
import { CodeBlock } from '@/ds/code'
import { Showcase } from '@/ds/site'
import { GridChart } from '@/components/grid-chart'
import { Details, Part, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/gridTradingStack'
import { GRID } from '@/data/results'

const RUNS = [
  { label: 'Google, 2024', run: GRID.google, note: 'from 50,000 dollars' },
  { label: 'USD/JPY, 2024', run: GRID.yen, note: 'buying and holding gained 6.77%' },
]

export function GridTrading() {
  return (
    <ProjectPage
      id="grid-trading"
      result="Tests a grid strategy on past prices of 12 assets. The same idea gains 78% on Google in 2024 and loses 13% on USD/JPY."
      links={[{ href: 'https://grid-trading.streamlit.app/', label: 'Open the app' }, { href: 'https://github.com/yaaks7/grid-trading', label: 'Code' }]}
    >
      <Frame>
        <Row cols="repeat(2, minmax(0, 1fr))">
          {RUNS.map(({ label, run, note }) => (
            <Cell key={label}><div className="grid gap-8">
              <Stat hero label={label} value={run.total} note={note} />
              <KeyValue items={[{ label: 'Sharpe ratio', value: run.sharpe }, { label: 'Largest drop', value: run.drawdown }, { label: 'Winning trades', value: run.wins }, { label: 'Trades', value: run.trades }]} />
            </div></Cell>
          ))}
        </Row>
      </Frame>

      <Question title="Can a strategy earn without guessing the direction?" facts={[
        { label: 'Assets', value: '12, in five classes' },
        { label: 'Prices', value: 'Daily, Yahoo Finance' },
        { label: 'Signal', value: 'A candle touches a level' },
        { label: 'Trade', value: 'A long and a short together' },
        { label: 'Costs', value: '10 bps for each trade' },
      ]}>
        <p>A grid is a ladder of prices around a middle one. Each time the price touches a step, the strategy buys and sells at once, with a stop and a target on each side.</p>
        <p>It earns when the price goes back and forth. It loses when the price leaves in one direction and does not come back.</p>
      </Question>

      <Part title="The yen left the grid and stayed out of it" text={<p>The grid went from 142.60 to 152.60. USD/JPY closed above it on 111 days out of 212, so for half of the period there was nothing left to trade. Only 23% of the trades won.</p>}>
        <GridChart height={420} />
      </Part>

      <Part title="On Google, one jump in April makes close to half of the gain" text={<>
        <p>The account then peaks in late September and loses a quarter of its value by mid-December.</p>
        <p>This run uses settings I chose by hand, not the defaults of the app: 500 shares for each trade, and a target at half the distance of the stop. With that target, about two trades out of three must win to break even before costs. Here 67.65% did.</p>
      </>}>
        <Showcase src="/img/grid-results.webp" title="Grid Trading Backtester" label="The results of the app for Google in 2024: a return of 78.34%, the value of the account and its drops" caption="The app, after the run on Google." />
      </Part>

      <Points title="What it does not prove" items={[
        { title: 'The settings have seen the data', text: 'The default grids were chosen on 2023 to 2025, the same years the app tests. There is no period kept apart.' },
        { title: 'The default grid knows the end of the period', text: 'It is centered on the last 20-day average of the whole period, a price nobody has on the first day.' },
        { title: 'Tight grids lose', text: 'In my tests they lost money in 80% to 95% of the cases, a case being one asset over one year. With wider grids, a little over 55% were profitable.' },
        { title: 'Slippage and spread are left out', text: 'Orders are filled on daily candles, with a commission and nothing else.' },
      ]} />

      <Details items={[
        { title: 'Find the candles that touch the grid', content: <CodeBlock lang="python" title="src/strategy/grid_trading.py" code={SIGNALS} /> },
        { title: 'The stack', content: <StackDiagram data={stack} /> },
        { title: 'Run it', content: <CodeBlock lang="shell" code={RUN} /> },
      ]} />
    </ProjectPage>
  )
}

const SIGNALS = `lows = data['Low'].to_numpy()
highs = data['High'].to_numpy()

# Index of the first grid level >= each candle's low.
idx = np.searchsorted(self.grid_levels, lows, side='left')

signals = np.zeros(len(data), dtype=int)
in_bounds = idx < len(self.grid_levels)
signals[in_bounds] = self.grid_levels[idx[in_bounds]] <= highs[in_bounds]`

const RUN = `pip install -r requirements.txt

# The app
streamlit run streamlit_app/app.py

# One backtest, saved as CSV, JSON and HTML
python main.py --asset AAPL --start 2024-01-01 --end 2024-12-31`
