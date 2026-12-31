'use client'
import { useState } from 'react'
import { LightboxWindow, type LightboxImage } from './parts/lightbox-window'

export type { LightboxImage }

/**
 * A row of pictures that open full size.
 * @use Photos, screenshots, scans that people want to see closely.
 * @avoid A picture that only illustrates a text: use Picture.
 * @example
 * <Lightbox label="Photos of the place" images={[{ src: '/room.jpg', alt: 'Pale walls at noon' }, { src: '/harbour.jpg', alt: 'A harbour at dawn' }, { src: '/hills.jpg', alt: 'Hills after sunset', caption: 'From the back window.' }]} />
 */
export function Lightbox({ label, images }: {
  /** Names the set for screen readers. */
  label: string
  images: LightboxImage[]
}) {
  const [at, setAt] = useState<number | null>(null)
  return (
    <>
      <ul className="ds-shots ds-list-reset" aria-label={label}>
        {images.map((im, i) => <li key={i}><button type="button" className="ds-shot" onClick={() => setAt(i)}><img src={im.thumb ?? im.src} alt={im.alt} loading="lazy" /></button></li>)}
      </ul>
      <LightboxWindow label={label} images={images} at={at} onChange={setAt} />
    </>
  )
}
