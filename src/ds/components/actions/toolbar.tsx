'use client'
import { Toolbar as Base } from '@base-ui/react/toolbar'
import type { ReactElement, ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { Tooltip } from '../overlays/tooltip'

/**
 * A row of tools that acts on what is next to it. One Tab stop, then the arrow keys.
 * @use Editors, image tools, a table with actions on the selection.
 * @avoid Moving between pages: use Tabs or TopBar.
 * @example
 * <Toolbar label="Text">
 *   <ToolbarGroup><ToolbarButton label="Bold" icon={<Bold />} pressed /><ToolbarButton label="Italic" icon={<Italic />} /></ToolbarGroup>
 *   <ToolbarGroup><ToolbarButton label="Link" icon={<Link2 />} /></ToolbarGroup>
 * </Toolbar>
 */
export function Toolbar({ label, children, className }: { /** Read by screen readers. */ label: string; /** ToolbarGroup elements. A line separates them. */ children: ReactNode; className?: string }) {
  return <Base.Root aria-label={label} className={cx('ds-toolbar', className)}>{children}</Base.Root>
}

/**
 * Tools that belong together.
 * @use Directly inside Toolbar.
 */
export function ToolbarGroup({ children }: { children: ReactNode }) {
  return <Base.Group className="ds-toolbar-group">{children}</Base.Group>
}

/**
 * One tool.
 * @use Inside ToolbarGroup, instead of Button or IconButton.
 */
export function ToolbarButton({ label, icon, pressed, onClick, disabled, children }: {
  label: string
  icon?: ReactElement
  /** Set it for a tool that is on or off. */
  pressed?: boolean
  onClick?: () => void
  disabled?: boolean
  /** A word next to the icon, or instead of it. */
  children?: ReactNode
}) {
  return (
    <Tooltip text={label} disabled={!!children}>
      <Base.Button className="ds-btn ds-toggle" data-variant="quiet" data-size="sm" data-icon-only={!children || undefined} aria-label={children ? undefined : label} aria-pressed={pressed} data-pressed={pressed || undefined} disabled={disabled} onClick={onClick}>
        {icon && <span className="ds-btn-icon" aria-hidden="true">{icon}</span>}
        {children && <span className="ds-btn-label">{children}</span>}
      </Base.Button>
    </Tooltip>
  )
}
