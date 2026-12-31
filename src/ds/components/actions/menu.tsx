'use client'
import { ContextMenu as Context } from '@base-ui/react/context-menu'
import { Menu as Base } from '@base-ui/react/menu'
import { Check, ChevronRight } from 'lucide-react'
import type { ReactElement, ReactNode } from 'react'
import { AppLink, usePortal } from '../../lib/text'

export type MenuItem = {
  label: string
  icon?: ReactNode
  onSelect?: () => void
  /** Makes it a real link. */
  href?: string
  /** Shown on the right, such as "Ctrl K". The app must listen to the keys itself. */
  shortcut?: string
  /** Deletes or cancels something. Put it last, after a separator. */
  danger?: boolean
  disabled?: boolean
  /** Turns the item into a choice that can be on or off. The menu stays open. */
  checked?: boolean
  /** Opens a second menu. One level only. */
  items?: MenuEntry[]
}
/** An item, a line, or the title of the items below it. */
export type MenuEntry = MenuItem | 'separator' | { heading: string }

function Entries({ items }: { items: MenuEntry[] }) {
  return items.map((it, i) => {
    if (it === 'separator') return <Base.Separator key={i} className="ds-menu-line" />
    if ('heading' in it) return <div key={i} className="ds-menu-heading">{it.heading}</div>
    const inside = <>
      {it.checked !== undefined ? <span className="ds-menu-icon">{it.checked && <Check />}</span> : it.icon && <span className="ds-menu-icon" aria-hidden="true">{it.icon}</span>}
      <span className="ds-menu-label">{it.label}</span>
      {it.shortcut && <kbd className="ds-menu-keys">{it.shortcut}</kbd>}
    </>
    const shared = { className: 'ds-menu-item', disabled: it.disabled, 'data-danger': it.danger || undefined, label: it.label }
    if (it.items) return (
      <Base.SubmenuRoot key={i}>
        <Base.SubmenuTrigger {...shared}>{inside}<ChevronRight className="ds-menu-more" size={16} aria-hidden="true" /></Base.SubmenuTrigger>
        <Popup side="inline-end" align="start" offset={2}><Entries items={it.items} /></Popup>
      </Base.SubmenuRoot>
    )
    if (it.checked !== undefined) return <Base.CheckboxItem key={i} {...shared} checked={it.checked} onCheckedChange={() => it.onSelect?.()}>{inside}</Base.CheckboxItem>
    if (it.href) return <Base.LinkItem key={i} render={<AppLink href={it.href} />} className="ds-menu-item" label={it.label}>{inside}</Base.LinkItem>
    return <Base.Item key={i} {...shared} onClick={() => it.onSelect?.()}>{inside}</Base.Item>
  })
}

function Popup({ side = 'bottom', align, offset = 6, children }: { side?: 'top' | 'bottom' | 'inline-end'; align?: 'start' | 'center' | 'end'; offset?: number; children: ReactNode }) {
  return (
    <Base.Portal container={usePortal()}>
      <Base.Positioner className="ds-layer" side={side} align={align} sideOffset={offset} collisionPadding={8}>
        <Base.Popup className="ds-pop ds-menu">{children}</Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  )
}

/**
 * A list of actions that opens from a button.
 * @use Actions that are used less often, or that would crowd a row: rename, move, delete.
 * @avoid Choosing a value in a form: use Select. Only one or two actions: show the buttons.
 * @example
 * <Menu trigger={<IconButton label="More" icon={<Ellipsis />} />} items={[
 *   { label: 'Rename', icon: <Pencil /> },
 *   'separator',
 *   { label: 'Delete', icon: <Trash2 />, danger: true },
 * ]} />
 */
export function Menu({ trigger, items, align = 'start', side = 'bottom', open, onOpenChange }: {
  /** One Button or IconButton. */
  trigger: ReactElement
  /** From the most used to the least used. */
  items: MenuEntry[]
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'bottom'
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  return (
    <Base.Root open={open} onOpenChange={onOpenChange && ((v) => onOpenChange(v))}>
      <Base.Trigger render={trigger} />
      <Popup side={side} align={align}><Entries items={items} /></Popup>
    </Base.Root>
  )
}

/**
 * The same menu, opened with a right click or a long press.
 * @use A shortcut for people who know it: files, messages, cards on a board.
 * @avoid The only way to reach an action. Every item must also exist somewhere visible.
 * @example
 * <ContextMenu items={[{ label: 'Open' }, { label: 'Copy the link' }]}><p>Right click this line</p></ContextMenu>
 */
export function ContextMenu({ items, children }: {
  items: MenuEntry[]
  /** The zone that reacts. */
  children: ReactNode
}) {
  return (
    <Context.Root>
      <Context.Trigger>{children}</Context.Trigger>
      <Popup offset={0}><Entries items={items} /></Popup>
    </Context.Root>
  )
}
