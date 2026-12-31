import type { ReactNode } from 'react'
import { Picture } from '@/ds'

/** The name is written beside it, so the logo stays silent. Each file is a white square: it reads the same in the dark. */
export const Logo = ({ of }: { of: string }) => <div className="w-11 flex-none border border-line"><Picture src={`/img/logos/${of}.webp`} alt="" ratio="1 / 1" /></div>

/** Jobs and studies on one line, the latest first. The logo is the point of the line, which `Timeline` has no place for. The period sits on the left, or under the title on a phone. */
export function LogoTimeline({ label, items }: { label: string; items: { logo: string; time: string; title: ReactNode; text: string }[] }) {
  return (
    <ol aria-label={label} className="ds-list-reset grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 sm:grid-cols-[max-content_max-content_minmax(0,1fr)] sm:gap-x-5">
      {items.map((i) => (
        <li key={i.time} className="group col-span-full grid grid-cols-subgrid">
          <p className="hidden w-36 pt-3 text-right ds-small text-muted sm:block">{i.time}</p>
          <div className="flex flex-col items-center"><Logo of={i.logo} /><span className="w-px grow bg-line group-last:hidden" /></div>
          <div className="pb-9 group-last:pb-0 sm:pt-2.5">
            <p>{i.title}</p>
            <p className="ds-small text-muted sm:hidden">{i.time}</p>
            <p className="mt-2 text-muted sm:mt-0.5">{i.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
