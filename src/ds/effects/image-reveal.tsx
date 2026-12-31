'use client'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/actions/button'
import { Placeholder } from '../components/feedback/placeholder'
import { useText } from '../lib/text'
import { useMatter } from './matter/use-matter'

const TIME = 1100

/**
 * The place of a picture an AI is making. The matter moves while it works, then lets the picture through.
 * @use A picture that takes more than two seconds to be made: generated, edited, enlarged.
 * @avoid A photo that only has to load: use Picture. Several at once: show one, and Skeleton for the others.
 * @example
 * const [src, setSrc] = useState<string>()
 * <div className="grid max-w-sm gap-4">
 *   <ImageReveal alt="A harbour at dusk" generating={!src} src={src} ratio="4 / 3" />
 *   <div><Button onClick={() => setSrc(src ? undefined : 'harbour.jpg')}>{src ? 'Make another one' : 'Show the picture'}</Button></div>
 * </div>
 * @example
 * <div className="max-w-sm"><ImageReveal alt="A harbour at dusk" ratio="4 / 3" error="The model did not answer." onRetry={() => {}} /></div>
 */
export function ImageReveal({ src, alt, generating, ratio = '1 / 1', error, onRetry }: {
  /** Address of the picture, once it exists. */
  src?: string
  /** What the picture shows. While it is being made, screen readers hear that it is on its way. */
  alt: string
  /** The picture is being made. */
  generating?: boolean
  /** Width and height, such as "4 / 3". Set it, so that nothing moves when the picture arrives. */
  ratio?: string
  /** One sentence when it failed. A picture that cannot be loaded shows this state by itself. */
  error?: string
  onRetry?: () => void
}) {
  const text = useText(), box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const [loaded, setLoaded] = useState<string>(), [open, setOpen] = useState<string>(), start = useRef(0), [broken, setBroken] = useState<string>()
  const problem = error ?? (src && broken === src ? text.failed : undefined)
  const wait = generating || !src || loaded !== src, covered = !problem && (wait || open !== src)
  useEffect(() => {
    if (wait || !src) { setOpen(undefined); return }
    start.current = performance.now()
    const id = setTimeout(() => setOpen(src), TIME)
    return () => clearTimeout(id)
  }, [wait, src])
  useMatter(box, canvas, { moving: covered, fps: wait ? 30 : 60, draw: (m, ctx, b) => m.veil(ctx, { ...b, open: wait ? 0 : Math.min(1, Math.max(0.001, (performance.now() - start.current) / TIME)) }) })
  return (
    <div ref={box} className="ds-reveal" style={{ aspectRatio: ratio }} aria-busy={(wait && !problem) || undefined}>
      {src && !problem && <img key={src} ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(src) }} src={src} onError={() => setBroken(src)} alt={wait ? '' : alt} onLoad={() => setLoaded(src)} data-ready={!wait || undefined} />}
      {covered && <canvas ref={canvas} aria-hidden="true" />}
      {wait && !problem && <span className="ds-sr" role="status">{`${text.loading} ${alt}`}</span>}
      {problem && <Placeholder kind="error" title={text.failed} action={onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}>{error}</Placeholder>}
    </div>
  )
}
