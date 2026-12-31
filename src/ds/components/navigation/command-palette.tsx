'use client'
import { Dialog } from '@base-ui/react/dialog'
import { Search } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { usePortal, useText } from '../../lib/text'

export type Command = {
  id: string
  label: string
  /** Title above the commands of the same group. */
  group?: string
  icon?: ReactNode
  /** On the right: where it goes, or a shortcut. */
  hint?: string
  /** Other words people may type for it. */
  words?: string
  onSelect: () => void
}
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/**
 * Finds any page or action from the keyboard.
 * @use Once per app with more than ten pages or actions. It opens with Ctrl K, or Cmd K on a Mac.
 * @avoid The only way to reach something. Search inside one list: use SearchField.
 * @example
 * const [open, setOpen] = useState(false)
 * <Button onClick={() => setOpen(true)}>Search</Button>
 * <CommandPalette open={open} onOpenChange={setOpen} commands={[
 *   { id: 'today', label: 'Today', group: 'Pages', onSelect: () => {} },
 *   { id: 'new', label: 'New task', group: 'Actions', hint: 'N', onSelect: () => {} },
 * ]} />
 */
export function CommandPalette({ commands, open, onOpenChange, placeholder, shortcut = true }: {
  commands: Command[]
  open: boolean
  onOpenChange: (open: boolean) => void
  placeholder?: string
  /** Listens to Ctrl K and Cmd K. */
  shortcut?: boolean
}) {
  const text = useText(), container = usePortal(), id = useId(), list = useRef<HTMLDivElement>(null)
  const [q, setQ] = useState(''), [at, setAt] = useState(0)
  const found = useMemo(() => { const w = plain(q).split(/\s+/).filter(Boolean); return commands.filter((c) => { const t = plain(`${c.label} ${c.words ?? ''} ${c.group ?? ''}`); return w.every((x) => t.includes(x)) }).sort((a, b) => (a.group === b.group ? 0 : commands.findIndex((c) => c.group === a.group) - commands.findIndex((c) => c.group === b.group))) }, [commands, q])
  const set = useRef(onOpenChange); set.current = onOpenChange
  useEffect(() => {
    if (!shortcut) return
    const key = (e: globalThis.KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); set.current(true) } }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [shortcut])
  useEffect(() => { if (open) { setQ(''); setAt(0) } }, [open])
  useEffect(() => { list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }) }, [at])
  const run = (c?: Command) => { if (!c) return; onOpenChange(false); c.onSelect() }
  const key = (e: KeyboardEvent) => {
    const n = found.length, next = { ArrowDown: (at + 1) % n, ArrowUp: (at - 1 + n) % n, Home: 0, End: n - 1 }[e.key]
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); run(found[at]) }
    if (next !== undefined && n) { e.preventDefault(); setAt(next) }
  }
  return (
    <Dialog.Root open={open} onOpenChange={(v) => onOpenChange(v)}>
      <Dialog.Portal container={container}>
        <Dialog.Backdrop className="ds-scrim" />
        <Dialog.Popup className="ds-dialog ds-palette" aria-label={text.search}>
          <div className="ds-palette-top"><Search size={20} strokeWidth={1.75} aria-hidden="true" /><input value={q} onChange={(e) => { setQ(e.target.value); setAt(0) }} onKeyDown={key} placeholder={placeholder ?? text.search} aria-label={text.search} role="combobox" aria-expanded="true" aria-controls={id} aria-activedescendant={found[at] && `${id}-${found[at].id}`} autoComplete="off" spellCheck={false} /></div>
          <div ref={list} id={id} role="listbox" aria-label={text.results} className="ds-palette-list">
            {found.map((c, i) => (
              <div key={c.id} role="presentation">
                {c.group && c.group !== found[i - 1]?.group && <div className="ds-menu-heading" role="presentation">{c.group}</div>}
                <div id={`${id}-${c.id}`} role="option" aria-selected={i === at} className="ds-menu-item" data-highlighted={i === at || undefined} onPointerMove={() => setAt(i)} onClick={() => run(c)}>
                  {c.icon && <span className="ds-menu-icon" aria-hidden="true">{c.icon}</span>}<span className="ds-menu-label">{c.label}</span>{c.hint && <kbd className="ds-menu-keys">{c.hint}</kbd>}
                </div>
              </div>
            ))}
          </div>
          {!found.length && <p className="ds-palette-none" role="status">{text.noResult}</p>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
