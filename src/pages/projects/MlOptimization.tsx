import { DataTable, Picture } from '@/ds'
import { Details, Part, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/mlOptimizationStack'
import { OPTIMIZERS } from '@/data/results'

const count = (v: number) => v.toLocaleString('en-US')

export function MlOptimization() {
  return (
    <ProjectPage
      id="ml-optimization"
      result="Trains a small neural network without gradients, in C++ on the GPU. My hybrid ADE beats random search on one network out of three."
      links={[]}
    >
      <DataTable label="ADE against random search on three networks" rows={OPTIMIZERS} rowKey={(o) => o.network + o.method} columns={[
        { key: 'network', label: 'Network', cell: (o) => `${o.network}, ${o.method}` },
        { key: 'accuracy', label: 'Training accuracy', numeric: true, main: true, cell: (o) => `${o.accuracy.toFixed(2)}%`, sort: (o) => o.accuracy },
        { key: 'evaluations', label: 'Evaluations', numeric: true, cell: (o) => count(o.evaluations), sort: (o) => o.evaluations },
        { key: 'minutes', label: 'Minutes', numeric: true, cell: (o) => o.minutes.toFixed(1), sort: (o) => o.minutes },
      ]} />

      <Question title="Can a network learn without gradients?" facts={[
        { label: 'Task', value: 'MNIST, handwritten digits' },
        { label: 'Language', value: 'C++17' },
        { label: 'GPU', value: 'ArrayFire' },
        { label: 'Baseline', value: 'RSO, random search' },
        { label: 'Largest network', value: '47,710 weights' },
      ]}>
        <p>An optimizer without gradients proposes weights, scores them on the images and tries again. It works even when the score has no derivative, which is the case in reinforcement learning. That was the reason for the study. The tests themselves are on MNIST only.</p>
      </Question>

      <Part title="On the largest network, random search stays ahead" text={<p>On the network of 784, 60 and 10 neurons, ADE levels off near 85%. RSO is above it from the start and goes on to 89%, with three times more evaluations. On the network with 30 neurons in the middle, ADE does better in half of the time.</p>}>
        <Picture src="/img/opti-graph.webp" ratio="2200 / 1221" fit="contain" alt="Accuracy against the number of evaluations: RSO reaches about 89% and ADE about 85%" caption="Accuracy against evaluations of the cost function, for RSO and ADE. CLPSO is not on this chart." />
      </Part>

      <Points title="The three algorithms" items={[
        { title: 'RSO', text: 'Random search. The baseline for the two others.' },
        { title: 'ADE', text: 'My hybrid: the adaptive search of RSO with the evolution step of differential evolution.' },
        { title: 'CLPSO', text: 'My implementation of a known particle swarm, where each particle learns from the best positions of the others.' },
      ]} />

      <Details items={[{ title: 'The stack', content: <StackDiagram data={stack} /> }]} />
    </ProjectPage>
  )
}
