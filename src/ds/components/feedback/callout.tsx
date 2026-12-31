'use client'
import type { ReactNode } from 'react'
import { useText } from '../../lib/text'

/**
 * A part of a text that stands out of it.
 * @use In a lesson, a guide or a documentation: a definition, an example, a warning, the one sentence to keep. One or two per page. In Markdown, RichText makes one from `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`.
 * @avoid A message of the app: use Alert. Most of the text: then nothing stands out.
 * @example
 * <Callout kind="definition" title="Edge">The part of your capital you gain on average, per unit you stake.</Callout>
 * <Callout kind="warning">Past twice the best stake, you lose money in the long run, even when you are right.</Callout>
 */
export function Callout({ kind = 'note', title, children }: {
  kind?: 'note' | 'tip' | 'definition' | 'example' | 'warning' | 'key'
  title?: ReactNode
  children: ReactNode
}) {
  const text = useText()
  return (
    <aside className="ds-callout" data-kind={kind}>
      <p className="ds-callout-kind">{text.kinds[kind]}</p>
      <div className="ds-callout-body">{title && <p className="ds-callout-title">{title}</p>}{children}</div>
    </aside>
  )
}
