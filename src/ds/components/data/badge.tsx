import type { ReactNode } from 'react'

/**
 * One or two words that give a state or a kind.
 * @use Draft, New, Late, a category.
 * @avoid Something to press: use Button or ToggleButton. A sentence: use Alert.
 * @example
 * <Badge>Draft</Badge>
 * <Badge tone="accent" dot>Live</Badge>
 * <Badge tone="alert" icon={<Clock />}>Late</Badge>
 * <Badge tone="strong">New</Badge>
 */
export function Badge({ tone = 'neutral', dot, icon, children }: {
  /** neutral: a kind. accent: going well, or active. alert: needs the user. strong: to be seen first, one per screen. On a picture, `badge` of ProductCard does it, and can repeat. */
  tone?: 'neutral' | 'accent' | 'alert' | 'strong'
  /** A small mark before the word, for a state that lives. */
  dot?: boolean
  /** A lucide icon element. */
  icon?: ReactNode
  children: ReactNode
}) {
  return <span className="ds-badge" data-tone={tone}>{dot && <i aria-hidden="true" />}{icon && <span aria-hidden="true">{icon}</span>}{children}</span>
}

/**
 * Keys to press.
 * @use Shortcuts in help, menus and hints.
 * @avoid Code: use Code.
 * @example
 * <p>Press <Kbd keys={['Ctrl', 'K']} /> to search.</p>
 */
export function Kbd({ keys }: { keys: string[] }) {
  return <span className="ds-keys">{keys.map((k) => <kbd key={k}>{k}</kbd>)}</span>
}
