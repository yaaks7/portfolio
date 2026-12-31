'use client'
import { ChevronRight } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export type TreeItem = { id: string; label: string; icon?: ReactNode; /** On the right: a count, a state. */ aside?: ReactNode; children?: TreeItem[] }

/**
 * Things inside other things.
 * @use Files and folders, chapters and lessons, nested notes.
 * @avoid One level: use List. More than about 500 lines: load the children when they open.
 * @example
 * const [at, setAt] = useState('kelly')
 * <Tree label="Course" selected={at} onSelect={setAt} open={['stakes']} items={[
 *   { id: 'stakes', label: 'Stakes', children: [{ id: 'edge', label: 'The edge' }, { id: 'kelly', label: 'The Kelly stake' }] },
 *   { id: 'risk', label: 'Risk', children: [{ id: 'ruin', label: 'Ruin' }] },
 * ]} />
 */
export function Tree({ label, items, selected, onSelect, open = [] }: {
  /** Read by screen readers. */
  label: string
  items: TreeItem[]
  selected?: string
  onSelect?: (id: string) => void
  /** Ids open at first. */
  open?: string[]
}) {
  const box = useRef<HTMLUListElement>(null), [opened, setOpened] = useState(() => new Set(open)), [focus, setFocus] = useState(selected ?? items[0]?.id)
  const toggle = (id: string, on = !opened.has(id)) => setOpened((s) => { const n = new Set(s); if (on) n.add(id); else n.delete(id); return n })
  const lines: { item: TreeItem; level: number; parent?: string }[] = []
  const walk = (list: TreeItem[], level: number, parent?: string) => list.forEach((item) => { lines.push({ item, level, parent }); if (item.children && opened.has(item.id)) walk(item.children, level + 1, item.id) })
  walk(items, 1)
  const stop = lines.some((l) => l.item.id === focus) ? focus : items[0]?.id
  const go = (id?: string) => { if (!id) return; setFocus(id); box.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus() }
  const key = (e: KeyboardEvent, i: number) => {
    const { item, parent } = lines[i], is = !!item.children && opened.has(item.id)
    const act: Record<string, () => void> = {
      ArrowDown: () => go(lines[i + 1]?.item.id), ArrowUp: () => go(lines[i - 1]?.item.id), Home: () => go(lines[0].item.id), End: () => go(lines.at(-1)!.item.id),
      ArrowRight: () => { if (item.children) { if (is) go(item.children[0]?.id); else toggle(item.id, true) } }, ArrowLeft: () => { if (is) toggle(item.id, false); else go(parent) },
      Enter: () => { onSelect?.(item.id); if (item.children) toggle(item.id) }, ' ': () => { onSelect?.(item.id); if (item.children) toggle(item.id) },
    }
    if (act[e.key]) { e.preventDefault(); act[e.key]() }
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) go([...lines.slice(i + 1), ...lines.slice(0, i)].find((l) => l.item.label.toLowerCase().startsWith(e.key.toLowerCase()))?.item.id)
  }
  return (
    <ul ref={box} role="tree" aria-label={label} className="ds-tree ds-list-reset">
      {lines.map(({ item, level }, i) => (
        <li key={item.id} role="treeitem" data-id={item.id} aria-level={level} aria-expanded={item.children ? opened.has(item.id) : undefined} aria-selected={item.id === selected} tabIndex={item.id === stop ? 0 : -1} className="ds-tree-item" style={{ '--level': level - 1 } as never}
          onKeyDown={(e) => key(e, i)} onFocus={() => setFocus(item.id)} onClick={() => { onSelect?.(item.id); if (item.children) toggle(item.id) }}>
          <ChevronRight className="ds-tree-arrow" data-none={!item.children || undefined} aria-hidden="true" />
          {item.icon && <span className="ds-menu-icon" aria-hidden="true">{item.icon}</span>}<span className="ds-truncate">{item.label}</span>{item.aside && <span className="ds-tree-aside">{item.aside}</span>}
        </li>
      ))}
    </ul>
  )
}
