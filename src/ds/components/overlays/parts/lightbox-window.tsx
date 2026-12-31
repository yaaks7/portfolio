'use client'
import { Dialog as Base } from '@base-ui/react/dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { usePortal, useText } from '../../../lib/text'
import { Button } from '../../actions/button'

export type LightboxImage = { src: string; alt: string; caption?: string; /** Smaller file for the row of pictures. */ thumb?: string }

/** The window of Lightbox and of ProductGallery. `at` is the picture that is open, or null. */
export function LightboxWindow({ label, images, at, onChange, back }: { label: string; images: LightboxImage[]; at: number | null; onChange: (at: number | null) => void; /** Where the focus goes once closed. Otherwise the button that opened it. */ back?: () => HTMLElement | null }) {
  const text = useText(), container = usePortal(), [last, setLast] = useState(at ?? 0)
  if (at !== null && at !== last) setLast(at) // Keeps the picture while the window closes.
  const go = (d: number) => onChange((last + d + images.length) % images.length)
  const key = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }
  const it = images[last]
  return (
    <Base.Root open={at !== null} onOpenChange={(v) => { if (!v) onChange(null) }}>
      <Base.Portal container={container}>
        <Base.Backdrop className="ds-scrim" data-dense />
        <Base.Popup className="ds-lightbox" finalFocus={back && (() => back() ?? true)} onKeyDown={key}>
          <header>
            <Base.Title className="ds-small">{images.length > 1 ? `${last + 1} ${text.of} ${images.length}` : label}</Base.Title>
            <Base.Close render={<Button icon={<X />} aria-label={text.close} />} />
          </header>
          {it && <figure><img src={it.src} alt={it.alt} />{it.caption && <figcaption>{it.caption}</figcaption>}</figure>}
          {images.length > 1 && <footer><Button icon={<ChevronLeft />} aria-label={text.previous} onClick={() => go(-1)} /><Button icon={<ChevronRight />} aria-label={text.next} onClick={() => go(1)} /></footer>}
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  )
}
