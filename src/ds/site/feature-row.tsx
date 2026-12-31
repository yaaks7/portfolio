import type { ReactNode } from 'react'
import { AppLink } from '../lib/text'

/**
 * One idea and what shows it, side by side. On a phone the words come first.
 * @use A public page: what a product does, a choice explained in a project. Two or three in a row, each with another `show` or `flip`.
 * @avoid Inside an app. Six small ideas with an icon each: write a List, or keep the three that matter.
 * @example
 * <FeatureRow title="It works where the network stops" show={<Picture src="/harbour.jpg" alt="Boats at dawn" ratio="4 / 3" />}>
 *   <p>The next seven days are kept on your phone each time you open the page at the quay.</p>
 * </FeatureRow>
 * @example
 * <FeatureRow flip size="narrow" title="One hand is enough" show={<Showcase kind="phone" label="The two hours that suit a boat"><div className="p-6"><Stat label="Leave between" value="10 and 12" note="4.6 m over the bar" /></div></Showcase>}>
 *   <p>Everything people press sits at the bottom, and is large enough for wet fingers.</p>
 * </FeatureRow>
 */
export function FeatureRow({ title, href, show, size = 'even', flip, level = 2, action, children }: {
  /** The idea itself, as a sentence: "It works where the network stops". */
  title: string
  /** The whole row opens a page: the latest article, a project. The title is the link. No `action` then. */
  href?: string
  /** A `Showcase`, a `Picture`, a chart. Without it, the words stand alone: an article that has no photo. */
  show?: ReactNode
  /** Room for `show`: wide is two thirds, even is half, narrow is one third, for a phone. */
  size?: 'wide' | 'even' | 'narrow'
  /** Puts what is shown on the left. */
  flip?: boolean
  level?: 2 | 3
  /** One `Link` or `ButtonLink` under the words. For a project, it opens its page: "See Parcel". */
  action?: ReactNode
  /** One or two paragraphs. */
  children?: ReactNode
}) {
  const Title = `h${level}` as const
  return (
    <section className="ds-feature" data-size={size} data-flip={flip || undefined} data-link={!!href || undefined}>
      <div className="ds-feature-words"><Title className={level === 2 ? 'ds-title-2' : 'ds-title-3'}>{href ? <AppLink href={href}>{title}</AppLink> : title}</Title>{children}{action && <div>{action}</div>}</div>
      {show && <div className="ds-feature-show">{show}</div>}
    </section>
  )
}
