'use client'
import { OTPField } from '@base-ui/react/otp-field'
import { FieldShell, type FieldProps } from './field'

/**
 * A short code, one box per character. Pasting fills all the boxes.
 * @use The code received by message or shown by an authenticator app.
 * @avoid Passwords and anything longer than eight characters.
 * @example
 * <CodeField label="Code sent to your phone" hint="It works for 10 minutes." onComplete={(code) => console.log(code)} />
 */
export function CodeField({ length = 6, value, onChange, onComplete, letters, ...field }: FieldProps & {
  length?: number
  value?: string
  onChange?: (code: string) => void
  /** Called once when the last box is filled. Check the code here, without a button. */
  onComplete?: (code: string) => void
  /** Also accepts letters. */
  letters?: boolean
}) {
  return (
    <FieldShell {...field}>
      <OTPField.Root className="ds-code-field" length={length} value={value} onValueChange={(v) => onChange?.(v)} onValueComplete={(v) => onComplete?.(v)} validationType={letters ? 'alphanumeric' : 'numeric'} disabled={field.disabled}>
        {Array.from({ length }, (_, i) => <OTPField.Input key={i} className="ds-code-box" aria-label={`${field.label}, ${i + 1} / ${length}`} />)}
      </OTPField.Root>
    </FieldShell>
  )
}
