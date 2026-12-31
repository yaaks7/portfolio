'use client'
import { Toast } from '@base-ui/react/toast'
import { X } from 'lucide-react'
import { usePortal, useText } from '../../lib/text'

const manager = Toast.createToastManager()

/**
 * A short message in a corner. A function, not a tag: call it from anywhere.
 * @use The result of an action that is not visible on screen, above all with a way to undo it.
 * @avoid Something the user must read or decide: use Alert or Dialog. A field that is wrong: use its `error`.
 * @example
 * <Button onClick={() => notify({ title: 'Task moved to Friday', action: { label: 'Undo', onClick: () => {} } })}>Move the task</Button>
 * <Button onClick={() => notify({ title: 'Not sent', text: 'The connection was lost. Your message is kept.', tone: 'alert' })}>Fail</Button>
 */
export function notify({ title, text, tone = 'normal', action, id }: {
  /** What happened, in a few words. */
  title: string
  text?: string
  /** alert: it failed. The message then stays until it is closed. */
  tone?: 'normal' | 'alert'
  /** Undo, above all. */
  action?: { label: string; onClick: () => void }
  /** Calling again with the same id replaces the message. */
  id?: string
}) {
  const key: string = manager.add({
    id, title, description: text, type: tone, priority: tone === 'alert' ? 'high' : 'low', timeout: tone === 'alert' ? 0 : action ? 8000 : 5000,
    actionProps: action && { children: action.label, onClick: () => { action.onClick(); manager.close(key) } },
  })
  return key
}
/** Closes a message before its time: `notify.close(id)`, with the id you gave or the one `notify` returned. */
notify.close = (id: string) => manager.close(id)

function Messages() {
  const { toasts } = Toast.useToastManager(), text = useText()
  return toasts.map((t) => (
    <Toast.Root key={t.id} toast={t} className="ds-toast" swipeDirection={['down', 'right']}>
      <Toast.Content className="ds-toast-in">
        <div className="ds-toast-words"><Toast.Title className="ds-toast-title" /><Toast.Description className="ds-toast-text" /></div>
        {t.actionProps && <Toast.Action className="ds-toast-action" />}
        <Toast.Close className="ds-field-btn" aria-label={text.close}><X /></Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ))
}

/** Already inside DesignSystem. */
export function Toaster() {
  const container = usePortal()
  return <Toast.Provider toastManager={manager} limit={3}><Toast.Portal container={container}><Toast.Viewport className="ds-toasts"><Messages /></Toast.Viewport></Toast.Portal></Toast.Provider>
}
