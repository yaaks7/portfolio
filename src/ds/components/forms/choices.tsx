'use client'
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { Field } from '@base-ui/react/field'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { Check, CircleAlert, Minus } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { GroupShell, type FieldProps } from './field'

export type Choice = {
  value: string
  label: string
  /** One line that helps to choose. */
  hint?: ReactNode
  disabled?: boolean
}
const Words = ({ label, hint }: { label: ReactNode; hint?: ReactNode }) => <span className="ds-choice-words"><span>{label}</span>{hint && <small>{hint}</small>}</span>
const Box = (props: { value?: string; checked?: boolean; defaultChecked?: boolean; indeterminate?: boolean; disabled?: boolean; required?: boolean; name?: string; onCheckedChange?: (v: boolean) => void; className?: string }) => (
  <BaseCheckbox.Root {...props} className={cx('ds-check', props.className)}>
    <BaseCheckbox.Indicator className="ds-check-mark">{props.indeterminate ? <Minus /> : <Check />}</BaseCheckbox.Indicator>
  </BaseCheckbox.Root>
)

/**
 * One thing to accept or to tick.
 * @use Accepting terms, an option saved with the form, a row to select.
 * @avoid A setting that applies right away: use Switch. Several related boxes: use CheckboxGroup.
 * @example
 * <Checkbox label="Send me the summary every Monday" />
 * <Checkbox label="I accept the terms" error="Accept the terms to create the account." />
 */
export function Checkbox({ label, hint, error, checked, defaultChecked, onChange, indeterminate, disabled, required, name, hideLabel, className }: {
  label: ReactNode
  hint?: ReactNode
  error?: ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  /** Some of the things it stands for are ticked, not all. */
  indeterminate?: boolean
  disabled?: boolean
  required?: boolean
  name?: string
  /** Only in a table, where the row says what it is. */
  hideLabel?: boolean
  className?: string
}) {
  return (
    <Field.Root className={cx('ds-field', className)} invalid={!!error || undefined} disabled={disabled} name={name} data-field={name}>
      <Field.Label className="ds-choice">
        <Box checked={checked} defaultChecked={defaultChecked} indeterminate={indeterminate} required={required} onCheckedChange={(v) => onChange?.(v)} />
        {hideLabel ? <span className="ds-sr">{label}</span> : <Words label={label} hint={hint} />}
      </Field.Label>
      {error ? <Field.Error match className="ds-field-error"><CircleAlert size={16} aria-hidden="true" /><span>{error}</span></Field.Error> : <Field.Error className="ds-field-error" />}
    </Field.Root>
  )
}

/**
 * Several answers from a short list.
 * @use Up to about eight answers, any number of them.
 * @avoid A long list: use TagsField. One answer only: use RadioGroup.
 * @example
 * const [v, setV] = useState(['mail'])
 * <CheckboxGroup label="Tell me by" value={v} onChange={setV} options={[{ value: 'mail', label: 'Email' }, { value: 'push', label: 'Notification' }, { value: 'sms', label: 'Text message', hint: 'Only for security.' }]} />
 */
export function CheckboxGroup({ options, value, defaultValue, onChange, cols = 1, ...field }: FieldProps & {
  options: Choice[]
  value?: string[]
  defaultValue?: string[]
  onChange?: (value: string[]) => void
  /** Two columns for short labels. One on a phone. */
  cols?: 1 | 2
}) {
  return (
    <GroupShell {...field} group={<BaseCheckboxGroup value={value} defaultValue={defaultValue} onValueChange={(v) => onChange?.(v)} disabled={field.disabled} />} layout="ds-choices" cols={cols}>
      {options.map((o) => <Field.Item key={o.value} disabled={o.disabled}><Field.Label className="ds-choice"><Box value={o.value} disabled={o.disabled} /><Words label={o.label} hint={o.hint} /></Field.Label></Field.Item>)}
    </GroupShell>
  )
}

