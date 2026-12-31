import type { Parser } from '@lezer/common'
import { highlightCode, tagHighlighter, tags as t } from '@lezer/highlight'

const js = (options: object) => import('@codemirror/lang-javascript').then((m) => m.javascript(options))
/** Languages with colors. Each one is loaded the first time it is used. */
export const LANGUAGES = {
  js: () => js({ jsx: true }), jsx: () => js({ jsx: true }), ts: () => js({ typescript: true }), tsx: () => js({ jsx: true, typescript: true }),
  python: () => import('@codemirror/lang-python').then((m) => m.python()), sql: () => import('@codemirror/lang-sql').then((m) => m.sql()), json: () => import('@codemirror/lang-json').then((m) => m.json()),
  html: () => import('@codemirror/lang-html').then((m) => m.html()), css: () => import('@codemirror/lang-css').then((m) => m.css()), cpp: () => import('@codemirror/lang-cpp').then((m) => m.cpp()),
}
const ALIAS: Record<string, keyof typeof LANGUAGES> = { javascript: 'js', typescript: 'ts', py: 'python', c: 'cpp', 'c++': 'cpp', h: 'cpp', hpp: 'cpp', json5: 'json', xml: 'html', svg: 'html', mjs: 'js' }
export const languageOf = (name = '') => { const n = name.toLowerCase(); return n in LANGUAGES ? (n as keyof typeof LANGUAGES) : ALIAS[n] }

/** Three colors are enough: words of the language, values, comments. The rest stays plain. */
export const colors = tagHighlighter([
  { tag: [t.keyword, t.operatorKeyword, t.modifier, t.tagName, t.self, t.definitionKeyword, t.moduleKeyword, t.controlKeyword], class: 'ds-c-key' },
  { tag: [t.string, t.number, t.bool, t.null, t.regexp, t.atom, t.escape, t.color, t.unit, t.attributeValue], class: 'ds-c-value' },
  { tag: [t.comment, t.meta, t.docComment], class: 'ds-c-note' },
])

const ready = new Map<string, Promise<Parser>>()
export type Piece = [text: string, className: string]
// A shell has no language to download: its comments and its quoted texts are enough.
const SHELL = /^(shell|sh|bash|zsh|console)$/, SHELL_PARTS = /(^|\s)(#.*)$|("(?:[^"\\]|\\.)*"|'[^']*')/g
const shell = (code: string) => code.split('\n').map((line) => {
  const out: Piece[] = []; let at = 0
  for (const m of line.matchAll(SHELL_PARTS)) { const from = m.index + (m[2] ? m[1].length : 0), to = m.index + m[0].length; if (from > at) out.push([line.slice(at, from), '']); out.push([line.slice(from, to), m[2] ? 'ds-c-note' : 'ds-c-value']); at = to }
  out.push([line.slice(at), '']); return out
})
/** The code cut in lines, then in colored pieces. null when the language has no colors. */
export async function colorize(code: string, lang?: string): Promise<Piece[][] | null> {
  if (SHELL.test(lang?.toLowerCase() ?? '')) return shell(code)
  const key = languageOf(lang)
  if (!key) return null
  if (!ready.has(key)) ready.set(key, LANGUAGES[key]().then((l) => l.language.parser))
  const parser = await ready.get(key)!, lines: Piece[][] = [[]]
  highlightCode(code, parser.parse(code), colors, (text, cls) => { lines[lines.length - 1].push([text, cls]) }, () => { lines.push([]) })
  return lines
}
