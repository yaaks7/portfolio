'use client'
import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useText } from '../../lib/text'
import { Button } from './button'

/**
 * Copies a text and says if it worked. A browser can refuse: show the text beside it, so that people can take it by hand.
 * @use Codes, links, addresses, code blocks.
 * @avoid Text short enough to select by hand in a sentence.
 * @example
 * <CopyButton value="npm run dev" />
 */
export function CopyButton({ value, label, size = 'sm', variant = 'quiet', iconOnly }: {
  /** The text that goes to the clipboard. */
  value: string
  /** Replaces the word "Copy". */
  label?: string
  size?: 'sm' | 'md'
  /** quiet: at the end of a line, in a bar. secondary: alone under a text. */
  variant?: 'quiet' | 'secondary'
  iconOnly?: boolean
}) {
  const text = useText(), [done, setDone] = useState<'yes' | 'no' | ''>('')
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(''), done === 'no' ? 4000 : 1800); return () => clearTimeout(t) }, [done])
  const name = done ? (done === 'yes' ? text.copied : text.notCopied) : (label ?? text.copy)
  return (
    <>
      <Button size={size} variant={variant} icon={done === 'yes' ? <Check /> : <Copy />} aria-label={iconOnly ? name : undefined} onClick={async () => { try { await navigator.clipboard.writeText(value); setDone('yes') } catch { setDone('no') } }}>{iconOnly ? undefined : name}</Button>
      <span className="ds-sr" role="status">{done && name}</span>
    </>
  )
}
