import type { ReactNode } from 'react'
import { SiteShell } from '@/ds'
import { GITHUB, LINKEDIN, MENU, NAME } from '@/site'

/** The bar and the foot, the same on every page. */
export function Shell({ current, note, width, children }: { current?: string; note?: ReactNode; width?: 'page' | 'reading' | 'form'; children: ReactNode }) {
  return (
    <SiteShell brand={NAME} items={MENU} current={current} width={width} note={note} links={[{ href: GITHUB, label: 'GitHub', external: true }, { href: LINKEDIN, label: 'LinkedIn', external: true }]}>
      {children}
    </SiteShell>
  )
}
