'use client'
import { Combobox as Combo } from '@base-ui/react/combobox'
import { Select as Base } from '@base-ui/react/select'
import { Check, ChevronDown, X } from 'lucide-react'
import { useMemo, useRef, useState, type ReactNode } from 'react'
import { usePortal, useText } from '../../lib/text'
import { Loader } from '../feedback/loader'
import { useValue } from '../../lib/use-value'
import { FieldShell, type FieldProps } from './field'

export type Option = {
  value: string
  label: string
  /** Smaller line under the label. */
  hint?: string
  icon?: ReactNode
  disabled?: boolean
}
export type OptionGroup = { group: string; options: Option[] }

const flat = (list: (Option | OptionGroup)[]) => list.flatMap((o) => ('group' in o ? o.options : [o]))
const Inside = ({ o }: { o: Option }) => <>{o.icon && <span className="ds-menu-icon" aria-hidden="true">{o.icon}</span>}<span className="ds-menu-label"><span>{o.label}</span>{o.hint && <small>{o.hint}</small>}</span></>

/**
 * One choice from a list that opens.
 * @use Five to about fifteen known answers.
 * @avoid Two to four short answers: use Segments or RadioGroup, everything stays visible. A long list: use Combobox. Actions: use Menu.
 * @example
 * const [v, setV] = useState<string | null>('fr')
 * <Select label="Language" value={v} onChange={setV} options={[{ value: 'en', label: 'English' }, { value: 'fr', label: 'French' }, { value: 'es', label: 'Spanish' }]} />
 */
export function Select({ options, value, defaultValue, onChange, placeholder, size, ...field }: FieldProps & {
  /** Options, or groups of options. */
  options: (Option | OptionGroup)[]
  value?: string | null
  defaultValue?: string
  onChange?: (value: string | null) => void
  /** Shown before a choice. */
  placeholder?: string
  size?: 'md' | 'lg'
}) {
  const text = useText(), container = usePortal(), all = useMemo(() => flat(options), [options])
  const item = (o: Option) => <Base.Item key={o.value} value={o.value} label={o.label} disabled={o.disabled} className="ds-menu-item"><Base.ItemText className="ds-option"><Inside o={o} /></Base.ItemText><Base.ItemIndicator className="ds-menu-check"><Check /></Base.ItemIndicator></Base.Item>
  return (
    <FieldShell {...field} size={size} renderLabel={<Base.Label />} wrap={(inside) => (
      <Base.Root items={all} value={value} defaultValue={defaultValue} onValueChange={(v) => onChange?.(v as string | null)} disabled={field.disabled} name={field.name}>
        {inside}
        <Base.Portal container={container}>
          <Base.Positioner className="ds-layer" sideOffset={4} alignItemWithTrigger={false} collisionPadding={8}>
            <Base.Popup className="ds-pop ds-menu">
              <Base.List>
                {options.map((o) => ('group' in o ? <Base.Group key={o.group}><Base.GroupLabel className="ds-menu-heading">{o.group}</Base.GroupLabel>{o.options.map(item)}</Base.Group> : item(o)))}
              </Base.List>
            </Base.Popup>
          </Base.Positioner>
        </Base.Portal>
      </Base.Root>
    )}>
      <Base.Trigger className="ds-field-box ds-select">
        <Base.Value className="ds-select-value" placeholder={placeholder ?? text.choose}>{(v: string | null) => { const o = all.find((x) => x.value === v); return o ? <>{o.icon && <span className="ds-menu-icon" aria-hidden="true">{o.icon}</span>}<span className="ds-truncate">{o.label}</span></> : (placeholder ?? text.choose) }}</Base.Value>
        <Base.Icon className="ds-select-arrow"><ChevronDown /></Base.Icon>
      </Base.Trigger>
    </FieldShell>
  )
}

/** Keeps every option already seen, so a chosen one keeps its name when a new search replaces the list. */
function useKnown(options: Option[]) {
  const known = useRef(new Map<string, Option>())
  options.forEach((o) => known.current.set(o.value, o))
  return (v: string) => known.current.get(v) ?? { value: v, label: v }
}
type Searchable = {
  /** Called while typing. Fetch the options and pass them back in `options`. Without it, the list filters itself. */
  onSearch?: (query: string) => void
  /** The options are on their way. */
  loading?: boolean
  /** Shown when nothing matches. */
  empty?: string
  placeholder?: string
}
const same = (a: Option, b: Option) => a?.value === b?.value

