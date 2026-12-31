'use client'
import { Form as Base } from '@base-ui/react/form'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { useText } from '../../lib/text'

/**
 * Holds fields, sends their values, and shows what is wrong.
 * @use Every group of fields sent together. It keeps a comfortable width by itself.
 * @avoid Settings that save one by one: use Switch and Select without a Form.
 * @example
 * <Form onSubmit={(values) => console.log(values)} errors={{ name: 'This name has no letters.', email: 'This address already has an account. Sign in instead.' }} actions={<Button type="submit" variant="primary">Create the account</Button>}>
 *   <TextField label="Name" name="name" required autoComplete="name" />
 *   <TextField label="Email" name="email" type="email" required autoComplete="email" />
 * </Form>
 */
export function Form({ id, onSubmit, errors = {}, failed, actions, wide, children, className }: {
  /** For a submit button outside the form, such as the `footer` of a Dialog: `<Button type="submit" form="price">`. */
  id?: string
  /** Called with the values by field name, once the browser checks pass. */
  onSubmit?: (values: Record<string, unknown>) => void
  /** What the server or the app refused, by field name. Each message shows under its field, and in a summary from two of them, and the first wrong field takes the focus. Use it for everything the app checks. `required` on a field is checked by the browser before that: choose one of the two for a whole form. */
  errors?: Record<string, string>
  /** The whole form failed, for example no connection. The message comes in sight by itself: no `notify` with it. */
  failed?: ReactNode
  /** The submit button first, then a way out. */
  actions?: ReactNode
  /** Uses all the width, for forms with columns. */
  wide?: boolean
  children: ReactNode
  className?: string
}) {
  const text = useText(), ref = useRef<HTMLFormElement>(null), [left, setLeft] = useState<string[] | null>(null), all = Object.entries(errors), list = all.filter(([name]) => !left || left.includes(name))
  const go = (name: string) => ref.current?.querySelector<HTMLElement>(`[data-field="${CSS.escape(name)}"] :is(input:not([type=hidden], [aria-hidden=true]), textarea, button, [tabindex="0"])`)?.focus()
  // The summary comes above the first wrong field and pushes it away: bring both back in sight.
  const wrong = all.map(([name]) => name).join()
  useEffect(() => {
    if (!wrong) return
    const f = requestAnimationFrame(() => {
      const names = wrong.split(','), first = [...(ref.current?.querySelectorAll<HTMLElement>('[data-field]') ?? [])].find((el) => names.includes(el.dataset.field!))
      if (!first) return
      go(first.dataset.field!)
      document.activeElement?.scrollIntoView({ block: 'center' })
    })
    return () => cancelAnimationFrame(f)
  }, [wrong])
  // A field that is filled again leaves the summary.
  useEffect(() => {
    const form = ref.current
    if (!form || !wrong) return setLeft(null)
    const read = () => setLeft((old) => { const now = wrong.split(',').filter((n) => { const f = form.querySelector(`[data-field="${CSS.escape(n)}"]`); return !f || f.matches('[data-invalid], :has([data-invalid])') }); return old?.join() === now.join() ? old : now })
    read()
    const watch = new MutationObserver(read)
    watch.observe(form, { subtree: true, attributes: true, attributeFilter: ['data-invalid'] })
    return () => watch.disconnect()
  }, [wrong])
  // The button that was pressed is at the end of the form, the message at its start.
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { if (failed) box.current?.scrollIntoView({ block: 'nearest' }) }, [failed])
  return (
    <Base ref={ref} id={id} className={cx('ds-form', className)} data-wide={wide || undefined} errors={errors} onFormSubmit={(v) => onSubmit?.(v)}>
      <div ref={box} role="alert" className="ds-form-errors" data-one={(!failed && list.length === 1) || undefined} hidden={!failed && !list.length}>
        {failed ? <p>{failed}</p> : list.length > 0 && <><p>{text.fixErrors(list.length)}</p><ul>{list.map(([name, message]) => <li key={name}><button type="button" className="ds-link" onClick={() => go(name)}>{message}</button></li>)}</ul></>}
      </div>
      {children}
      {actions && <div className="ds-form-actions">{actions}</div>}
    </Base>
  )
}
