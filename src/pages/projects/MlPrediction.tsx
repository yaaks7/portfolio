import { PHONE, useMedia } from '@/ds'
import { BarChart } from '@/ds/charts'
import { CodeBlock } from '@/ds/code'
import { Details, Part, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/mlPredictionStack'
import { MARKET } from '@/data/results'

const percent = (v: number) => `${v.toFixed(1)}%`
const LEARNED = MARKET.filter((m) => ['Neural network', 'Random forest', 'Always up'].includes(m.model))

export function MlPrediction() {
  const phone = useMedia(PHONE)
  return (
    <ProjectPage
      id="ml-prediction"
      result="Two models try to say if the S&P 500 will close higher tomorrow. Both do worse than a rule that always answers “up”."
      links={[{ href: 'https://ml-trading.streamlit.app/', label: 'Open the app' }, { href: 'https://github.com/yaaks7/ml-trading', label: 'Code' }]}
    >
      <BarChart across label="Right answers on the test period, days the models had never seen" height={400} highlight="Always up" data={MARKET.map((m) => ({ label: m.model, value: m.test }))} format={percent} />

      <Question title="Is a model better than a rule of one line?" facts={[
        { label: 'Asset', value: 'S&P 500, daily' },
        { label: 'Target', value: 'Higher close the next day, yes or no' },
        { label: 'Inputs', value: '35 in this run' },
        { label: 'Models', value: 'Random forest, neural network' },
        { label: 'Rules', value: 'Six' },
        { label: 'Test', value: 'The last days, in order' },
      ]}>
        <p>A score of 55% sounds good until you count the days that went up. On this test period, that is 57.1% of them. A model has to beat that figure, not 50%.</p>
        <p>So the app runs six simple rules beside the two models, on the same days: always up, always down, random, momentum, mean reversion and frequency.</p>
      </Question>

      <Part title="They learned the past, not the market" text={<p>The random forest is right 76.1% of the time on the days it was trained on, and 43.5% on the others. The gap is overfitting. The rule learns nothing, so it cannot overfit.</p>}>
        <BarChart grouped label="Right answers, on the training days and on the test days" height={360} parts={['Training', 'Test']} data={LEARNED.map((m) => ({ label: phone ? m.short : m.model, value: [m.train, m.test] }))} format={percent} formatTick={(v) => `${v}%`} />
      </Part>

      <Points title="What it does not prove" items={[
        { title: 'One asset, one split', text: 'Another index or another period could give other figures.' },
        { title: 'The settings can see the test', text: 'The app shows the test score while you move the sliders. A clean study keeps a third period for that.' },
        { title: 'Prices go in as they are', text: 'Some inputs are raw price levels. When the index reaches new highs, the models meet values they never saw.' },
        { title: 'A right answer is not a gain', text: 'The size of the moves and the costs are not counted.' },
      ]} />

      <Details items={[
        { title: 'Label each day with what comes next', content: <CodeBlock lang="python" title="src/data/fetcher.py" code={TARGET} /> },
        { title: 'The stack', content: <StackDiagram data={stack} /> },
        { title: 'Run it', content: <CodeBlock lang="shell" code={RUN} /> },
      ]} />
    </ProjectPage>
  )
}

const TARGET = `df['Tomorrow_Price'] = df[target_column].shift(-1)
df['Target'] = (df['Tomorrow_Price'] > df[target_column]).astype(int)
df = df[:-1]  # last row has no next-day price to compare against`

const RUN = `pip install -r requirements.txt

# The app, with the two models
streamlit run streamlit_app/app.py

# The simple rules alone, from the terminal
python main.py --asset BTC-USD --start-date 2023-01-01 --end-date 2024-12-31

pytest tests/`
