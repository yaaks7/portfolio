export type Change<T> = { kind: 'same' | 'add' | 'del'; item: T }

/** What to add and remove to go from `a` to `b`. Keeps the longest part they share. */
export function diff<T>(a: T[], b: T[]): Change<T>[] {
  let from = 0, ea = a.length, eb = b.length
  while (from < ea && from < eb && a[from] === b[from]) from++
  while (ea > from && eb > from && a[ea - 1] === b[eb - 1]) { ea--; eb-- }
  const n = ea - from, m = eb - from, out: Change<T>[] = a.slice(0, from).map((item) => ({ kind: 'same', item }))
  if (n * m > 4e6) { // Too different and too long to compare in one frame: everything is replaced.
    for (let i = from; i < ea; i++) out.push({ kind: 'del', item: a[i] })
    for (let j = from; j < eb; j++) out.push({ kind: 'add', item: b[j] })
  } else {
    const w = m + 1, best = new Uint32Array((n + 1) * w)
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) best[i * w + j] = a[from + i] === b[from + j] ? best[(i + 1) * w + j + 1] + 1 : Math.max(best[(i + 1) * w + j], best[i * w + j + 1])
    let i = 0, j = 0
    while (i < n || j < m) {
      if (i < n && j < m && a[from + i] === b[from + j]) { out.push({ kind: 'same', item: a[from + i++] }); j++ }
      else if (i < n && (j === m || best[(i + 1) * w + j] >= best[i * w + j + 1])) out.push({ kind: 'del', item: a[from + i++] })
      else out.push({ kind: 'add', item: b[from + j++] })
    }
  }
  return [...out, ...a.slice(ea).map((item) => ({ kind: 'same' as const, item }))]
}
export const words = (s: string) => s.match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu) ?? []

/** Two texts, word by word. Neighbors of one kind are joined, and a lone space between two changes belongs to them. */
export function diffWords(a: string, b: string): Change<string>[] {
  const out: Change<string>[] = []
  for (const c of diff(words(a), words(b))) { const last = out[out.length - 1]; if (last?.kind === c.kind) last.item += c.item; else out.push({ ...c }) }
  return out
}
