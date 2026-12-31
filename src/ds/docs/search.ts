import { partsOf } from '../lib/titles'

export type DocsText = {
  href: string
  title: string
  /** The page, in Markdown. */
  text: string
}
type Part = { href: string; page: number; title: string; text: string; foldedTitle: string; folded: string }
export type DocsIndex = { pages: { href: string; title: string; folded: string }[]; parts: Part[]; words: string[] }
/** A text cut in pieces: the ones with `true` are what people typed. */
export type Marked = [text: string, hit: boolean][]
export type DocsFound = { href: string; /** Empty when it is the top of the page. */ page: string; title: Marked; text: Marked }

/** Without accents or capitals, and with the same length, so that a place found here is the same place in the text. */
const fold = (s: string) => {
  const low = s.toLowerCase(), same = low.length === s.length ? low : [...s].map((c) => (c.toLowerCase().length === c.length ? c.toLowerCase() : c)).join('')
  return same.replace(/[^\u0000-\u007f]/g, (c) => { const n = c.normalize('NFD').replace(/\p{M}/gu, ''); return n.length === c.length ? n : c }).replace(/[’‘]/g, "'")
}
const WORD = /[\p{L}\p{N}]+/gu

/** Reads all the pages once: about a third of a second for two hundred long pages, four megabytes of text. */
export function docsIndex(pages: DocsText[]): DocsIndex {
  const words = new Set<string>(), parts: Part[] = []
  pages.forEach((p, page) => {
    for (const s of partsOf(p.text.normalize('NFC'))) {
      // The title of the page is often written in the text too: it is not a part of its own.
      const own = s.title && s.title !== p.title, folded = fold(s.text)
      parts.push({ href: own ? `${p.href}#${s.id}` : p.href, page, title: own ? s.title : '', text: s.text, foldedTitle: own ? fold(s.title) : '', folded })
      for (const [w] of folded.matchAll(WORD)) words.add(w)
      for (const [w] of fold(s.title).matchAll(WORD)) words.add(w)
    }
    for (const [w] of fold(p.title).matchAll(WORD)) words.add(w)
  })
  return { pages: pages.map((p) => ({ href: p.href, title: p.title, folded: fold(p.title) })), parts, words: [...words] }
}

/** One letter too many, missing, wrong, or two letters in the wrong order. 2: it is the whole word. 1: the word goes on, people have not finished typing. */
function near(a: string, b: string) {
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (i === a.length) return 1
  const rest = (x: number, y: number) => (b.slice(y) === a.slice(x) ? 2 : b.startsWith(a.slice(x), y) ? 1 : 0)
  return Math.max(rest(i + 1, i + 1), rest(i + 1, i), rest(i, i + 1), a[i] === b[i + 1] && a[i + 1] === b[i] ? rest(i + 2, i + 2) : 0)
}

const start = (s: string, i: number) => i === 0 || !/[\p{L}\p{N}]/u.test(s[i - 1])
/** How well a word is in a text: 3 the word itself, 2 the start of a word, 1 inside a word, 0 not there. */
function weight(text: string, word: string) {
  let best = 0
  for (let i = text.indexOf(word), n = 0; i >= 0 && best < 3 && n < 50; i = text.indexOf(word, i + 1), n++) best = Math.max(best, start(text, i) ? (/[\p{L}\p{N}]/u.test(text[i + word.length] ?? ' ') ? 2 : 3) : 1)
  return best
}

const mark = (text: string, folded: string, forms: string[][]): Marked => {
  const spots: [number, number][] = []
  for (const list of forms) {
    // The start of a word first: "in" does not light up inside "find" when the text also has "in".
    const seek = (inside: boolean) => list.flatMap((w) => { const at: [number, number][] = []; for (let i = folded.indexOf(w); i >= 0; i = folded.indexOf(w, i + w.length)) if (inside || start(folded, i)) at.push([i, i + w.length]); return at })
    const whole = seek(false); spots.push(...(whole.length ? whole : seek(true)))
  }
  spots.sort((a, b) => a[0] - b[0])
  const out: Marked = []; let at = 0
  for (const [a, b] of spots) { if (b <= at) continue; if (a > at) out.push([text.slice(at, a), false]); out.push([text.slice(Math.max(a, at), b), true]); at = b }
  if (at < text.length) out.push([text.slice(at), false])
  return out
}

