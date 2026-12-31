import { Cell, Frame, Row, Stat } from '@/ds'
import { LineChart } from '@/ds/charts'
import { CodeBlock } from '@/ds/code'
import { FeatureRow } from '@/ds/site'
import { CleaningChart, DAYS, GapChart, HorizonChoice, MEAN, percent, SpreadChart } from '@/components/ofi-charts'
import { Details, Part, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/deepOfiStack'
import ofi from '@/data/deep-ofi.json'

export function DeepOfi() {
  return (
    <ProjectPage
      id="deep-ofi"
      result="An LSTM reads the order book of Nasdaq stocks better than a linear model does, by 0.56 points of R². That is about half the gap in the paper I replicated."
      links={[
        { href: 'https://github.com/yaaks7/deep-ofi/blob/main/reports/deep_ofi_report.pdf', label: 'Read the report' },
        { href: 'https://github.com/yaaks7/deep-ofi/blob/main/reports/slides.pdf', label: 'Slides' },
        { href: 'https://github.com/yaaks7/deep-ofi', label: 'Code' },
      ]}
    >
      <Frame>
        <Row><Cell pad={false}>
          <LineChart signature label="Out-of-sample R² of the LSTM on each test day" height={400} data={DAYS.map((x, i) => ({ x, y: ofi.daily.lstm[i] }))} formatY={percent} xTicks={3} header={<Stat hero label="LSTM, out-of-sample R²" value={percent(MEAN.lstm)} note="mean of 30 test days, June to September 2024" />} />
        </Cell></Row>
        <Row cols="repeat(3, minmax(0, 1fr))">
          <Cell><Stat label="Linear model, solved exactly" value={percent(MEAN.linear)} note="same days, same inputs" /></Cell>
          <Cell><Stat label="Lead of the LSTM" value="0.56 points" note="95% interval, 0.48 to 0.63" /></Cell>
          <Cell><Stat label="Stocks where it leads" value="10 of 10" note="significant at 1% on eight" /></Cell>
        </Row>
      </Frame>

      <Question title="Was the linear model given a fair chance?" facts={[
        { label: 'Stocks', value: 'Ten, on Nasdaq' },
        { label: 'Period', value: '105 days, May to September 2024' },
        { label: 'Data', value: 'Order book, ten levels, Databento' },
        { label: 'Test', value: '6 rolling windows, 30 days' },
        { label: 'History', value: '100 book updates' },
        { label: 'Forecast', value: 'Up to two price changes ahead' },
        { label: 'Entry', value: '10 ms after the signal' },
      ]}>
        <p>Order flow counts what buyers and sellers add to the book and take out of it. Kolm, Turiel and Westray showed that an LSTM fed with it forecasts the next price moves far better than a linear model.</p>
        <p>Their linear model was trained like a neural network, one small step at a time. A linear model does not need that: it has an exact solution. I ran the study again with that solution, on ten stocks, to see how much of the lead was left.</p>
        <p>On the first window, their recipe takes the linear model from 0.82% down to 0.38%. Solved exactly, it closes about half of the gap. The LSTM keeps the rest.</p>
      </Question>

      <Part title="The LSTM leads at every horizon, when it reads order flow" text={<p>With the raw book the order turns around and the linear model comes first. That ranking depends on how extreme inputs are clipped, so I draw no conclusion from it.</p>}>
        <HorizonChoice />
      </Part>

      <FeatureRow size="wide" title="Cleaning the data moves the score more than the model does" show={<CleaningChart />}>
        <p>A large order that takes several price levels appears as several rows with the same timestamp. Treat each row as an event, and the model “predicts” an update that has already happened.</p>
        <p>With one state per timestamp and an entry 10 ms later, the same LSTM goes from 11.20% to 1.52%.</p>
      </FeatureRow>

      <FeatureRow flip size="even" title="The lead is wide on some stocks and thin on others" show={<GapChart />}>
        <p>It passes one point on WBA and CSCO. On COST the 95% interval runs from −0.20 to 0.40, so that stock alone proves nothing.</p>
      </FeatureRow>

      <FeatureRow size="even" title="It does not pay for the spread" show={<SpreadChart />}>
        <p>The strongest tenth of the forecasts earns 7% to 22% of the bid-ask spread, before fees. This is a signal to combine with others or to time an order, not a strategy.</p>
      </FeatureRow>

      <Points title="What was wrong in the first version" items={[
        { title: 'Rows were counted as events', text: 'One order could span several rows, and the model saw the start of a move whose end was already known.' },
        { title: 'Trades had no delay', text: 'The first version bought at the last price it had seen. Now it enters 10 ms later.' },
        { title: 'The linear model saw less', text: 'It had one step of history and the networks had twenty. Now all read the same inputs.' },
        { title: 'A learning rate was chosen on test data', text: 'It is now chosen on validation days, then frozen. The main comparison was fixed before the later windows were run.' },
        { title: 'A “1 bp” cost was $0.0001', text: 'One basis point of a $190 stock is $0.019. Costs now follow the price.' },
      ]} />

      <Points title="What it does not prove" items={[
        { title: 'Ten stocks, five months', text: 'The paper used 115 stocks. A calmer or rougher year could change the size of the gap.' },
        { title: 'One random seed for the main comparison', text: 'Three seeds on the first window gave 1.41%, 1.42% and 1.29%.' },
        { title: 'Gains are measured at the mid price', text: 'Fees and passive orders are not modelled.' },
      ]} />

      <Details items={[
        { title: 'Keep one book state per timestamp', content: <CodeBlock lang="python" title="src/data/loader.py" code={COLLAPSE} /> },
        { title: 'The stack', content: <StackDiagram data={stack} /> },
        { title: 'Run it', content: <CodeBlock lang="shell" title="The order book data is licensed: the scripts fetch it with your own Databento key" code={RUN} /> },
      ]} />
    </ProjectPage>
  )
}

const COLLAPSE = `def collapse_events(df: pd.DataFrame) -> pd.DataFrame:
    out = df.drop_duplicates(subset=["date", "timestamp"], keep="last")
    out = out[out["bid_px_1"] < out["ask_px_1"]].reset_index(drop=True)
    logger.info(f"collapse_events: {len(df):,} rows -> {len(out):,} book states")
    return out`

const RUN = `uv sync
uv run pytest

# One stock, one window
uv run python run_kolm.py --tickers COST --windows 0

# Every table and figure of the report
uv run python run_analysis.py
uv run python run_figures.py`
