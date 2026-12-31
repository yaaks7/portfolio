import { DataTable, PHONE, useMedia } from '@/ds'
import { BarChart } from '@/ds/charts'
import { CodeBlock } from '@/ds/code'
import { FeatureRow, Showcase } from '@/ds/site'
import { Details, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/attentionComparatorStack'
import { ATTENTION, ATTENTION_BY_DOMAIN } from '@/data/results'

export function Attention() {
  // Four names do not fit under the bars of a phone: a table there.
  const byDomain = useMedia(PHONE)
    ? <DataTable label="Largest attention from [CLS], by domain" rows={ATTENTION_BY_DOMAIN} rowKey={(d) => d.label} columns={[{ key: 'domain', label: 'Domain', cell: (d) => d.label }, ...ATTENTION.map((m, i) => ({ key: m.model, label: m.model, numeric: true, main: true, cell: (d: { value: number[] }) => d.value[i].toFixed(3) }))]} />
    : <BarChart grouped label="Largest attention from [CLS], by domain" height={340} parts={ATTENTION.map((m) => m.model)} data={ATTENTION_BY_DOMAIN} format={(v) => v.toFixed(3)} formatTick={(v) => v.toFixed(2)} />
  return (
    <ProjectPage
      id="attention-comparator"
      result="BERT, DistilBERT and RoBERTa read the same 100 headlines. DistilBERT is twice as fast as BERT, with 39% fewer parameters."
      links={[{ href: 'https://github.com/yaaks7/GE1356_project/blob/main/attention-comparison.ipynb', label: 'Read the notebook' }, { href: 'https://github.com/yaaks7/GE1356_project', label: 'Code' }]}
    >
      <DataTable label="The three models on the same headlines" rows={ATTENTION} rowKey={(m) => m.model} columns={[
        { key: 'model', label: 'Model', cell: (m) => m.model },
        { key: 'time', label: 'Time for a headline', numeric: true, main: true, cell: (m) => `${m.time.toFixed(1)} ms`, sort: (m) => m.time },
        { key: 'spread', label: 'Spread', numeric: true, cell: (m) => `± ${m.spread.toFixed(1)} ms` },
        { key: 'parameters', label: 'Parameters', numeric: true, cell: (m) => `${m.parameters.toFixed(1)} million`, sort: (m) => m.parameters },
        { key: 'cls', label: 'Largest attention from [CLS]', numeric: true, cell: (m) => m.cls.toFixed(3), sort: (m) => m.cls },
      ]} />

      <Question title="Do three related models look at a sentence the same way?" facts={[
        { label: 'Text', value: 'AG News, 100 headlines' },
        { label: 'Domains', value: 'World, sports, business, science' },
        { label: 'Measured on', value: 'The last layer, all heads averaged' },
        { label: 'Machine', value: 'CPU' },
        { label: 'Course', value: 'City University of Hong Kong' },
      ]}>
        <p>DistilBERT is a compressed BERT with half of the layers. RoBERTa keeps the shape of BERT and trains it in another way.</p>
        <p>Each model starts a sentence with a special token, [CLS] in BERT. I look at how it spreads its attention over the other tokens. A high maximum means that this token fixes on one of them.</p>
      </Question>

      <FeatureRow size="wide" title="The order is the same in the four domains" show={byDomain}>
        <p>The first token of RoBERTa fixes the most on one word, the one of BERT the least, and DistilBERT sits between them. The subject of the headline changes little.</p>
        <p>This is only about the first token. Over the whole headline, DistilBERT spreads its attention more than BERT: an entropy of 58.3 against 55.9.</p>
      </FeatureRow>

      <FeatureRow flip size="even" title="Each head has its own pattern" show={<Showcase src="/img/attention-view.webp" title="BertViz" label="A grid of small drawings, one for each head of BERT. One is open and shows lines between the words of a sentence" />}>
        <p>BertViz draws every head of every layer. The averages above hide this variety.</p>
      </FeatureRow>

      <Points title="What went wrong" items={[
        { title: 'A ratio of 33 that means nothing', text: 'I compared the attention on content words with the attention on words such as “the”. RoBERTa writes them with a mark for the space, “Ġthe”, and my list did not have it. Almost no word was counted, so the ratio jumped. I do not use it.' },
      ]} />

      <Points title="What it does not prove" items={[
        { title: 'Attention does not explain a decision', text: 'These figures describe where a model looks, not why it answers.' },
        { title: 'Speed was measured once', text: 'One run on one processor. The ratio between models matters more than the milliseconds.' },
        { title: 'Headlines are short', text: 'Long documents could give another order.' },
      ]} />

      <Details items={[
        { title: 'Measure the attention from the first token', content: <CodeBlock lang="python" title="attention-comparison.ipynb" code={MEASURE} /> },
        { title: 'The stack', content: <StackDiagram data={stack} /> },
      ]} />
    </ProjectPage>
  )
}

const MEASURE = `last_attention = attentions[-1][0]  # [heads, seq_len, seq_len]

cls_attention = last_attention[:, 0, :].mean(dim=0)  # Mean over heads
self_attention = torch.diagonal(last_attention.mean(dim=0))`
