'use client'
import type { ReactNode } from 'react'
import { useText } from '../lib/text'
import { Code } from './code-block'

export type Parameter = {
  /** As people type it: `limit`, `--by`, `user.name` for a value inside another one. */
  name: string
  /** "string", "number", "'asc' | 'desc'". */
  type?: string
  /** It fails without it. */
  required?: boolean
  /** What happens when it is left out, as people would type it. */
  value?: string
  /** What it changes, then its limits. One to three sentences. */
  about: ReactNode
}

/**
 * The options of a function, of a command or of a call: name, type, default, and what each one changes.
 * @use The reference part of a documentation, from two options. It reads without a sideways scroll on a phone. In Markdown, RichText makes one from a ```` ```parameters ```` block.
 * @avoid Settings that people change here: use a form. Facts about one thing: use KeyValue.
 * @example
 * <Parameters label="Options of filter" items={[
 *   { name: 'where', type: 'string', required: true, about: 'The condition. A line stays when it is true.' },
 *   { name: '--limit', type: 'number', value: '20', about: 'How many lines to print. 0 prints them all.' },
 * ]} />
 */
export function Parameters({ items, label }: {
  /** What cannot be left out first, then the most used. */
  items: Parameter[]
  /** What they are the options of. Read by screen readers. */
  label?: string
}) {
  const text = useText()
  return (
    <dl className="ds-params" aria-label={label}>
      {items.map((p) => (
        <div key={p.name}>
          <dt><code className="ds-param-name">{p.name}</code>{p.type && <code className="ds-param-type">{p.type}</code>}{p.required && <span className="ds-param-need">{text.required_}</span>}</dt>
          <dd>{p.about}{p.value !== undefined && <span className="ds-param-value">{text.byDefault} <Code>{p.value}</Code></span>}</dd>
        </div>
      ))}
    </dl>
  )
}
