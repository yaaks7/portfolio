'use client'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import { GroupShell, type FieldProps } from '../components/forms/field'
import { useText } from '../lib/text'
import { useValue } from '../lib/use-value'

/**
 * The size, the color, the model of a product. What is out of stock stays visible, crossed out.
 * @use The page of a product, two or three in a row.
 * @avoid A choice that needs an explanation: use ChoiceCards. More than twelve: use Select.
 * @example
 * <OptionPicker label="Size" name="size" defaultValue="m" options={[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }, { value: 'xl', label: 'XL', soldOut: true }]} />
 * <OptionPicker label="Color" name="color" defaultValue="ink" options={[{ value: 'ink', label: 'Ink', color: '#16181d' }, { value: 'sand', label: 'Sand', color: '#d9c9a8' }, { value: 'moss', label: 'Moss', color: '#5b6a4a' }, { value: 'brick', label: 'Brick', color: '#a8492f', soldOut: true }]} />
 * <OptionPicker label="Size" error="Choose a size first." options={[{ value: '40', label: '40' }, { value: '41', label: '41' }, { value: '42', label: '42' }]} />
 */
export function OptionPicker({ options, value, defaultValue, onChange, ...field }: FieldProps & {
  options: { value: string; label: string; /** The real color of the product. Shows a patch, and the name next to the title. */ color?: string; soldOut?: boolean }[]
  /** `null` until people choose. Without it, the picker keeps its own value. */
  value?: string | null
  defaultValue?: string
  onChange?: (value: string) => void
}) {
  const text = useText(), [now, set] = useValue<string | null>(value, defaultValue ?? null, onChange && ((v) => v !== null && onChange(v))), chosen = options.find((o) => o.value === now)
  return (
    <GroupShell {...field} aside={chosen?.color ? chosen.label : undefined} group={<RadioGroup value={now} onValueChange={(v) => set(v as string)} disabled={field.disabled} />} layout="ds-picks">
      {options.map((o) => <Radio.Root key={o.value} value={o.value} disabled={o.soldOut} className="ds-pick" data-color={o.color ? '' : undefined} data-sold={o.soldOut || undefined} aria-label={o.soldOut ? `${o.label}, ${text.soldOut}` : o.label}>{o.color ? <i style={{ background: o.color }} /> : <span>{o.label}</span>}</Radio.Root>)}
    </GroupShell>
  )
}