/**
 * One answer from a short list that stays visible.
 * @use Two to six answers people should compare before choosing.
 * @avoid A view that changes right away: use Segments. Answers that need a title, a text and an icon: use ChoiceCards.
 * @example
 * <RadioGroup label="Delivery" defaultValue="home" options={[{ value: 'home', label: 'At home', hint: 'Tomorrow before noon' }, { value: 'shop', label: 'In a shop', hint: 'From 2 pm' }]} />
 */
export function RadioGroup({ options, value, defaultValue, onChange, ...field }: FieldProps & {
  options: Choice[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
}) {
  return (
    <GroupShell {...field} group={<BaseRadioGroup value={value} defaultValue={defaultValue} onValueChange={(v) => onChange?.(v as string)} disabled={field.disabled} />} layout="ds-choices">
      {options.map((o) => <Field.Item key={o.value} disabled={o.disabled}><Field.Label className="ds-choice"><Radio.Root value={o.value} disabled={o.disabled} className="ds-radio"><Radio.Indicator className="ds-radio-dot" /></Radio.Root><Words label={o.label} hint={o.hint} /></Field.Label></Field.Item>)}
    </GroupShell>
  )
}

/**
 * Choices big enough to hold a title, a text and a price or an icon.
 * @use A plan, a level, a goal: a choice that shapes what comes next.
 * @avoid More than six choices, or answers of one or two words: use RadioGroup.
 * @example
 * <ChoiceCards label="Your goal" defaultValue="daily" options={[
 *   { value: 'daily', label: 'A little every day', hint: '15 minutes, seven days a week' },
 *   { value: 'deep', label: 'Long sessions', hint: 'Two hours, twice a week' },
 * ]} />
 */
export function ChoiceCards({ options, value, defaultValue, onChange, cols = 2, ...field }: FieldProps & {
  options: (Choice & { icon?: ReactNode; /** On the right: a price, a count. */ aside?: ReactNode })[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** One column on a phone. */
  cols?: 1 | 2 | 3
}) {
  return (
    <GroupShell {...field} group={<BaseRadioGroup value={value} defaultValue={defaultValue} onValueChange={(v) => onChange?.(v as string)} disabled={field.disabled} />} layout="ds-cards" cols={cols}>
      {options.map((o) => (
        <Field.Item key={o.value} disabled={o.disabled} className="ds-card-item">
          <Field.Label className="ds-choice-card">
            {o.icon && <span className="ds-choice-icon" aria-hidden="true">{o.icon}</span>}
            <Words label={o.label} hint={o.hint} />
            {o.aside && <span className="ds-choice-aside">{o.aside}</span>}
            <Radio.Root value={o.value} disabled={o.disabled} className="ds-radio"><Radio.Indicator className="ds-radio-dot" /></Radio.Root>
          </Field.Label>
        </Field.Item>
      ))}
    </GroupShell>
  )
}

/**
 * Turns something on or off, right away.
 * @use Settings that apply without a save button.
 * @avoid An option sent with a form: use Checkbox. Switching between two views: use Segments.
 * @example
 * <Switch label="Night mode" hint="From 9 pm to 7 am" defaultChecked />
 */
export function Switch({ label, hint, checked, defaultChecked, onChange, disabled, name, hideLabel, className }: {
  /** Names the thing, not the action: "Night mode", never "Turn on night mode". */
  label: ReactNode
  hint?: ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  name?: string
  hideLabel?: boolean
  className?: string
}) {
  return (
    <Field.Root className={className} disabled={disabled} name={name}>
      <Field.Label className="ds-choice ds-switch-row">
        {hideLabel ? <span className="ds-sr">{label}</span> : <Words label={label} hint={hint} />}
        <BaseSwitch.Root checked={checked} defaultChecked={defaultChecked} onCheckedChange={(v) => onChange?.(v)} className="ds-switch"><BaseSwitch.Thumb className="ds-switch-thumb" /></BaseSwitch.Root>
      </Field.Label>
    </Field.Root>
  )
}
