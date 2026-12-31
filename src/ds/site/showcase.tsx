'use client'
import { useRef, type ReactNode } from 'react'
import { useSize } from '../lib/use-size'

/** Under this scale a real screen cannot be read: it gets a narrower screen to live in instead, and goes to one column like any small screen. */
const SMALLEST = 0.7

/**
 * A frame around a product, so that people see it at work: a window or a phone. It holds real components, or a capture.
 * @use A public page that shows an app: the first screen of a product, a project of a portfolio, a step explained. The frame belongs to the style, it copies no real device.
 * @avoid Inside an app. A photo of a real thing: use Picture. A film: use VideoPlayer, or put it inside with `live`.
 * @example
 * <Showcase label="The tide page: high water at 12:24, and the hours to leave" title="Tideline">
 *   <div className="grid gap-6 p-8">
 *     <Stat label="High water" value="12:24" note="5.2 m" />
 *     <KeyValue items={[{ label: 'Wind', value: 'South west, 11 knots' }, { label: 'Swell', value: '0.6 m' }]} />
 *   </div>
 * </Showcase>
 * @example
 * <Showcase kind="phone" label="A walk on a phone, with its next stop">
 *   <div className="grid gap-5 p-6"><h3 className="ds-title-3">Two days on the ridge</h3><List label="Stops"><ListItem title="The last farm" text="Water, three litres each" /><ListItem title="First pass" text="1,340 m up" /></List></div>
 * </Showcase>
 */
export function Showcase({ label, kind = 'window', title, src, width, ratio, live, caption, children }: {
  /** What people see in it, for those who cannot. One sentence. */
  label: string
  kind?: 'window' | 'phone'
  /** In the bar of a window: the name of the product or of the page. */
  title?: string
  /** A capture, when the product cannot be shown with its own components. Two times larger than its place, so that it stays sharp. */
  src?: string
  /** Width of the screen the content believes it has, in pixels: 1040 for a window, 390 for a phone. The whole is then made smaller to fit. */
  width?: number
  /** Width over height of the screen. What goes past the bottom is cut. Without it, a window is as tall as what it holds, and a phone is 9 / 18. */
  ratio?: string
  /** People can use what is inside. It keeps its real size, and the page must work without it. */
  live?: boolean
  /** Under the frame. When the content is a sample, it says so: "Example, with invented figures." */
  caption?: string
  /** Parts of the product, made with the components, with the space around them. In a phone they are laid out on the whole height: `mt-auto` puts the last one at the bottom. They follow the width of the frame, but `sm:` and `lg:` follow the window: do not use them here. */
  children?: ReactNode
}) {
  const screen = useRef<HTMLDivElement>(null), inside = useRef<HTMLDivElement>(null), { width: room, height } = useSize(screen), own = useSize(inside).height, phone = kind === 'phone', free = !phone && !ratio && !src
  const wanted = width ?? (phone ? 390 : 1040), wide = room > wanted ? room : phone ? wanted : Math.min(wanted, room / SMALLEST), scale = room / wide
  const size = live ? undefined : free && room && own ? { height: Math.floor(own * scale) } : { aspectRatio: ratio ?? (phone ? '9 / 18' : '16 / 10') }
  const frame = (
    <div className="ds-showcase" data-kind={kind}>
      {!phone && <p className="ds-showcase-bar" aria-hidden="true"><span>{title}</span></p>}
      <div ref={screen} className="ds-showcase-screen" data-live={live || undefined} style={size} {...(live ? { role: 'group', 'aria-label': label } : src ? {} : { role: 'img', 'aria-label': label })}>
        {src ? <img src={src} alt={label} loading="lazy" /> : live ? children : <div ref={inside} inert aria-hidden="true" style={room ? { width: wide, scale: String(scale), minHeight: free ? undefined : height / scale } : { width: wanted, visibility: 'hidden' }}>{children}</div>}
      </div>
    </div>
  )
  return caption ? <figure className="ds-shown">{frame}<figcaption>{caption}</figcaption></figure> : frame
}
