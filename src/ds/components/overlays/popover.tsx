'use client'
import { Popover as Base } from '@base-ui/react/popover'
import { PreviewCard } from '@base-ui/react/preview-card'
import type { ReactElement, ReactNode } from 'react'
import { usePortal } from '../../lib/text'

/**
 * A small panel attached to a button.
 * @use A short explanation, a filter, two or three fields that belong to one control.
 * @avoid A list of actions: use Menu. A task that needs attention: use Dialog.
 * @example
 * <Popover trigger={<Button>How is it counted?</Button>} title="Streak">A day counts when you finish one lesson before midnight.</Popover>
 */
export function Popover({ trigger, title, children, side = 'bottom', align = 'start', width = 320, open, onOpenChange, onHover }: {
  /** One Button or IconButton. */
  trigger: ReactElement
  title?: string
  children: ReactNode
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  /** Pixels. It never gets wider than the screen. */
  width?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Also opens when the pointer rests on the trigger. For an information icon. */
  onHover?: boolean
}) {
  const container = usePortal()
  return (
    <Base.Root open={open} onOpenChange={onOpenChange && ((v) => onOpenChange(v))}>
      <Base.Trigger render={trigger} openOnHover={onHover} />
      <Base.Portal container={container}>
        <Base.Positioner className="ds-layer" side={side} align={align} sideOffset={8} collisionPadding={8}>
          <Base.Popup className="ds-pop ds-popover" style={{ width }}>
            {title && <Base.Title className="ds-title-4">{title}</Base.Title>}
            <div className="ds-popover-body">{children}</div>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}

/**
 * A preview of a link, shown when the pointer rests on it.
 * @use A person, a source, a page people may want to check without leaving.
 * @avoid Information that exists nowhere else. A phone never shows it.
 * @example
 * <p>Read <HoverCard href="/kelly" label="the lesson on stakes">A short lesson, 12 minutes.</HoverCard> first.</p>
 */
export function HoverCard({ href, label, children, width = 300 }: {
  href: string
  /** The words of the link. */
  label: ReactNode
  /** What the card shows. */
  children: ReactNode
  width?: number
}) {
  const container = usePortal()
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger className="ds-link" href={href}>{label}</PreviewCard.Trigger>
      <PreviewCard.Portal container={container}>
        <PreviewCard.Positioner className="ds-layer" sideOffset={8} collisionPadding={8}>
          <PreviewCard.Popup className="ds-pop ds-popover" style={{ width }}>{children}</PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  )
}
