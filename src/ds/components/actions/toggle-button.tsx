'use client'
import { Toggle } from '@base-ui/react/toggle'
import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

/**
 * A button that stays pressed.
 * @use An option that changes the view right away: follow, pin, mute, show the grid.
 * @avoid A setting saved in a form: use Switch or Checkbox. One choice among several: use Segments.
 * @example
 * const [on, setOn] = useState(false)
 * <ToggleButton pressed={on} onChange={setOn} icon={<Star />}>Follow</ToggleButton>
 */
export function ToggleButton({ pressed, onChange, icon, size = 'md', disabled, children, className, 'aria-label': label }: {
  pressed: boolean
  onChange: (pressed: boolean) => void
  icon?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  /** Keep the same words in both states: "Follow", not "Following". The look says if it is on, and so does a screen reader. An icon that changes with it, a plus then a check, makes it clearer still. */
  children?: ReactNode
  className?: string
  /** Needed when there is only an icon. */
  'aria-label'?: string
}) {
  return (
    <Toggle pressed={pressed} onPressedChange={(v) => onChange(v)} disabled={disabled} aria-label={label} className={cx('ds-btn ds-toggle', className)} data-size={size} data-icon-only={(icon && !children) || undefined}>
      {icon && <span className="ds-btn-icon" aria-hidden="true">{icon}</span>}
      {children && <span className="ds-btn-label">{children}</span>}
    </Toggle>
  )
}
