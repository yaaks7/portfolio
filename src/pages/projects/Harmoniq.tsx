import { Showcase } from '@/ds/site'
import { Details, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/harmoniqStack'

export function Harmoniq() {
  return (
    <ProjectPage
      id="energy-optimization"
      result="A team project that models the grid of Hydro-Québec. I built the network module: it draws the grid, computes the flow on the lines and shares the production between five sources."
      links={[{ href: 'https://github.com/Houjio/HarmoniQ', label: 'Code' }]}
    >
      <Showcase src="/img/harmoniq-interface.webp" title="HarmoniQ" label="The interface of HarmoniQ: a scenario on the left, and a map of Québec with its power stations and lines" />

      <Question title="Which plants should run, and where does the power go?" facts={[
        { label: 'My part', value: 'The network module' },
        { label: 'Sources', value: 'Hydro, wind, solar, nuclear, thermal' },
        { label: 'Grid', value: 'PyPSA' },
        { label: 'Solver', value: 'HiGHS, linear programming' },
        { label: 'Wind', value: '17 turbine models' },
      ]}>
        <p>Someone picks a scenario and the plants that take part in it. Each source has a module that forecasts what it can produce.</p>
        <p>The network module takes these forecasts and the demand, then looks for the cheapest way to serve it within the limits of the lines.</p>
      </Question>

      <Points title="What the network module does" items={[
        { title: 'Builds the grid', text: 'Nodes, lines and plants placed from their coordinates, with the length of each line taken from the map.' },
        { title: 'Computes the flow', text: 'AC and DC power flow, load and losses on each line, and the lines that come close to their limit.' },
        { title: 'Shares the production', text: 'The cheapest dispatch at each step, with the reservoirs of the dams and the trade with neighboring grids.' },
        { title: 'Brings the data together', text: 'Weather, demand and production are loaded side by side and kept in a cache.' },
      ]} />

      <Details items={[{ title: 'The stack, with my module in color', content: <StackDiagram data={stack} /> }]} />
    </ProjectPage>
  )
}
