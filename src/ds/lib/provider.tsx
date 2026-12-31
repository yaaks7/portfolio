'use client'
import { Tooltip } from '@base-ui/react/tooltip'
import { useMemo, type ReactNode } from 'react'
import { Toaster } from '../components/feedback/notify'
import { Ctx, en, fr, type LinkComponent } from './text'

/** Put it once around the app. It sets the language of the few words the components say by themselves and the format of dates, and it holds the messages of `notify`. */
export function DesignSystem({ lang = 'en', locale, link, container, children }: {
  lang?: 'en' | 'fr'
  /** Format of dates and numbers, such as en-GB. Follows `lang` without it. */
  locale?: string
  /** Link of the router, so that pages change without a reload. Next: `link={Link}`. React Router: `link={({ href, ...p }) => <Link to={href} {...p} />}`. */
  link?: LinkComponent
  /** Where menus and dialogs are added. Only needed when data-style is not on the html tag. */
  container?: HTMLElement | null
  children: ReactNode
}) {
  const value = useMemo(() => ({ text: lang === 'fr' ? fr : en, locale: locale ?? (lang === 'fr' ? 'fr-FR' : 'en-US'), container, link }), [lang, locale, container, link])
  return <Ctx.Provider value={value}><Tooltip.Provider delay={450}>{children}<Toaster /></Tooltip.Provider></Ctx.Provider>
}
