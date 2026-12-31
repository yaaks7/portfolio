'use client'
import { Drawer as Base } from '@base-ui/react/drawer'
import { X } from 'lucide-react'
import type { ReactElement, ReactNode } from 'react'
import { usePortal, useText } from '../../lib/text'
import { PHONE, useMedia } from '../../lib/use-media'
import { Button } from '../actions/button'

/**
 * A panel that slides from the side. On a phone it comes from the bottom and closes with a swipe.
 * @use Details of a row, filters, a cart, a long form that keeps the page in view.
 * @avoid A short question: use ConfirmDialog. The main navigation: AppShell already does it.
 * @example
 * <Drawer trigger={<Button>Filters</Button>} title="Filters" footer={<Button variant="primary" full>Show 24 results</Button>}>
 *   <TextField label="City" />
 * </Drawer>
 */
export function Drawer({ trigger, title, description, children, footer, side = 'right', width = 440, open, onOpenChange }: {
  trigger?: ReactElement
  title: string
  description?: ReactNode
  children: ReactNode
  /** Stays visible while the content scrolls. */
  footer?: ReactNode
  /** On a phone it always comes from the bottom, except the left one. */
  side?: 'right' | 'left' | 'bottom'
  /** Pixels, for a side panel. */
  width?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const text = useText(), container = usePortal(), phone = useMedia(PHONE)
  const from = phone && side === 'right' ? 'bottom' : side
  return (
    <Base.Root open={open} onOpenChange={onOpenChange && ((v) => onOpenChange(v))} swipeDirection={from === 'bottom' ? 'down' : from}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal container={container}>
        <Base.Backdrop className="ds-scrim" />
        <Base.Viewport className="ds-drawer-view" data-from={from}>
          <Base.Popup className="ds-drawer" data-from={from} style={from === 'bottom' ? undefined : { width }}>
            {from === 'bottom' && <span className="ds-drawer-grip" aria-hidden="true" />}
            <header className="ds-dialog-head">
              <div>
                <Base.Title className="ds-title-3">{title}</Base.Title>
                {description && <Base.Description className="ds-dialog-about">{description}</Base.Description>}
              </div>
              <Base.Close render={<Button variant="quiet" icon={<X />} aria-label={text.close} />} />
            </header>
            <Base.Content className="ds-dialog-body" tabIndex={-1}>{children}</Base.Content>
            {footer && <footer className="ds-dialog-foot">{footer}</footer>}
          </Base.Popup>
        </Base.Viewport>
      </Base.Portal>
    </Base.Root>
  )
}