const LONG = 150
/** The sentence around what was found, cut between two words. */
function excerpt(p: Part, forms: string[][]): Marked {
  const at = forms.flat().map((w) => { for (let i = p.folded.indexOf(w); i >= 0; i = p.folded.indexOf(w, i + 1)) if (start(p.folded, i)) return i; return p.folded.indexOf(w) }).filter((i) => i >= 0)
  const hit = at.length ? Math.min(...at) : 0
  let from = Math.max(p.text.lastIndexOf('. ', hit), p.text.lastIndexOf('? ', hit)) + 1
  if (hit - from > 70) from = p.text.indexOf(' ', hit - 60)
  if (p.text[from] === ' ') from++
  let to = p.text.length
  if (to - from > LONG) to = Math.max(p.text.lastIndexOf(' ', from + LONG), hit + 20)
  const cut = mark(p.text.slice(from, to), p.folded.slice(from, to), forms)
  if (from > 0 && !/[.?] $/.test(p.text.slice(from - 2, from))) cut.unshift(['…', false])
  if (to < p.text.length) cut.push(['…', false])
  return cut
}

/** All the words people typed have to be on the page. A word that is nowhere is taken for a typo, from four letters. */
export function findDocs({ pages, parts, words }: DocsIndex, query: string, max = 24): DocsFound[] {
  const typed = [...new Set(fold(query.normalize('NFC').trim()).split(/\s+/).filter(Boolean))]
  if (!typed.length) return []
  const forms = typed.map((q) => {
    if (words.some((w) => w.includes(q)) || parts.some((p) => p.folded.includes(q)) || q.length < 4 || !/^[\p{L}\p{N}]+$/u.test(q)) return [q]
    const close = words.map((w) => [w, near(q, w)] as const).filter(([, n]) => n), top = Math.max(0, ...close.map(([, n]) => n))
    return close.filter(([, n]) => n === top).map(([w]) => w).sort((a, b) => a.length - b.length).slice(0, 6)
  })
  if (forms.some((f) => !f.length)) return []
  const best = (text: string, f: string[]) => Math.max(...f.map((w) => weight(text, w)))
  const found: { page: number; all: boolean; score: number; part: Part }[] = [], seen = new Map<number, Set<number>>()
  for (const p of parts) {
    let score = 0, all = true, any = false
    forms.forEach((f, i) => {
      const inPage = best(pages[p.page].folded, f), inTitle = p.title ? best(p.foldedTitle, f) : inPage, inText = best(p.folded, f)
      if (inTitle || inText || inPage) seen.set(p.page, (seen.get(p.page) ?? new Set()).add(i))
      if (!(inTitle || inText || (inPage && !p.title))) { all = false; score += inPage; return }
      any = true; score += inTitle * 12 + inText * 3 + (inText ? Math.min(4, p.folded.split(f[0]).length - 1) / 2 : 0) + inPage * (p.title ? 2 : 10)
    })
    if (any) found.push({ page: p.page, all, score: score + (all ? 20 : 0), part: p })
  }
  const kept = found.filter((f) => seen.get(f.page)!.size === forms.length), top = new Map<number, number>()
  for (const f of kept) top.set(f.page, Math.max(top.get(f.page) ?? 0, f.score))
  const list = kept.filter((f) => f.all || !kept.some((g) => g.page === f.page && g.all)).sort((a, b) => top.get(b.page)! - top.get(a.page)! || a.page - b.page || b.score - a.score)
  const count = new Map<number, number>()
  return list.filter((f) => { const n = (count.get(f.page) ?? 0) + 1; count.set(f.page, n); return n <= 4 }).slice(0, max).map(({ page, part }) => {
    const title = part.title || pages[page].title
    return { href: part.href, page: part.title && pages[page].title, title: mark(title, fold(title), forms), text: excerpt(part, forms) }
  })
}
