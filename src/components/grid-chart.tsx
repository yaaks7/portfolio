import { CandleChart } from '@/ds/charts'
import usdjpy from '@/data/grid-usdjpy.json'

const DAYS = usdjpy.days.map((d) => new Date(`${d}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))
const DATA = DAYS.map((x, i) => ({ x, open: usdjpy.open[i], high: usdjpy.high[i], low: usdjpy.low[i], close: usdjpy.close[i] }))
const LOW = usdjpy.levels[0], HIGH = usdjpy.levels[usdjpy.levels.length - 1]

/** USD/JPY in 2024, with the lowest and the highest level of the grid that was tested on it. */
export const GridChart = ({ height = 380, hideLabel }: { height?: number; hideLabel?: boolean }) => (
  <CandleChart hideLabel={hideLabel} label="USD/JPY in 2024, one candle a day" height={height} data={DATA} levels={[{ value: HIGH, label: 'Top of the grid' }, { value: LOW, label: 'Bottom of the grid' }]} format={(v) => v.toFixed(2)} formatTick={(v) => v.toFixed(0)} xTicks={6} />
)
