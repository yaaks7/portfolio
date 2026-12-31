import { DataTable, PHONE, useMedia } from '@/ds'
import { BarChart } from '@/ds/charts'
import { CodeBlock } from '@/ds/code'
import { FeatureRow } from '@/ds/site'
import { Details, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/sentimentStack'
import { LABELS, QUINTILES } from '@/data/results'

const TONES = ['Positive', 'Negative', 'Neutral']

export function Sentiment() {
  const phone = useMedia(PHONE)
  // Four names do not fit under the bars of a phone: a table there.
  const labels = phone
    ? <DataTable label="Share of the articles with each label" rows={LABELS} rowKey={(m) => m.label} columns={[{ key: 'model', label: 'Model', cell: (m) => m.label }, ...TONES.map((name, i) => ({ key: name, label: name, numeric: true, main: true, cell: (m: { value: number[] }) => `${m.value[i].toFixed(1)}%` }))]} />
    : <BarChart label="Share of the articles with each label" height={340} parts={TONES} data={LABELS} format={(v) => `${v.toFixed(1)}%`} formatTick={(v) => `${v}%`} />
  return (
    <ProjectPage
      id="sentiment-analysis"
      result="Four models read the tone of 2,521 articles about 12 companies. The tone says nothing about the return of the next day: the correlation is 0.000."
      links={[{ href: 'https://github.com/yaaks7/financial-sentiment/blob/main/sentiment-analysis.ipynb', label: 'Read the notebook' }, { href: 'https://github.com/yaaks7/financial-sentiment', label: 'Code' }]}
    >
      <BarChart across={phone} label="Mean return of the next day, by tone of the news" height={380} data={QUINTILES} format={(v) => `${v.toFixed(2)}%`} />

      <Question title="Does good news come before a good day?" facts={[
        { label: 'Articles', value: '2,521, from NewsAPI' },
        { label: 'Period', value: 'June 11 to July 9, 2026' },
        { label: 'Companies', value: '12' },
        { label: 'Observations', value: '141 days of a company' },
        { label: 'Correlation', value: '0.000' },
        { label: '95% interval', value: '−0.187 to 0.177' },
      ]}>
        <p>FinBERT gives each article a score. I average the scores of a company for each trading day, then compare them with its return on the day after.</p>
        <p>If tone helped, the returns above would climb from the most negative news to the most positive. The days with the most positive news have the lowest return.</p>
      </Question>

      <FeatureRow size="wide" title="The models do not agree on what positive means" show={labels}>
        <p>VADER finds 63.5% of the articles positive. FinBERT, trained on financial text, finds 28.1%. BERT and FinBERT give the same label to 37.5% of them.</p>
        <p>A result on sentiment depends on the model that measures it, before any price comes in.</p>
      </FeatureRow>

      <Points title="What a simple join by date gets wrong" items={[
        { title: 'The return is already known', text: 'The return of a day holds moves that came before the article. The test uses the one that starts at the close and ends at the next close.' },
        { title: 'Weekend news disappears', text: 'An article on a Saturday has no price on the same date. Here it goes to the next trading day.' },
      ]} />

      <Points title="What it does not prove" items={[
        { title: '18 trading days', text: 'The interval leaves room for a small effect, in either direction. One month cannot rule it out.' },
        { title: 'Days, not hours', text: 'An article that comes out after the close counts for the day it was published.' },
        { title: 'Some articles count more than once', text: 'An article found for two companies is scored for both, and some only mention the company in passing.' },
        { title: 'Three companies have few days', text: 'Amazon has seven, Meta three and Microsoft six, too few to look at them alone.' },
      ]} />

      <Details items={[
        { title: 'Give each article its trading day', content: <CodeBlock lang="python" title="sentiment-analysis.ipynb" code={ALIGN} /> },
        { title: 'The stack', content: <StackDiagram data={stack} /> },
      ]} />
    </ProjectPage>
  )
}

const ALIGN = `# What a signal published on this date would need to predict
prices_daily['fwd_return_1d'] = prices_daily.groupby('ticker')['Close'].pct_change(1).shift(-1)

# Map each article to its next trading session instead of an exact-date match
sentiment_aligned = pd.merge_asof(
    sentiment_df,
    prices_daily[['ticker', 'date']].sort_values('date'),
    left_on='pub_date',
    right_on='date',
    by='ticker',
    direction='forward'
)`
