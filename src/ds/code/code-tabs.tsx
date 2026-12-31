'use client'
import { useId, useRef, useSyncExternalStore, type KeyboardEvent } from 'react'
import { cx } from '../lib/cx'
import { CodeBlock } from './code-block'

// What people chose, the last one first: "pnpm", "Python". One choice for the whole site, kept for the next visit.
const KEY = 'ds-code-tabs'
let chosen: string[] | null = null
const NONE: string[] = [], hear = new Set<() => void>()
const listen = (f: () => void) => {
  const other = (e: StorageEvent) => { if (e.key === KEY) { chosen = null; f() } }
  hear.add(f); addEventListener('storage', other)
  return () => { hear.delete(f); removeEventListener('storage', other) }
}
const read = () => { if (!chosen) { try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); chosen = Array.isArray(v) ? v : [] } catch { chosen = [] } } return chosen! }
const choose = (label: string) => { chosen = [label, ...read().filter((l) => l !== label)].slice(0, 12); try { localStorage.setItem(KEY, JSON.stringify(chosen)) } catch { /* A private window keeps it for the page. */ } hear.forEach((f) => f()) }

/**
 * The same code for several tools or several languages, one shown at a time.
 * A choice holds for all the CodeTabs of the site that have the same label, and it is kept for the next visit.
 * @use npm or pnpm, JavaScript or Python: two to five ways to write one thing. In Markdown, RichText makes one from code blocks that follow each other with ```` ```shell tab="npm" ````.
 * @avoid Several files of one example: use one CodeBlock with `title` for each. Parts of a page: use Tabs.
 * @example
 * <CodeTabs label="Install" tabs={[
 *   { label: 'npm', lang: 'shell', code: 'npm install tamis' },
 *   { label: 'pnpm', lang: 'shell', code: 'pnpm add tamis' },
 * ]} />
 */
export function CodeTabs({ tabs, label, className }: {
  /** The first one shows until people choose. The same label everywhere: "npm", never "NPM" on another page. */
  tabs: { label: string; code: string; /** As in CodeBlock. */ lang?: string }[]
  /** What the code does. Read by screen readers. */
  label?: string
  className?: string
}) {
  const id = useId(), list = useRef<HTMLDivElement>(null), wanted = useSyncExternalStore(listen, read, () => NONE)
  const now = wanted.map((l) => tabs.findIndex((t) => t.label === l)).find((i) => i >= 0) ?? 0, tab = tabs[now]
  const pick = (i: number) => {
    // The blocks above can change their height: what people pressed stays under the finger.
    const before = list.current!.getBoundingClientRect().top
    choose(tabs[i].label)
    requestAnimationFrame(() => { const by = (list.current?.getBoundingClientRect().top ?? before) - before; if (by) scrollBy(0, by) })
  }
  const key = (e: KeyboardEvent) => {
    const n = tabs.length, next = { ArrowRight: (now + 1) % n, ArrowLeft: (now - 1 + n) % n, Home: 0, End: n - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault(); pick(next); (list.current?.children[next] as HTMLElement | undefined)?.focus()
  }
  if (!tab) return null
  return (
    <div className={cx('ds-codetabs', className)}>
      <div ref={list} role="tablist" aria-label={label ?? tabs.map((t) => t.label).join(', ')} className="ds-codetabs-list" onKeyDown={key}>
        {tabs.map((t, i) => <button key={t.label} type="button" role="tab" id={`${id}-${i}`} aria-controls={`${id}-code`} aria-selected={i === now} tabIndex={i === now ? 0 : -1} className="ds-codetab" onClick={() => pick(i)}>{t.label}</button>)}
      </div>
      <div id={`${id}-code`} role="tabpanel" aria-labelledby={`${id}-${now}`}><CodeBlock code={tab.code} lang={tab.lang} /></div>
    </div>
  )
}
