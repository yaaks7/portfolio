'use client'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { useText } from '../../lib/text'
import { Button, type ButtonProps } from './button'
import { Menu, type MenuEntry } from './menu'

/**
 * A button with its less common versions behind an arrow.
 * @use One action is right most of the time and the others are close to it: publish, or publish later.
 * @avoid Actions that have nothing in common: use a Button and a Menu.
 * @example
 * <SplitButton variant="primary" items={[{ label: 'Schedule' }, { label: 'Save as a draft' }]}>Publish</SplitButton>
 */
export function SplitButton({ items, children, variant = 'secondary', size, disabled, ...rest }: Omit<ButtonProps, 'full'> & {
  /** The other versions of the action. */
  items: MenuEntry[]
  children: ReactNode
}) {
  const text = useText()
  return (
    <div className="ds-btn-group" data-variant={variant}>
      <Button {...rest} variant={variant} size={size} disabled={disabled}>{children}</Button>
      <Menu align="end" items={items} trigger={<Button variant={variant} size={size} disabled={disabled} icon={<ChevronDown />} aria-label={text.more} />} />
    </div>
  )
}
