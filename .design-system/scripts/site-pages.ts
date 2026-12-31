// For a public site made with Vite: one HTML file for each address, so that the title, the description, the language and the image to share are there before any script runs.
// With `url`, also sitemap.xml for search engines and, with `feed`, feed.xml for people who follow a blog or the versions of a tool.
// vite.config.ts: import { sitePages } from './.design-system/scripts/site-pages.ts', then plugins: [react(), tailwindcss(), sitePages({ url: process.env.SITE_URL, pages })]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

export type SitePage = {
  /** Its address: "/", "/fr/contact". "/404.html" for the page not found, "/fr/404.html" in another language. */
  path: string
  lang: string
  /** In the tab: "Two days on the ridge, Long way round". */
  title: string
  /** The same without the name of the site, for the feed and for a link that someone shares: "Two days on the ridge". */
  short?: string
  description: string
  /** The same page in each language, itself included: `{ en: '/contact', fr: '/fr/contact' }`. */
  languages?: Record<string, string>
  /** 1,200 by 630 pixels, from `public`: "/share/contact-fr.jpg". */
  image?: string
  /** The day it came out, "2026-09-14". A page with a day goes in the feed: an article, a version. "/releases#v2-1-0" goes in the feed without a file of its own. */
  date?: string
  /** The day its content last changed. */
  updated?: string
}
/** `title` in one language, or in each: `{ en: 'Notes', fr: 'Carnet' }`. `author` is who writes, a person or the product. */
export type Feed = { title: string | Record<string, string>; author: string }
const named = (title: Feed['title'], lang: string) => (typeof title === 'string' ? title : title[lang] ?? Object.values(title)[0])

const safe = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const whole = (url: string) => url.replace(/\/$/, ''), changed = (p: SitePage) => p.updated ?? p.date
/** The main language has "/feed.xml", another one has "/fr/feed.xml". */
export const feedPath = (lang: string, pages: SitePage[]) => (lang === pages[0]?.lang ? '/feed.xml' : `/${lang}/feed.xml`)

/** For search engines: every page with its translations. Pages not found and parts of a page stay out. */
export function sitemapXml(pages: SitePage[], url: string) {
  const site = whole(url)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.filter((p) => !p.path.endsWith('.html') && !p.path.includes('#')).map((p) => `  <url><loc>${safe(site + p.path)}</loc>${changed(p) ? `<lastmod>${changed(p)}</lastmod>` : ''}${Object.entries(p.languages ?? {}).map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${safe(site + path)}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`
}

/** For readers of feeds, in Atom: the thirty latest pages of one language that have a `date`. */
export function feedXml(pages: SitePage[], { url, title, author, lang }: Feed & { url: string; lang: string }) {
  const site = whole(url), self = site + feedPath(lang, pages), time = (d: string) => `${d}T00:00:00Z`
  const all = pages.filter((p) => p.date && p.lang === lang).sort((a, b) => b.date!.localeCompare(a.date!)).slice(0, 30), last = all.map((p) => changed(p)!).sort().at(-1)
  const entry = (p: SitePage) => `  <entry>\n    <title>${safe(p.short ?? p.title)}</title>\n    <link href="${safe(site + p.path)}"/>\n    <id>${safe(site + p.path)}</id>\n    <published>${time(p.date!)}</published>\n    <updated>${time(changed(p)!)}</updated>\n    <summary>${safe(p.description)}</summary>\n  </entry>`
  return `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${lang}">\n  <title>${safe(named(title, lang))}</title>\n  <link href="${self}" rel="self"/>\n  <link href="${site}/${lang === pages[0]?.lang ? '' : lang}"/>\n  <id>${self}</id>\n  <updated>${time(last ?? '1970-01-01')}</updated>\n  <author><name>${safe(author)}</name></author>\n${all.map(entry).join('\n')}\n</feed>\n`
}

/** The same document with the head of one page. `url` is where the site lives, "https://example.com": without it, what needs a whole address stays out. */
export function pageHtml(html: string, page: SitePage, url = '', feed?: { title: string; path: string }) {
  const site = whole(url), lost = page.path.endsWith('/404.html'), head = [`<meta name="description" content="${safe(page.description)}">`]
  if (lost) head.push('<meta name="robots" content="noindex">')
  else {
    if (feed) head.push(`<link rel="alternate" type="application/atom+xml" title="${safe(feed.title)}" href="${feed.path}">`)
    if (site) head.push(`<link rel="canonical" href="${site}${page.path}">`)
    if (site) for (const [lang, path] of Object.entries(page.languages ?? {})) head.push(`<link rel="alternate" hreflang="${lang}" href="${site}${path}">`)
    head.push(`<meta property="og:title" content="${safe(page.short ?? page.title)}">`, `<meta property="og:description" content="${safe(page.description)}">`)
    if (site) head.push(`<meta property="og:url" content="${site}${page.path}">`)
    if (site && page.image) head.push(`<meta property="og:image" content="${site}${page.image}">`, '<meta name="twitter:card" content="summary_large_image">')
  }
  return html.replace(/(<html[^>]*?\slang=")[^"]*"/, (_, before: string) => `${before}${page.lang}"`).replace(/<title>[\s\S]*?<\/title>/, '').replace('</head>', () => `<title>${safe(page.title)}</title>\n    ${head.join('\n    ')}\n  </head>`)
}

export function sitePages({ url, pages, feed }: { url?: string; pages: SitePage[]; feed?: Feed }) {
  let out = ''
  return {
    name: 'site-pages', apply: 'build' as const,
    configResolved(config: { root: string; build: { outDir: string } }) { out = resolve(config.root, config.build.outDir) },
    closeBundle() {
      const html = readFileSync(join(out, 'index.html'), 'utf8')
      const dated = feed && url ? [...new Set(pages.filter((p) => p.date).map((p) => p.lang))] : []
      const write = (path: string, text: string) => { const file = join(out, path); mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text) }
      for (const page of pages.filter((p) => !p.path.includes('#'))) {
        write(page.path.endsWith('.html') ? page.path : join(page.path, 'index.html'), pageHtml(html, page, url, feed && dated.includes(page.lang) ? { title: named(feed.title, page.lang), path: feedPath(page.lang, pages) } : undefined))
      }
      if (!url) { console.warn('site-pages: without `url`, no sitemap.xml and no feed.xml.'); return }
      write('sitemap.xml', sitemapXml(pages, url))
      for (const lang of dated) write(feedPath(lang, pages), feedXml(pages, { ...feed!, url, lang }))
    },
  }
}
