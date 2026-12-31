'use client'
import { Field } from '@base-ui/react/field'
import { Fieldset } from '@base-ui/react/fieldset'
import { CircleAlert } from 'lucide-react'
import { cloneElement, type ReactElement, type ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { useText } from '../../lib/text'

/** What every field accepts. */
export type FieldProps = {
  /** Always visible. Never use the placeholder as a label. */
  label: string
  /** One line of help under the field. The error replaces it. */
  hint?: ReactNode
  /** Says what is wrong and how to fix it. Setting it puts the field in error. */
  error?: ReactNode
  /** Adds "optional" to the label. Required fields carry no mark. */
  optional?: boolean
  /** Hides the label on screen but keeps it for screen readers. Only when the place makes it obvious, such as a search. */
  hideLabel?: boolean
  disabled?: boolean
  /** Key of the value in the form. */
  name?: string
  className?: string
}

/** Under a control: its help, or what is wrong. Internal. */
export function Messages({ hint, error, id }: Pick<FieldProps, 'hint' | 'error'> & { id?: string }) {
  const text = useText(), mark = <CircleAlert size={16} aria-hidden="true" />
  return (
    <>
      {hint && !error && <Field.Description id={id} className="ds-field-hint">{hint}</Field.Description>}
      {error
        ? <Field.Error id={id} match className="ds-field-error">{mark}<span>{error}</span></Field.Error>
        // Without a message from the app, show the one of the browser or of the Form.
        // A field left empty, or an email that is not one, is said in the language of the app, not of the browser.
        : <Field.Validity>{(v) => <Field.Error className="ds-field-error" render={(p) => <div {...p}>{mark}<span>{v.validity.valueMissing ? text.required : v.validity.typeMismatch ? text.badAddress : p.children}</span></div>} />}</Field.Validity>}
    </>
  )
}

/** Label, control, message. Internal: it holds one control. */
export function FieldShell({ label, hint, error, optional, hideLabel, disabled, name, className, size, aside, renderLabel, control, wrap, children }: FieldProps & {
  size?: 'md' | 'lg'
  /** On the right of the label: a count, a value. */
  aside?: ReactNode
  /** Controls that are not native inputs bring their own label element. */
  renderLabel?: ReactElement<{ className?: string; children?: ReactNode }>
  /** Id of a control that is a plain button. The label then has the id `x-label` and the message `x-help`. */
  control?: string
  /** The root of a control that has one. It must sit inside the field, otherwise the form does not send its value. */
  wrap?: (inside: ReactNode) => ReactNode
  children: ReactNode
}) {
  const text = useText()
  const inside = <>{label}{optional && <span className="ds-field-optional"> {text.optional}</span>}</>
  const body = (
    <>
      <div className={hideLabel ? 'ds-sr' : 'ds-field-top'}>
        {renderLabel
          ? cloneElement(renderLabel, { className: 'ds-field-label', children: inside })
          : <Field.Label className="ds-field-label" {...(control && { id: `${control}-label`, htmlFor: control })}>{inside}</Field.Label>}
        {aside && <span className="ds-field-aside">{aside}</span>}
      </div>
      {children}
    </>
  )
  return (
    <Field.Root className={cx('ds-field', className)} invalid={!!error || undefined} disabled={disabled} name={name} data-size={size} data-field={name}>
      {wrap ? wrap(body) : body}
      <Messages hint={hint} error={error} id={control && `${control}-help`} />
    </Field.Root>
  )
}

/** Same thing for several controls under one title: radios, checkboxes. Internal. */
export function GroupShell({ label, hint, error, optional, hideLabel, disabled, name, className, group, layout, cols, aside, children }: FieldProps & {
  group: ReactElement
  /** Next to the label: what is chosen, when the controls do not say it. */
  aside?: ReactNode
  /** Class that places the controls. */
  layout?: string
  cols?: number
  children: ReactNode
}) {
  const text = useText()
  return (
    <Field.Root className={cx('ds-field', className)} invalid={!!error || undefined} disabled={disabled} name={name} data-field={name}>
      <Fieldset.Root render={group}>
        <Fieldset.Legend className={hideLabel ? 'ds-sr' : 'ds-field-label'}>{label}{optional && <span className="ds-field-optional"> {text.optional}</span>}{aside && <span className="ds-field-chosen"> {aside}</span>}</Fieldset.Legend>
        <div className={layout} data-cols={cols}>{children}</div>
      </Fieldset.Root>
      <Messages hint={hint} error={error} />
    </Field.Root>
  )
}

/**
 * Fields that go together, under one title.
 * @use A form with more than five fields, or fields that only make sense together: an address, a card holder.
 * @avoid A single choice with several answers: use RadioGroup.
 * @example
 * <FieldGroup title="Address" cols={2}>
 *   <TextField label="Postcode" autoComplete="postal-code" />
 *   <TextField label="City" autoComplete="address-level2" />
 * </FieldGroup>
 */
export function FieldGroup({ title, text, cols = 1, children }: {
  /** Leave it out to only put fields side by side. */
  title?: string
  /** One sentence under the title. */
  text?: ReactNode
  /** Side by side only when the fields are short and read together. One column on a phone. */
  cols?: 1 | 2 | 3
  children: ReactNode
}) {
  return (
    <Fieldset.Root className="ds-fields">
      {title && <Fieldset.Legend className="ds-title-4 ds-fields-title">{title}</Fieldset.Legend>}
      {text && <p className="ds-fields-text">{text}</p>}
      <div className="ds-fields-grid" data-cols={cols}>{children}</div>
    </Fieldset.Root>
  )
}
