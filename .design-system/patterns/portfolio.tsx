'use client'
// Portfolio, in two languages. One sentence says who and what, then the work. Nothing stands before it.
import { useEffect } from 'react'
import { ButtonLink, Cell, CopyButton, Frame, KeyValue, List, ListItem, Row, SiteShell, Stat, useFormat } from '@/ds'
import { SeriesChart } from '@/ds/charts'
import { Scene } from '@/ds/effects'
import { Showcase, WorkGrid, WorkItem } from '@/ds/site'

export type Lang = 'en' | 'fr'
/** The address of a page in one language: `/contact` is `/fr/contact` in French. */
export const at = (lang: Lang, path: string) => (lang === 'fr' ? `/fr${path === '/' ? '' : path}` : path)
/** The same page in each language, for `languages` of SiteShell. */
export const both = (path: string) => [{ lang: 'en', label: 'English', href: at('en', path) }, { lang: 'fr', label: 'Français', href: at('fr', path) }]

/** The app around it says `<DesignSystem lang={lang} locale={lang === 'fr' ? 'fr-FR' : 'en-GB'}>`, from the address. */
export function Portfolio({ lang = 'en' }: { lang?: Lang }) {
  const t = COPY[lang], go = (path: string) => at(lang, path), { number } = useFormat()
  // With a server, these two are in the page it sends.
  useEffect(() => { document.documentElement.lang = lang; document.title = `Robin Hale, ${t.job}` }, [lang, t.job])
  return (
    <SiteShell brand="Robin Hale" home={go('/')} current={go('/')} items={[{ href: go('/'), label: t.work }, { href: go('/contact'), label: t.contact }]} languages={both('/')} links={[{ href: 'https://example.com/code', label: t.code, external: true }]} note={t.note}>
      {/* The series is a real one: the commits of each week, for three years. The foot of the page says so. */}
      <Scene low values={WEEKS}>
        <h1 className="ds-title-1 max-w-[13em]">{t.title}</h1>
        <p className="mt-5 max-w-[34em] text-muted">{t.intro}</p>
      </Scene>

      <WorkGrid>
        <WorkItem level={2} href={go('/work/tideline')} title="Tideline" text={t.tideline.text} note={t.tideline.note}>
          <Showcase title="Tideline" label={t.tideline.label}>
            <div className="p-6"><Frame>
              <Row cols="minmax(0,1.8fr) minmax(0,1fr)">
                <Cell><SeriesChart area label={t.tideline.chart} height={320} x={HOURS} series={[{ name: t.tideline.water, values: TIDE }]} format={(v) => `${number(v, { digits: 1 })} m`} xTicks={7} /></Cell>
                <Cell className="grid content-center gap-5"><h3 className="ds-title-3">{t.tideline.leave}</h3><KeyValue items={t.tideline.facts} /></Cell>
              </Row>
              <Row cols="repeat(3, minmax(0, 1fr))">{t.tideline.stats.map((s) => <Cell key={s.label}><Stat {...s} /></Cell>)}</Row>
            </Frame></div>
          </Showcase>
        </WorkItem>
        <WorkItem level={2} href={go('/work/ridge')} title="Ridge" text={t.ridge.text} note={t.ridge.note} src="/hills.jpg" alt={t.ridge.alt} />
        <WorkItem level={2} href={go('/work/pantry')} title="Pantry" text={t.pantry.text} note={t.pantry.note}>
          <Showcase kind="phone" label={t.pantry.label}>
            <div className="grid gap-5 p-6"><Stat label={t.pantry.left} value={t.pantry.days} note={t.pantry.until} /><List label={t.pantry.left}>{t.pantry.items.map((i) => <ListItem key={i.title} {...i} />)}</List></div>
          </Showcase>
        </WorkItem>
        <WorkItem level={2} href={go('/work/first-light')} title="First light" text={t.light.text} note={t.light.note} src="/room.jpg" alt={t.light.alt} />
      </WorkGrid>

      <section aria-labelledby="about" className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <h2 id="about" className="ds-title-2">{t.about}</h2>
        <div className="grid gap-8">
          <div className="grid max-w-measure gap-5">{t.story.map((p) => <p key={p}>{p}</p>)}</div>
          <KeyValue items={t.facts} />
        </div>
      </section>

      <section aria-labelledby="write" className="mt-20 grid justify-items-start gap-6 border-t border-line pt-12 sm:mt-32 sm:pt-16">
        <h2 id="write" className="ds-title-2 max-w-[18em]">{t.write}</h2>
        <div className="flex flex-wrap gap-3"><ButtonLink href={go('/contact')} variant="primary">{t.contactMe}</ButtonLink><CopyButton size="md" variant="secondary" value="robin@example.com" label={t.copy} /></div>
      </section>
    </SiteShell>
  )
}

// Replace everything below with your work. Write each language on its own: a sentence translated word for word shows.
const HOURS = Array.from({ length: 25 }, (_, h) => `${String(h % 24).padStart(2, '0')}:00`)
const TIDE = HOURS.map((_, h) => 3.15 - 2.05 * Math.cos(((h - 6.2) / 12.4) * 2 * Math.PI))
const WEEKS = Array.from({ length: 156 }, (_, w) => Math.max(0, 14 + 9 * Math.sin(w / 8) + 6 * Math.sin(w / 3.1) + w / 12 + ((w * 37) % 11) - 5))

