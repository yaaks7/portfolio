'use client'
import { ScrollArea as Base } from '@base-ui/react/scroll-area'
import type { ReactNode } from 'react'

/**
 * A part of the page that scrolls by itself, with thin bars.
 * @use A panel with a fixed height: a list next to a detail, a log.
 * @avoid The page itself. Two areas that scroll one inside the other.
 * @example
 * <ScrollArea label="Log" height={120}>{Array.from({ length: 12 }, (_, i) => <p key={i}>Line {i + 1}</p>)}</ScrollArea>
 */
export function ScrollArea({ label, height, children }: {
  /** Read by screen readers. The area can take the focus, so that the arrow keys scroll it. */
  label: string
  height: number | string
  children: ReactNode
}) {
  return (
    <Base.Root className="ds-scroll" style={{ height }}>
      <Base.Viewport className="ds-scroll-view" role="region" aria-label={label} tabIndex={0}><Base.Content>{children}</Base.Content></Base.Viewport>
      {(['vertical', 'horizontal'] as const).map((o) => <Base.Scrollbar key={o} orientation={o} className="ds-scroll-bar"><Base.Thumb className="ds-scroll-thumb" /></Base.Scrollbar>)}
    </Base.Root>
  )
}