function List({ loading, empty }: Pick<Searchable, 'loading' | 'empty'>) {
  const text = useText(), container = usePortal()
  return (
    <Combo.Portal container={container}>
      <Combo.Positioner className="ds-layer" sideOffset={4} collisionPadding={8}>
        <Combo.Popup className="ds-pop ds-menu">
          <Combo.Status className="ds-menu-status">{loading ? <><Loader /> {text.loading}</> : null}</Combo.Status>
          <Combo.Empty className="ds-menu-status">{loading ? null : (empty ?? text.noResult)}</Combo.Empty>
          <Combo.List>{(o: Option) => <Combo.Item key={o.value} value={o} disabled={o.disabled} className="ds-menu-item"><span className="ds-option"><Inside o={o} /></span><Combo.ItemIndicator className="ds-menu-check"><Check /></Combo.ItemIndicator></Combo.Item>}</Combo.List>
        </Combo.Popup>
      </Combo.Positioner>
    </Combo.Portal>
  )
}

/**
 * One choice from a long list, found by typing.
 * @use More than fifteen answers, or answers that come from a server: countries, people, places.
 * @avoid Free text where any answer is fine: use TextField. Several choices: use TagsField.
 * @example
 * const [v, setV] = useState<string | null>(null)
 * <Combobox label="City" value={v} onChange={setV} options={[{ value: 'lyo', label: 'Lyon', hint: 'France' }, { value: 'lis', label: 'Lisbon', hint: 'Portugal' }]} />
 */
export function Combobox({ options, value: given, defaultValue = null, onChange, onSearch, loading, empty, placeholder, ...field }: FieldProps & Searchable & {
  options: Option[]
  value?: string | null
  /** The first value, when the form holds it. */
  defaultValue?: string | null
  onChange?: (value: string | null) => void
}) {
  const text = useText(), find = useKnown(options), [value, change] = useValue(given, defaultValue, onChange)
  return (
    <FieldShell {...field} wrap={(inside) => (
      <Combo.Root items={options} value={value === null ? null : find(value)} onValueChange={(o) => change((o as Option | null)?.value ?? null)} onInputValueChange={(q, d) => { if (d.reason === 'input-change') onSearch?.(q) }} filter={onSearch ? null : undefined} isItemEqualToValue={same} disabled={field.disabled} name={field.name}>
        {inside}
        <List loading={loading} empty={empty} />
      </Combo.Root>
    )}>
      <Combo.InputGroup className="ds-field-box">
        <Combo.Input className="ds-field-input" placeholder={placeholder} />
        {value !== null && !field.disabled && <Combo.Clear className="ds-field-btn" aria-label={text.clear}><X /></Combo.Clear>}
        <Combo.Trigger className="ds-field-btn ds-select-arrow" aria-label={text.open}><ChevronDown /></Combo.Trigger>
      </Combo.InputGroup>
    </FieldShell>
  )
}

/**
 * Several choices, shown as tags inside the field.
 * @use Topics, people to invite, labels. With `allowNew`, people can write their own.
 * @avoid Fewer than eight known answers: use CheckboxGroup, everything stays visible.
 * @example
 * const [v, setV] = useState<string[]>(['maths'])
 * <TagsField label="Topics" value={v} onChange={setV} allowNew options={[{ value: 'maths', label: 'Maths' }, { value: 'music', label: 'Music' }, { value: 'cooking', label: 'Cooking' }]} />
 */
export function TagsField({ options = [], value: given, defaultValue = [], onChange, onSearch, loading, empty, placeholder, allowNew, ...field }: FieldProps & Searchable & {
  options?: Option[]
  value?: string[]
  /** The first values, when the form holds them. */
  defaultValue?: string[]
  onChange?: (value: string[]) => void
  /** Enter adds what was typed, even if it is not in the list. */
  allowNew?: boolean
}) {
  const text = useText(), find = useKnown(options), [q, setQ] = useState(''), [value, change] = useValue(given, defaultValue, onChange)
  const word = q.trim(), fresh = allowNew && word && !options.some((o) => o.label.toLowerCase() === word.toLowerCase()) && !value.includes(word)
  const items = fresh ? [...options, { value: word, label: word }] : options
  return (
    <FieldShell {...field} wrap={(inside) => (
      <Combo.Root multiple items={items} value={value.map(find)} inputValue={q} onInputValueChange={(v, d) => { setQ(v); if (d.reason === 'input-change') onSearch?.(v) }} onValueChange={(list) => { change((list as Option[]).map((o) => o.value)); setQ('') }} filter={onSearch ? null : undefined} isItemEqualToValue={same} disabled={field.disabled} name={field.name} autoHighlight={!!allowNew}>
        {inside}
        <List loading={loading} empty={empty} />
      </Combo.Root>
    )}>
      <Combo.InputGroup className="ds-field-box" data-tags>
        <Combo.Chips className="ds-chips">
          {value.map((v) => <Combo.Chip key={v} className="ds-chip" aria-label={find(v).label}>{find(v).label}<Combo.ChipRemove className="ds-chip-x" aria-label={`${text.remove} ${find(v).label}`}><X /></Combo.ChipRemove></Combo.Chip>)}
          <Combo.Input className="ds-field-input" placeholder={value.length ? undefined : placeholder} />
        </Combo.Chips>
      </Combo.InputGroup>
    </FieldShell>
  )
}
