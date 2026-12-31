'use client'
import { Tooltip as Base } from '@base-ui/react/tooltip'
import type { ReactElement } from 'react'
import { usePortal } from '../../lib/text'

/**
 * A few words that appear when the pointer rests on a control.
 * @use The name of an icon button, or a shortcut.
 * @avoid Anything people need to know. It never shows on a phone. Use a hint, or Popover.
 * @example
 * <Tooltip text="Ctrl B"><Button>Bold</Button></Tooltip>
 */
export function Tooltip({ text, side = 'top', disabled, children }: {
  /** At most six words. */
  text: string
  side?: 'top' | 'bottom' | 'left' | 'right'
  disabled?: boolean
  /** One element that can take the focus. */
  children: ReactElement
}) {
  const container = usePortal()
  return (
    <Base.Root disabled={disabled}>
      <Base.Trigger render={children} delay={450} />
      <Base.Portal container={container}>
        <Base.Positioner className="ds-layer ds-layer-tip" side={side} sideOffset={8} collisionPadding={8}>
          <Base.Popup className="ds-tip">{text}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}
