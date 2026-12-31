'use client'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowDown, ArrowUp, CornerDownLeft, Search } from 'lucide-react'
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '../components/actions/button'
import { Kbd } from '../components/data/badge'
import { Skeleton } from '../components/feedback/progress'
import { AppLink, usePortal, useText } from '../lib/text'
import { toMain } from '../lib/to-main'
import { docsIndex, findDocs, type DocsIndex, type DocsText, type Marked } from './search'

// One index for each `load`, kept while the page lives: going from page to page does not read the texts again.
const made = new WeakMap<() => Promise<DocsText[]>, Promise<DocsIndex>>()
const Words = ({ of }: { of: Marked }) => of.map(([s, hit], i) => (hit ? <mark key={i}>{s}</mark> : s))

/**
 * Finds a word in all the pages of a documentation, and leads to the right title.
 * It reads the text, not only the titles, ignores accents and forgives one wrong letter. It needs no server: the pages are read when people open it.
 * @use Once, in the `search` of DocsShell. It brings its own button, and opens with Ctrl K, Cmd K or `/`.
 * @avoid Pages and actions of an app: use CommandPalette. A list on the screen: use SearchField.
 * @example
 * // Outside the component, so that the texts are read once. In a real site: `() => fetch('/docs.json').then((r) => r.json())`.
 * const load = async () => [{ href: '/docs/filter', title: 'Filter rows', text: '## By date\n\nWrite the day as `2026-09-14`.' }]
 * <DocsSearch load={load} />
 */
export function DocsSearch({ load }: {
  /** Gives every page: its address, its title, its Markdown. Declare it outside the component. It must fail when the texts do not come. */
  load: () => Promise<DocsText[]>
}) {
  const text = useText(), container = usePortal(), id = useId(), list = useRef<HTMLDivElement>(null), left = useRef(false), from = useRef<Element>(null), button = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), [at, setAt] = useState(0), [index, setIndex] = useState<DocsIndex | 'failed' | null>(null), [mac, setMac] = useState(false)
  const read = useCallback(() => {
    setIndex((i) => (i === 'failed' ? null : i))
    const work = made.get(load) ?? load().then(docsIndex)
    made.set(load, work)
    work.then(setIndex, () => { made.delete(load); setIndex('failed') })
  }, [load])
  const show = useCallback(() => { left.current = false; from.current = document.activeElement; setQ(''); setAt(0); setOpen(true); read() }, [read])
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    const key = (e: globalThis.KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))
      if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) { e.preventDefault(); show() }
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [show])
  const typed = q.trim(), found = useMemo(() => {
    if (!index || index === 'failed') return []
    if (!typed) return index.pages.map((p) => ({ href: p.href, page: '', title: [[p.title, false]] as Marked, text: [] as Marked }))
    return findDocs(index, typed)
  }, [index, typed])
  useEffect(() => { list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }) }, [at, found])
  const key = (e: KeyboardEvent) => {
    const n = found.length, next = { ArrowDown: (at + 1) % n, ArrowUp: (at - 1 + n) % n }[e.key]
    // The link itself is pressed, so the router of the app does its work.
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); list.current?.querySelector<HTMLElement>('[aria-selected=true]')?.click() }
    if (next !== undefined && n) { e.preventDefault(); setAt(next) }
  }
  return (
    <>
      <button ref={button} type="button" className="ds-docs-find" onClick={show} aria-label={text.searchDocs} aria-keyshortcuts="Control+K Meta+K /"><Search aria-hidden="true" /><span>{text.search}</span><Kbd keys={mac ? ['⌘', 'K'] : ['Ctrl', 'K']} /></button>
      <Dialog.Root open={open} onOpenChange={(v) => setOpen(v)}>
        <Dialog.Portal container={container}>
          <Dialog.Backdrop className="ds-scrim" />
          <Dialog.Popup className="ds-dialog ds-palette ds-docs-search" aria-label={text.searchDocs} finalFocus={() => { if (left.current) toMain(); else (from.current?.isConnected && from.current !== document.body ? (from.current as HTMLElement) : button.current)?.focus({ preventScroll: true }); return false }}>
            <div className="ds-palette-top"><Search size={20} strokeWidth={1.75} aria-hidden="true" /><input value={q} onChange={(e) => { setQ(e.target.value); setAt(0) }} onKeyDown={key} placeholder={text.searchDocs} aria-label={text.searchDocs} role="combobox" aria-expanded={found.length > 0} aria-controls={id} aria-activedescendant={found[at] && `${id}-${at}`} autoComplete="off" autoCapitalize="off" spellCheck={false} enterKeyHint="go" /></div>
            <div ref={list} id={id} role="listbox" aria-label={typed ? text.results : text.pages_} className="ds-palette-list">
              {found.map((f, i) => (
                <AppLink key={`${f.href} ${i}`} href={f.href} id={`${id}-${i}`} role="option" tabIndex={-1} aria-selected={i === at} className="ds-menu-item ds-docs-hit" data-highlighted={i === at || undefined} onPointerMove={() => setAt(i)} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; left.current = true; setOpen(false) }}>
                  <span className="ds-docs-hit-title"><span><Words of={f.title} /></span>{f.page && <small>{f.page}</small>}</span>{f.text.length > 0 && <span className="ds-docs-hit-text"><Words of={f.text} /></span>}
                </AppLink>
              ))}
            </div>
            {index === null && <div className="ds-docs-wait"><Skeleton lines={4} /></div>}
            {index === 'failed' && <div className="ds-palette-none" role="alert"><p>{text.failed}</p><Button size="sm" onClick={read}>{text.retry}</Button></div>}
            {index && index !== 'failed' && typed && !found.length && <div className="ds-palette-none" role="status"><p>{text.noResultFor(typed)}</p><p className="ds-small">{text.otherWords}</p></div>}
            {found.length > 0 && <p className="ds-docs-keys" aria-hidden="true"><span><kbd><ArrowUp /></kbd><kbd><ArrowDown /></kbd>{text.keysMove}</span><span><kbd><CornerDownLeft /></kbd>{text.keysOpen}</span></p>}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
