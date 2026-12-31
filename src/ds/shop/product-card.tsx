'use client'
import { Heart } from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge } from '../components/data/badge'
import { Picture } from '../components/data/details'
import { AppLink, useText } from '../lib/text'
import { Price } from './price'

/**
 * Products side by side: two on a phone, more when there is room.
 * @use Around ProductCard: results, a category, the page of a seller.
 * @avoid Cards without a price: use CardGrid. A few products on the side of a page: use Carousel.
 * @example
 * <ProductGrid><ProductCard href="/lamp" name="Desk lamp" src="/room.jpg" price={40} currency="EUR" /><ProductCard href="/print" name="Harbour" src="/harbour.jpg" price={29.5} currency="EUR" /></ProductGrid>
 */
export function ProductGrid({ min = 200, loading, ratio = '4 / 5', children }: {
  /** Smallest width of one product, in pixels. A phone always shows two. */
  min?: number
  /** Shows eight empty places in the shape of a ProductCard, or as many as you say. */
  loading?: boolean | number
  /** Of the pictures while it loads. The same as the cards. */
  ratio?: string
  children?: ReactNode
}) {
  const text = useText()
  if (loading) return <div className="ds-products" role="status" style={{ '--min': `${min}px` } as never}><span className="ds-sr">{text.loading}</span>{Array.from({ length: loading === true ? 8 : loading }, (_, i) => <div key={i} className="ds-product" aria-hidden="true"><span className="ds-skeleton ds-product-wait" style={{ aspectRatio: ratio }} /><div className="ds-product-words"><p><span className="ds-skeleton" style={{ width: '9ch' }} /></p><p><span className="ds-skeleton" style={{ width: '12ch' }} /></p><p><span className="ds-skeleton" style={{ width: '5ch' }} /></p></div></div>)}</div>
  return <div className="ds-products" style={{ '--min': `${min}px` } as never}>{children}</div>
}

/**
 * One product among others: its picture, its name, its price.
 * @use Inside ProductGrid, or in a Carousel.
 * @avoid A line of a cart: use Cart. Anything without a price: use Card.
 * @example
 * const [liked, setLiked] = useState(true)
 * <ProductGrid>
 *   <ProductCard href="/lamp" name="Desk lamp" note="Good condition, Lyon" src="/room.jpg" price={40} currency="EUR" liked={liked} onLike={() => setLiked(!liked)} />
 *   <ProductCard href="/print" name="Harbour, print" note="New" src="/harbour.jpg" price={29.5} was={40} currency="EUR" badge="Sale" onLike={() => {}} />
 *   <ProductCard href="/map" name="Map of the hills" note="Worn edges" src="/hills.jpg" price={18} currency="EUR" sold onLike={() => {}} />
 * </ProductGrid>
 */
export function ProductCard({ name, href, src, alt = '', price, was, currency, from, note, badge, alert, sold, soldOut, level = 3, liked, onLike, ratio = '4 / 5', eager }: {
  name: string
  href: string
  /** Leave it out when there is no photo yet. */
  src?: string
  /** Leave it out when the name says what the picture shows. */
  alt?: string
  price: number
  was?: number
  /** EUR, USD, GBP… */
  currency: string
  /** The lowest of several prices. */
  from?: boolean
  /** One line: state, size, place, seller. */
  note?: ReactNode
  /** One word on the picture. */
  badge?: string
  /** What the user has to do about it, on the picture: "Offer to answer". Takes the place of the badge. */
  alert?: string
  /** A thing that existed once and is gone. Its price is struck. */
  sold?: boolean
  /** In a shop, none is left for now: the price stays. */
  soldOut?: boolean
  /** 2 when the cards come right under the title of the page, without a Section. */
  level?: 2 | 3
  liked?: boolean
  /** Adds the heart. */
  onLike?: () => void
  /** The same for every card of a page. 4 / 5 for clothes, prints and plants. 1 / 1 for objects of all shapes. */
  ratio?: string
  /** For the first row of the page. */
  eager?: boolean
}) {
  const text = useText(), Title = `h${level}` as const
  return (
    <article className="ds-product" data-sold={sold || undefined} data-out={soldOut || undefined}>
      <div className="ds-product-picture">
        <Picture src={src} alt={alt} ratio={ratio} eager={eager} />
        {(sold || soldOut || alert || badge) && <Badge tone={sold || soldOut ? 'neutral' : alert ? 'alert' : 'strong'}>{sold ? text.sold : soldOut ? text.soldOut.charAt(0).toUpperCase() + text.soldOut.slice(1) : alert ?? badge}</Badge>}
      </div>
      <div className="ds-product-words"><Title><AppLink href={href}>{name}</AppLink></Title>{note && <p>{note}</p>}<Price value={price} was={was} from={from} currency={currency} /></div>
      {onLike && <button type="button" className="ds-product-like" aria-pressed={!!liked} aria-label={`${text.keep}, ${name}`} onClick={onLike}><Heart aria-hidden="true" fill={liked ? 'currentColor' : 'none'} /></button>}
    </article>
  )
}
