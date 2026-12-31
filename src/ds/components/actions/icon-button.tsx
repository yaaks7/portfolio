'use client'
import type { ReactElement } from 'react'
import { Tooltip } from '../overlays/tooltip'
import { Button, type ButtonProps } from './button'

/**
 * A button with an icon alone. Its name shows when the pointer rests on it.
 * @use Repeated or well known actions where a word would crowd the screen: close, edit in a row, tools.
 * @avoid The main action of a screen, or an icon people may not know: use Button with a word.
 * @example
 * <IconButton label="Archive" icon={<Archive />} />
 */
export function IconButton({ label, icon, variant = 'quiet', side, ...rest }: Omit<ButtonProps, 'children' | 'aria-label' | 'full' | 'icon'> & {
  /** Says what it does. Read aloud, and shown on hover. */
  label: string
  /** A lucide icon element. */
  icon: ReactElement
  /** Where the name appears. */
  side?: 'top' | 'bottom' | 'left' | 'right'
}) {
  return <Tooltip text={label} side={side}><Button {...rest} variant={variant} icon={icon} aria-label={label} /></Tooltip>
}
