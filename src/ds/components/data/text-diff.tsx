'use client'
import { diffWords } from '../../lib/diff'
import { useText } from '../../lib/text'

/**
 * What changed in a text, word by word.
 * @use A correction in a language lesson, a rewrite the agent proposes.
 * @avoid Code: use DiffBlock. A text that changed from start to end: show both, one after the other.
 * @example
 * <TextDiff before="She have lived in Lyon since three years." after="She has lived in Lyon for three years." />
 */
export function TextDiff({ before, after }: { before: string; after: string }) {
  const text = useText()
  return (
    <p className="ds-textdiff">{diffWords(before, after).map((c, i) => c.kind === 'same' ? c.item
      : c.kind === 'del' ? <del key={i}><span className="ds-sr">{text.removed} </span>{c.item}</del>
      : <ins key={i}><span className="ds-sr">{text.added} </span>{c.item}</ins>)}</p>
  )
}
