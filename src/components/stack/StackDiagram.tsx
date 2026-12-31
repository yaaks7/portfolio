// The tools of a project and what flows between them, from a layout placed by hand (see sentimentStack.js).
// Each one holds a wide layout and a layout in two columns for phones. The component picks one from its own width, then makes it smaller if it still does not fit.
import { useId, useRef } from 'react'
import { useSize } from '@/ds'
import './StackDiagram.css'

type Group = { id: string; label: string; icon: string | null; pos: string; variant: string; x: number; y: number; w: number; h: number }
type Node = { id: string; cx: number; top: number; icon: string; name: string; role: string; tile: string }
type Edge = { d: string; kind: string; label: string | null; lx: number | null; ly: number | null; anchor: string }
type Layout = { w: number; h: number; groups: Group[]; nodes: Node[]; edges: Edge[] }
export type Stack = { icons: Record<string, string>; label: string; description: string; breakpoint: number; wide: Layout; narrow: Layout }

export function StackDiagram({ data }: { data: Stack }) {
  const frame = useRef<HTMLDivElement>(null), { width } = useSize(frame), id = useId().replace(/[^\w-]/g, '')
  const layout = width && width < data.breakpoint ? data.narrow : data.wide, scale = width ? Math.min(1, width / layout.w) : 1
  const mine = layout.groups.find((g) => g.variant === 'accent'), inMine = (e: Edge) => !!mine && (e.lx ?? 0) > mine.x && (e.ly ?? 0) > mine.y && (e.ly ?? 0) < mine.y + mine.h
  return (
    <figure className="sd">
      <div ref={frame} className="sd-frame" style={{ height: Math.ceil(layout.h * scale) }} aria-hidden="true">
        {width > 0 && (
          <div className="sd-stage" style={{ width: layout.w, height: layout.h, transform: `scale(${scale})` }}>
            {layout.groups.map((g) => (
              <div key={g.id} className="sd-group" data-mine={g.variant === 'accent' || undefined} style={{ left: g.x, top: g.y, width: g.w, height: g.h }}>
                <p className="sd-label" data-pos={g.pos}>{g.icon && <img src={data.icons[g.icon]} alt="" />}{g.label}</p>
              </div>
            ))}
            <svg className="sd-edges" width={layout.w} height={layout.h}>
              <defs>{['flow', 'link'].map((kind) => <marker key={kind} id={`${id}-${kind}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path className="sd-arrow" data-kind={kind} d="M0 0 L10 5 L0 10 z" /></marker>)}</defs>
              {layout.edges.map((e) => (
                <g key={e.d}>
                  <path className="sd-edge" data-kind={e.kind} d={e.d} markerEnd={`url(#${id}-${e.kind === 'flow' ? 'flow' : 'link'})`} />
                  {e.label && <text className="sd-word" data-mine={inMine(e) || undefined} x={e.lx ?? 0} y={e.ly ?? 0} textAnchor={e.anchor as 'start' | 'middle' | 'end'}>{e.label}</text>}
                </g>
              ))}
            </svg>
            {layout.nodes.map((n) => (
              <div key={n.id} className="sd-node" style={{ left: n.cx - 66, top: n.top }}>
                <div className="sd-tile" data-tile={n.tile || undefined}><img src={data.icons[n.icon]} alt="" /></div>
                <p className="sd-name"><span>{n.name}</span></p>
                <p className="sd-role"><span>{n.role}</span></p>
              </div>
            ))}
          </div>
        )}
      </div>
      <figcaption className="mt-4 max-w-measure text-muted">{data.description}</figcaption>
    </figure>
  )
}
