// Black-Scholes, computed in the browser with the formulas of the project.
import { useState } from 'react'
import { Cell, Frame, Row, Segments, Slider, Stat } from '@/ds'
import { SeriesChart } from '@/ds/charts'
import { greeks, price, type Option } from '@/lib/black-scholes'

const SPOTS = Array.from({ length: 49 }, (_, i) => 20 + i * 5), money = (v: number) => v.toFixed(2), whole = (v: number) => v.toFixed(0)

export function OptionLab() {
  const [o, setOption] = useState<Option>({ s: 110, k: 140, t: 2, r: 0.04, v: 0.18, type: 'call' })
  const set = (part: Partial<Option>) => setOption((was) => ({ ...was, ...part })), g = greeks(o), sign = o.type === 'call' ? 1 : -1
  return (
    <Frame>
      <Row cols="minmax(0, 1.8fr) minmax(0, 1fr)">
        <Cell>
          <SeriesChart label={`Value of the ${o.type}, by price of the stock`} height={420} x={SPOTS.map(String)} xTicks={7} format={money} formatTick={whole} series={[{ name: 'Today', values: SPOTS.map((s) => price({ ...o, s })) }, { name: 'At expiry', values: SPOTS.map((s) => Math.max(0, sign * (s - o.k))) }]} />
        </Cell>
        <Cell>
          <div className="grid gap-6">
            <Segments full label="Type of option" value={o.type} onChange={(type) => set({ type })} options={[{ value: 'call', label: 'Call' }, { value: 'put', label: 'Put' }]} />
            <Slider label="Price of the stock" value={o.s} onChange={(s: number) => set({ s })} min={20} max={260} />
            <Slider label="Strike" value={o.k} onChange={(k: number) => set({ k })} min={40} max={240} />
            <Slider label="Years to expiry" value={o.t} onChange={(t: number) => set({ t })} min={0.1} max={5} step={0.1} format={(v) => v.toFixed(1)} />
            <Slider label="Volatility" value={Math.round(o.v * 100)} onChange={(v: number) => set({ v: v / 100 })} min={5} max={80} format={(v) => `${v}%`} />
            <Slider label="Interest rate" value={Math.round(o.r * 1000) / 10} onChange={(r: number) => set({ r: r / 100 })} min={0} max={10} step={0.5} format={(v) => `${v}%`} />
          </div>
        </Cell>
      </Row>
      <Row cols="repeat(6, minmax(0, 1fr))" phone={2}>
        <Cell><Stat label={`Price of the ${o.type}`} value={money(price(o))} /></Cell>
        <Cell><Stat label="Delta" value={g.delta.toFixed(3)} /></Cell>
        <Cell><Stat label="Gamma" value={g.gamma.toFixed(4)} /></Cell>
        <Cell><Stat label="Theta, a day" value={g.theta.toFixed(4)} /></Cell>
        <Cell><Stat label="Vega, a point" value={g.vega.toFixed(3)} /></Cell>
        <Cell><Stat label="Rho, a point" value={g.rho.toFixed(3)} /></Cell>
      </Row>
    </Frame>
  )
}
