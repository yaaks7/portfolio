'use client'
import { ArrowLeft } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { useText } from '../../lib/text'
import { IconButton } from '../actions/icon-button'
import { Placeholder } from '../feedback/placeholder'

/**
 * A list on the left and the thing that is open on the right. On a phone, one at a time, with a way back.
 * @use Messages, orders, files, contacts: people open one, then the next. In an AppShell with `width="full"` and `fill`.
 * @avoid Two things used together: use SplitPane. A detail of three lines: use a Drawer over the list.
 * @example
 * const [open, setOpen] = useState<string>()
 * <ListDetail height={340} label="Order" head={<h2 className="ds-title-4">Order {open}</h2>} onBack={() => setOpen(undefined)} empty={{ title: 'Choose an order' }}
 *   list={<List label="Orders">{['A-2041', 'A-2040', 'A-2039'].map((id) => <ListItem key={id} title={id} text="2 products" aside="€84" current={id === open} onClick={() => setOpen(id)} />)}</List>}
 *   detail={open && <KeyValue items={[{ label: 'Delivery', value: 'Tuesday 12 May' }, { label: 'Total', value: '€84.00', strong: true }]} />} />
 */
export function ListDetail({ title, actions, label, list, detail, head, onBack, empty, flush, height = '100%' }: {
  /** Name of the page, above the list. It is the h1: no PageHeader on this screen. On a phone, screen readers still hear it when a detail is open. */
  title?: string
  /** At the right of the title: an IconButton to add one. */
  actions?: ReactNode
  /** What the detail is, in one word: "Order". Read by screen readers. */
  label: string
  /** A List, a ConversationList, with a SearchField above when it has more than about twenty lines and people know what they look for. */
  list: ReactNode
  /** What is open. Leave it out when nothing is. For an address that leads to nothing, a Placeholder of kind empty. It keeps a width that can be read, except with `flush`. */
  detail?: ReactNode
  /** Stays above the detail: its title and one or two actions. The way back sits before it on a phone. */
  head?: ReactNode
  /** Closes the detail. Only used when there is room for one of the two. */
  onBack: () => void
  /** On a wide screen, before anything is open. */
  empty?: { title: string; text?: string }
  /** No space around the detail. For a MessageThread, a table, an editor. */
  flush?: boolean
  height?: number | string
}) {
  const text = useText(), left = useRef<HTMLDivElement>(null), right = useRef<HTMLElement>(null), from = useRef<HTMLElement | null>(null), was = useRef(!!detail), open = !!detail
  useEffect(() => {
    if (was.current === open) return
    was.current = open
    // With one panel at a time, the focus follows the one that shows.
    if (open && !left.current?.offsetParent) right.current?.focus()
    if (!open && !right.current?.offsetParent) from.current?.focus()
  }, [open])
  return (
    <div className="ds-listdetail-box" style={{ height }}>
      <div className="ds-listdetail" data-open={open || undefined}>
        <div ref={left} className="ds-listdetail-list" onFocus={(e) => { from.current = e.target }}>{title && <div className="ds-listdetail-title"><h1 className="ds-title-3">{title}</h1>{actions}</div>}{list}</div>
        <section ref={right} tabIndex={-1} aria-label={label} className="ds-listdetail-detail">
          {open ? <>
            {title && <div className="ds-listdetail-name"><h1 className="ds-sr">{title}</h1></div>}
            <div className="ds-listdetail-head" data-bare={!head || undefined}><span className="ds-listdetail-back"><IconButton variant="quiet" label={text.back} icon={<ArrowLeft />} onClick={onBack} /></span>{head}</div>
            <div className="ds-listdetail-body" data-flush={flush || undefined}>{detail}</div>
          </> : <Placeholder kind="empty" title={empty?.title ?? text.choose}>{empty?.text}</Placeholder>}
        </section>
      </div>
    </div>
  )
}
