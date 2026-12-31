'use client'
import { ImageOff } from 'lucide-react'
import { useRef, useState } from 'react'
import { LightboxWindow, type LightboxImage } from '../components/overlays/parts/lightbox-window'
import { useText } from '../lib/text'

/**
 * The pictures of one product: one large, the others below. A finger slides them on a phone. A press opens them full size.
 * @use At the top of the page of a product, a flat, a car.
 * @avoid Photos without a main one: use Lightbox. Different products: use Carousel.
 * @example
 * <ProductGallery label="Desk lamp" images={[{ src: '/room.jpg', alt: 'The lamp on a pale desk' }, { src: '/harbour.jpg', alt: 'The view it lights' }, { src: '/hills.jpg', alt: 'The same place in the evening' }]} />
 */
export function ProductGallery({ label, images, ratio = '4 / 3', fit = 'cover' }: {
  /** Name of the product. */
  label: string
  /** Without any, or when one does not load, a calm block keeps the place. */
  images: LightboxImage[]
  ratio?: string
  /** contain for a product cut out on a plain background. */
  fit?: 'cover' | 'contain'
}) {
  const text = useText(), row = useRef<HTMLDivElement>(null), [at, setAt] = useState(0), [open, setOpen] = useState<number | null>(null), [lost, setLost] = useState<string[]>([])
  const good = images.filter((im) => !lost.includes(im.src)), shown = images.length ? images : [{ src: '', alt: label }]
  const none = (alt: string) => <span className="ds-gallery-none" role="img" aria-label={alt}><ImageOff aria-hidden="true" />{images.length > 0 && <span aria-hidden="true">{alt}</span>}</span>
  const go = (i: number) => { setAt(i); row.current?.scrollTo({ left: i * row.current.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
  return (
    <div className="ds-gallery" role="group" aria-label={label}>
      <div className="ds-gallery-main">
        <div ref={row} className="ds-gallery-row" onScroll={(e) => { const r = e.currentTarget, i = Math.round(r.scrollLeft / r.clientWidth); if (Math.abs(r.scrollLeft - i * r.clientWidth) < 2) setAt(i) }}>
          {shown.map((im, i) => !good.includes(im) ? <div key={i} className="ds-gallery-slide" style={{ aspectRatio: ratio }} aria-hidden={i !== at || undefined}>{none(im.alt)}</div> : <button key={i} type="button" className="ds-gallery-slide" style={{ aspectRatio: ratio }} tabIndex={i === at ? 0 : -1} aria-hidden={i !== at || undefined} onClick={() => setOpen(i)}><img ref={(el) => { if (el?.complete && !el.naturalWidth) setLost((l) => (l.includes(im.src) ? l : [...l, im.src])) }} src={im.src} alt={im.alt} loading={i ? 'lazy' : 'eager'} style={{ objectFit: fit }} onError={() => setLost((l) => (l.includes(im.src) ? l : [...l, im.src]))} /></button>)}
        </div>
        {images.length > 1 && <span className="ds-gallery-count" aria-hidden="true">{at + 1} / {images.length}</span>}
      </div>
      {images.length > 1 && <ul className="ds-gallery-thumbs ds-list-reset" aria-label={text.pictures}>{images.map((im, i) => <li key={i}><button type="button" aria-current={i === at || undefined} aria-label={im.alt || `${text.picture} ${i + 1}`} onClick={() => go(i)}>{good.includes(im) ? <img src={im.thumb ?? im.src} alt="" loading="lazy" /> : <ImageOff aria-hidden="true" />}</button></li>)}</ul>}
      <LightboxWindow label={label} images={good} at={open === null ? null : good.indexOf(images[open])} onChange={(g) => { const i = g === null ? null : images.indexOf(good[g]); setOpen(i); if (i !== null) go(i) }} back={() => row.current?.children[at] as HTMLElement} />
    </div>
  )
}
