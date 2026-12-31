import type { ReactNode } from 'react'

/**
 * Buttons that belong together, joined in one block.
 * @use Two to four actions of the same kind and the same weight, such as zoom in and zoom out.
 * @avoid Choosing a value: use Segments. A primary next to a cancel: leave them apart.
 * @example
 * <ButtonGroup label="Zoom"><Button icon={<Minus />} aria-label="Zoom out" /><Button icon={<Plus />} aria-label="Zoom in" /></ButtonGroup>
 */
export function ButtonGroup({ label, children }: {
  /** Read by screen readers. */
  label: string
  /** Button or IconButton elements, all of the same size. */
  children: ReactNode
}) {
  return <div role="group" aria-label={label} className="ds-btn-group">{children}</div>
}
