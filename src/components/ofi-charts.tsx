// The results of Deep OFI, drawn from the files of its repository. Used by its page and by the first page.
import { useState } from 'react'
import { Segments } from '@/ds'
import { BarChart, SeriesChart } from '@/ds/charts'
import ofi from '@/data/deep-ofi.json'

export const percent = (v: number) => `${v.toFixed(2)}%`
export const DAYS = ofi.days.map((d) => new Date(`${d}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))
const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length
export const MEAN = { linear: mean(ofi.daily.linear), lstm: mean(ofi.daily.lstm) }

const INPUTS = [{ value: 'OF', label: 'Order flow' }, { value: 'OFI', label: 'Imbalance' }, { value: 'LOB', label: 'Raw book' }] as const
type Input = (typeof INPUTS)[number]['value']

/** Out-of-sample R² at each horizon, for the three models. */
export function HorizonChart({ input, height = 320, hideLabel }: { input: Input; height?: number; hideLabel?: boolean }) {
  const h = ofi.horizons[input]
  return <SeriesChart hideLabel={hideLabel} label="Out-of-sample R² by horizon, in average price changes" height={height} x={ofi.horizonSteps.map(String)} format={percent} formatTick={(v) => `${v}%`} series={[{ name: 'LSTM', values: h.lstm }, { name: 'MLP', values: h.mlp }, { name: 'Linear', values: h.linear }]} />
}

export function HorizonChoice() {
  const [input, setInput] = useState<Input>('OF')
  return (
    <div className="grid gap-6">
      <div><Segments label="Input of the models" value={input} onChange={setInput} options={[...INPUTS]} /></div>
      <HorizonChart input={input} height={360} />
    </div>
  )
}

export const GapChart = () => <BarChart across label="Lead of the LSTM over the linear model, in points of R²" height={380} data={ofi.stocks.map((s) => ({ label: s.stock, value: s.gap }))} format={(v) => v.toFixed(2)} />

export const CleaningChart = () => (
  <BarChart grouped label="Mean out-of-sample R², same models, three ways to prepare the data" height={320} parts={['LSTM', 'Linear']} format={percent} formatTick={(v) => `${v}%`}
    data={['Raw rows', 'Merged', '10 ms later'].map((label, i) => ({ label, value: [ofi.cleaning.lstm[i], ofi.cleaning.linear[i]] }))} />
)

export const SpreadChart = () => (
  <BarChart across label="Gain of the strongest tenth of LSTM forecasts, as a share of the spread" height={380} format={(v) => `${v.toFixed(0)}%`}
    data={[...ofi.stocks].sort((a, b) => b.coverLstm - a.coverLstm).map((s) => ({ label: s.stock, value: s.coverLstm }))} />
)