const COPY = {
  en: {
    job: 'designer and developer', work: 'Work', contact: 'Contact', code: 'Code', note: 'The curve at the top is my last three years, one point for each week of commits.',
    title: 'I make tools for people who work outside', intro: 'Design and code, from the first sketch to the version that holds in the rain. Free from March.',
    tideline: {
      text: 'Tells small boats when they can leave the harbour, and when they must be back.', note: '2026, design and code', label: 'The day page of Tideline: the tide as a curve, and the two hours when a boat can leave',
      chart: 'Tide at the old harbour, today', water: 'Water', leave: 'Leave between 10:00 and 12:00',
      facts: [{ label: 'Water over the bar', value: '4.6 m' }, { label: 'Wind', value: 'South west, 11 knots' }, { label: 'Back before', value: '18:20' }],
      stats: [{ label: 'Low water', value: '06:12', note: '1.1 m' }, { label: 'High water', value: '12:24', note: '5.2 m' }, { label: 'Sunset', value: '19:48', note: '1 h 28 after your return' }],
    },
    ridge: { text: 'Plans a walk of several days around the places where there is water.', note: '2025, code', alt: 'Hills in layers of mist, seen from a ridge' },
    pantry: { text: 'Knows what is left at home, without asking you to count.', note: '2025, design', label: 'Pantry on a phone: what is left, and for how many days', left: 'Left at home', days: '9 days', until: 'until 14 March', items: [{ title: 'Rice', text: '2 meals', aside: '400 g' }, { title: 'Lentils', text: '5 meals', aside: '1 kg' }, { title: 'Olive oil', text: 'Buy before Friday', aside: '0.1 L' }, { title: 'Oats', text: '6 mornings', aside: '360 g' }, { title: 'Coffee', text: '11 mornings', aside: '220 g' }, { title: 'Tomatoes, tinned', text: '3 meals', aside: '3' }] },
    light: { text: 'A lamp that gets brighter with the sun, for rooms that have no window to the east.', note: '2024, object and electronics', alt: 'The light of the lamp on a wall, like the sun through a window' },
    about: 'About', story: ['I spent six years on a survey boat before I wrote software. I learned there that a screen is read with one hand, in bad light, by someone who has something else to do.', 'I work alone or with one other person, on one project at a time. I stay until people use it without me.'],
    facts: [{ label: 'Free', value: 'From 2 March 2027' }, { label: 'Where', value: 'Brest, or at a distance' }, { label: 'Languages', value: 'English, French' }, { label: 'Tools', value: 'TypeScript, React, Swift, a notebook' }],
    write: 'You have something that must work outside', contactMe: 'Write to me', copy: 'Copy my address',
  },
  fr: {
    job: 'design et développement', work: 'Projets', contact: 'Contact', code: 'Code', note: 'La courbe du haut, ce sont mes trois dernières années : un point par semaine de commits.',
    title: 'Je fais des outils pour ceux qui travaillent dehors', intro: 'Le design et le code, du premier croquis à la version qui tient sous la pluie. Libre à partir de mars.',
    tideline: {
      text: 'Dit aux petits bateaux quand ils peuvent sortir du port, et quand ils doivent être rentrés.', note: '2026, design et code', label: 'La page du jour de Tideline : la marée en courbe, et les deux heures où un bateau peut partir',
      chart: 'Marée au vieux port, aujourd’hui', water: 'Eau', leave: 'Partez entre 10 h et 12 h',
      facts: [{ label: 'Eau sur la barre', value: '4,6 m' }, { label: 'Vent', value: 'Sud-ouest, 11 nœuds' }, { label: 'Retour avant', value: '18:20' }],
      stats: [{ label: 'Basse mer', value: '06:12', note: '1,1 m' }, { label: 'Pleine mer', value: '12:24', note: '5,2 m' }, { label: 'Coucher du soleil', value: '19:48', note: '1 h 28 après le retour' }],
    },
    ridge: { text: 'Prévoit une marche de plusieurs jours autour des points d’eau.', note: '2025, code', alt: 'Des collines dans la brume, vues depuis une crête' },
    pantry: { text: 'Sait ce qu’il reste à la maison, sans vous demander de compter.', note: '2025, design', label: 'Pantry sur un téléphone : ce qu’il reste, et pour combien de jours', left: 'Reste à la maison', days: '9 jours', until: 'jusqu’au 14 mars', items: [{ title: 'Riz', text: '2 repas', aside: '400 g' }, { title: 'Lentilles', text: '5 repas', aside: '1 kg' }, { title: 'Huile d’olive', text: 'À acheter avant vendredi', aside: '0,1 L' }, { title: 'Flocons d’avoine', text: '6 matins', aside: '360 g' }, { title: 'Café', text: '11 matins', aside: '220 g' }, { title: 'Tomates en boîte', text: '3 repas', aside: '3' }] },
    light: { text: 'Une lampe qui monte avec le soleil, pour les chambres sans fenêtre à l’est.', note: '2024, objet et électronique', alt: 'La lumière de la lampe sur un mur, comme le soleil par une fenêtre' },
    about: 'À propos', story: ['J’ai passé six ans sur un bateau de relevés avant d’écrire des logiciels. J’y ai appris qu’un écran se lit d’une main, dans une mauvaise lumière, par quelqu’un qui a autre chose à faire.', 'Je travaille en solo ou à deux, sur un seul projet à la fois. Je reste jusqu’à ce que les gens s’en servent sans moi.'],
    facts: [{ label: 'Libre', value: 'Dès le 2 mars 2027' }, { label: 'Où', value: 'Brest, ou à distance' }, { label: 'Langues', value: 'Français, anglais' }, { label: 'Outils', value: 'TypeScript, React, Swift, un carnet' }],
    write: 'Vous avez quelque chose qui doit marcher dehors', contactMe: 'Écrivez-moi', copy: 'Copier mon adresse',
  },
} satisfies Record<Lang, unknown>
