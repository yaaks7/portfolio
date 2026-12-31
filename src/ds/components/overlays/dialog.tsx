'use client'
import { AlertDialog } from '@base-ui/react/alert-dialog'
import { Dialog as Base } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import { useRef, useState, type ReactElement, type ReactNode } from 'react'
import { usePortal, useText } from '../../lib/text'
import { Button } from '../actions/button'

/**
 * A window above the page. The page waits until it closes.
 * @use A short task that must finish before going on: create, edit, share.
 * @avoid A yes or no question: use ConfirmDialog. Long content or details of a row: use Drawer. A message: use notify.
 * @example
 * <Dialog
 *   trigger={<Button>New album</Button>} title="New album"
 *   footer={<><DialogClose><Button>Cancel</Button></DialogClose><Button type="submit" form="album" variant="primary">Create</Button></>}
 * >
 *   <Form id="album" onSubmit={() => {}}><TextField label="Name" name="name" required /></Form>
 * </Dialog>
 */
export function Dialog({ trigger, title, description, children, footer, size = 'md', open, onOpenChange, keepOpen }: {
  /** The button that opens it. Leave it out when you control `open`. */
  trigger?: ReactElement
  title: string
  /** One sentence under the title. */
  description?: ReactNode
  children?: ReactNode
  /** Cancel first, then the main action. On a phone they share the width. */
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** A press outside does not close it. For a form with unsaved text. */
  keepOpen?: boolean
}) {
  const text = useText(), container = usePortal(), body = useRef<HTMLDivElement>(null)
  // A form starts in its first field, and not on the button that closes. Under a finger, a keyboard would hide the window at once.
  const first = (by: string) => (by !== 'touch' && body.current?.querySelector<HTMLElement>('form :is(input:not([type=hidden], [aria-hidden=true]), textarea, [role=combobox])')) || true
  return (
    <Base.Root open={open} onOpenChange={onOpenChange && ((v) => onOpenChange(v))} disablePointerDismissal={keepOpen}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal container={container}>
        <Base.Backdrop className="ds-scrim" />
        <Base.Viewport className="ds-dialog-view">
          <Base.Popup className="ds-dialog" data-size={size} initialFocus={first}>
            <header className="ds-dialog-head">
              <div>
                <Base.Title className="ds-title-3">{title}</Base.Title>
                {description && <Base.Description className="ds-dialog-about">{description}</Base.Description>}
              </div>
              <Base.Close render={<Button variant="quiet" icon={<X />} aria-label={text.close} />} />
            </header>
            {children && <div ref={body} className="ds-dialog-body" tabIndex={-1}>{children}</div>}
            {footer && <footer className="ds-dialog-foot">{footer}</footer>}
          </Base.Popup>
        </Base.Viewport>
      </Base.Portal>
    </Base.Root>
  )
}

/**
 * Makes a button close the window it is in.
 * @use Around the cancel button of a Dialog, or the button in the footer of a Drawer.
 * @avoid ConfirmDialog, which has its own buttons.
 */
export function DialogClose({ children }: { children: ReactElement }) {
  return <Base.Close render={children} />
}

/**
 * Asks before doing something that cannot be undone.
 * @use Deleting, leaving with unsaved work, sending money.
 * @avoid Anything that can be undone: do it, then offer "Undo" with notify.
 * @example
 * <ConfirmDialog
 *   trigger={<Button variant="danger">Delete</Button>} title="Delete 12 photos?" confirm="Delete the photos" danger
 *   onConfirm={() => {}}
 * >They will be gone from every device.</ConfirmDialog>
 */
export function ConfirmDialog({ trigger, title, children, confirm, cancel, danger, onConfirm, open, onOpenChange }: {
  trigger?: ReactElement
  /** A question that names what is at stake, such as "Delete 12 photos?". */
  title: string
  /** What happens if they say yes. */
  children?: ReactNode
  /** Repeats the action: "Delete the photos". Never "OK" or "Yes". */
  confirm: string
  cancel?: string
  danger?: boolean
  /** Return a promise and the button waits for it. If it fails, the message of the error shows in the window. */
  onConfirm: () => void | Promise<unknown>
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const text = useText(), container = usePortal()
  const [own, setOwn] = useState(false), [busy, setBusy] = useState(false), [failed, setFailed] = useState('')
  const set = (v: boolean) => { if (busy) return; setFailed(''); setOwn(v); onOpenChange?.(v) }
  const run = async () => {
    setBusy(true); setFailed('')
    try { await onConfirm(); setOwn(false); onOpenChange?.(false) } catch (e) { setFailed(e instanceof Error && e.message ? e.message : text.failed) }
    setBusy(false)
  }
  return (
    <AlertDialog.Root open={open ?? own} onOpenChange={(v) => set(v)}>
      {trigger && <AlertDialog.Trigger render={trigger} />}
      <AlertDialog.Portal container={container}>
        <AlertDialog.Backdrop className="ds-scrim" />
        <AlertDialog.Viewport className="ds-dialog-view">
          <AlertDialog.Popup className="ds-dialog" data-size="sm">
            <div className="ds-dialog-head"><div>
              <AlertDialog.Title className="ds-title-3">{title}</AlertDialog.Title>
              {children && <AlertDialog.Description className="ds-dialog-about">{children}</AlertDialog.Description>}
              {failed && <p role="alert" className="ds-dialog-failed">{failed}</p>}
            </div></div>
            <footer className="ds-dialog-foot">
              <AlertDialog.Close render={<Button disabled={busy}>{cancel ?? text.cancel}</Button>} />
              <Button variant={danger ? 'danger' : 'primary'} data-solid={danger || undefined} loading={busy} onClick={run}>{confirm}</Button>
            </footer>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
