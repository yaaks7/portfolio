/** "The first day" gives "the-first-day". */
export const titleId = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
/** Two titles of one page can have the same words: the second one gets "-2". Call it for each title, in order. */
export const uniqueIds = () => { const seen = new Map<string, number>(); return (label: string) => { const id = titleId(label), n = (seen.get(id) ?? 0) + 1; seen.set(id, n); return n > 1 ? `${id}-${n}` : id } }

const FENCE = /^(```|~~~)[\s\S]*?^\1/gm, TITLE = /^(#{1,6})\s+(.+?)\s*#*$/gm
const label = (s: string) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`$]/g, '')
const lines = (markdown: string) => [...markdown.replace(FENCE, '').matchAll(TITLE)]
/** The highest title of the text: 2 when it starts at "##". */
export const firstDepth = (markdown: string) => Math.min(6, ...lines(markdown).map(([, marks]) => marks.length))

/** The titles of a Markdown text, ready for PageToc. They match the ids that RichText gives with `reading`. */
export function titlesOf(markdown: string): { id: string; label: string; level: 1 | 2 }[] {
  const id = uniqueIds(), all = lines(markdown).map(([, marks, s]) => ({ depth: marks.length, label: label(s), id: id(label(s)) }))
  const top = Math.min(...all.map((t) => t.depth))
  return all.filter((t) => t.depth <= top + 1).map((t) => ({ id: t.id, label: t.label, level: t.depth === top ? 1 : 2 }))
}

/** The text cut at each title, without its marks, for a search. The first part has no title. Code stays: people look for commands. */
export function partsOf(markdown: string): { id: string; title: string; text: string }[] {
  const id = uniqueIds(), parts = [{ id: '', title: '', text: '' }]
  let fence = '', options = false
  for (const line of markdown.split('\n')) {
    const mark = /^\s{0,3}(```|~~~)/.exec(line)?.[1]
    if (mark && (!fence || mark === fence)) { fence = fence ? '' : mark; options = !!fence && /parameters/.test(line); continue }
    // An option and what it changes make one sentence: "--limit: How many lines to print."
    if (options && /^\S/.test(line)) { parts.at(-1)!.text += `${line.split(/:\s/)[0]}: `; continue }
    const title = !fence && /^(#{1,6})\s+(.+?)\s*#*$/.exec(line)
    if (title) parts.push({ id: id(label(title[2])), title: label(title[2]), text: '' })
    else parts.at(-1)!.text += `${fence ? (options ? label(line) : line) : label(line.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^\s*(?:>\s*)?(?:\[!\w+\]|[-+] (?:\[[ x]\] )?|\d+\. |>)?\s*/i, '').replace(/^\|?[\s:|-]+\|?$/, '').replace(/\s*\|\s*/g, ' '))} `
  }
  return parts.map((p) => ({ ...p, text: p.text.replace(/\s+/g, ' ').trim() })).filter((p) => p.title || p.text)
}
