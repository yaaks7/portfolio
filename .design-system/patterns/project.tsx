'use client'
// One project of a portfolio, in two languages. What it changed comes first, then the product, then how it was made, with what went wrong.
import { useEffect } from 'react'
import { Button, ButtonLink, Cell, Frame, KeyValue, List, ListItem, PageHeader, Picture, Row, SiteShell, Stat, useFormat } from '@/ds'
import { LineChart, SeriesChart } from '@/ds/charts'
import { FeatureRow, NextPage, Showcase } from '@/ds/site'

export type Lang = 'en' | 'fr'
const at = (lang: Lang, path: string) => (lang === 'fr' ? `/fr${path === '/' ? '' : path}` : path)

export function Project({ lang = 'en' }: { lang?: Lang }) {
  const t = COPY[lang], go = (path: string) => at(lang, path), { number } = useFormat()
  useEffect(() => { document.documentElement.lang = lang; document.title = 'Tideline, Robin Hale' }, [lang])
  return (
    <SiteShell
      brand="Robin Hale" home={go('/')} current={go('/')} items={[{ href: go('/'), label: t.work }, { href: go('/contact'), label: t.contact }]} links={[{ href: 'https://example.com/code', label: 'Code', external: true }]}
      languages={[{ lang: 'en', label: 'English', href: at('en', '/work/tideline') }, { lang: 'fr', label: 'Français', href: at('fr', '/work/tideline') }]}
    >
      <PageHeader size="lg" title="Tideline" text={t.result} actions={<ButtonLink href="https://example.com/tideline">{t.open}</ButtonLink>} />

      {/* The product, with its own components. This is the matter of the page: nothing else on it has any. */}
      <Showcase title="Tideline" label={t.label}>
        <div className="p-6"><Frame>
          <Row><Cell pad={false}><LineChart signature label={t.chart} height={330} data={TIDE} formatY={(v) => `${number(v, { digits: 1 })} m`} header={<Stat hero label={t.now} value={t.nowValue} note={t.rising} />} /></Cell></Row>
          <Row cols="repeat(3, minmax(0, 1fr))">{t.stats.map((s) => <Cell key={s.label}><Stat {...s} /></Cell>)}</Row>
        </Frame></div>
      </Showcase>

      <section aria-labelledby="why" className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
        <div className="grid max-w-measure content-start gap-5"><h2 id="why" className="ds-title-2">{t.why}</h2>{t.problem.map((p) => <p key={p}>{p}</p>)}</div>
        <KeyValue items={t.facts} />
      </section>

      <FeatureRow size="narrow" title={t.hand.title} show={
        <Showcase kind="phone" label={t.hand.label}>
          <div className="flex flex-col gap-6 p-6"><Stat label={t.hand.leave} value={t.hand.hours} note={t.hand.water} /><List label={t.hand.leave}>{t.hand.items.map((i) => <ListItem key={i.title} {...i} />)}</List><SeriesChart area label={t.hand.chart} height={170} x={HOURS} series={[{ name: t.hand.chart, values: TODAY }]} format={(v) => `${v} m`} xTicks={4} /><div className="mt-auto"><Button variant="primary" size="lg" full>{t.hand.go}</Button></div></div>
        </Showcase>
      }>{t.hand.text.map((p) => <p key={p}>{p}</p>)}</FeatureRow>

      <FeatureRow flip size="wide" title={t.sea.title} show={<Picture src="/harbour.jpg" alt={t.sea.alt} ratio="3 / 2" />}>{t.sea.text.map((p) => <p key={p}>{p}</p>)}</FeatureRow>

      <section aria-labelledby="wrong" className="mt-20 grid gap-8 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <h2 id="wrong" className="ds-title-2">{t.wrong}</h2>
        <List label={t.wrong}>{t.mistakes.map((m) => <ListItem key={m.title} {...m} />)}</List>
      </section>

      <NextPage label={t.next} title="Ridge" text={t.nextText} href={go('/work/ridge')} />
    </SiteShell>
  )
}

// Replace everything below with your project. A figure is one you can prove: no figure is better than a round one.
const TIDE = Array.from({ length: 73 }, (_, h) => ({ x: `${String(h % 24).padStart(2, '0')}:00`, y: 3 - (1.3 + 0.8 * Math.sin((h / 72) * Math.PI)) * Math.cos(((h - 6.2) / 12.4) * 2 * Math.PI) }))
const HOURS = Array.from({ length: 25 }, (_, h) => `${String(h % 24).padStart(2, '0')}:00`), TODAY = TIDE.slice(0, 25).map((p) => p.y)

const COPY = {
  en: {
    work: 'Work', contact: 'Contact', result: 'Tells small boats when they can leave the harbour. 212 boats in four harbours open it before they cast off.', open: 'Open Tideline', label: 'The day page of Tideline: the tide of the next three days, and the water in the harbour now',
    chart: 'Tide of the next three days', now: 'Water now', nowValue: '3.4 m', rising: 'rising until 12:24', stats: [{ label: 'Low water', value: '06:12', note: '1.1 m' }, { label: 'High water', value: '12:24', note: '5.2 m' }, { label: 'Sunset', value: '19:48', note: '1 h 28 after your return' }],
    why: 'Four pages to answer one question', problem: ['Before each trip, a skipper reads a tide table, a wind map, a swell report and a chart. Each one is right. None of them says "you can go".', 'I spent eleven mornings on the quay with nine of them. All asked the same thing: between what hours can I leave, and when do I have to be back?'],
    facts: [{ label: 'My part', value: 'Design and code' }, { label: 'With', value: 'One harbour master' }, { label: 'Time', value: '7 months' }, { label: 'First version', value: 'May 2026' }, { label: 'Made with', value: 'React, a small server in Go' }],
    hand: { chart: 'Water today', go: 'I leave at 10:00', title: 'One hand is enough', label: 'Tideline on a phone: leave between 10 and 12', text: ['The other hand holds a rope. Everything people press sits at the bottom of the screen, and is large enough for wet fingers.', 'The answer comes first, in the largest letters. The reasons are under it, for those who want to check.'], leave: 'Leave between', hours: '10 and 12', water: '4.6 m over the bar', items: [{ title: 'Wind', text: 'South west', aside: '11 knots' }, { title: 'Swell', text: 'Every 7 seconds', aside: '0.6 m' }, { title: 'Back before', text: 'The bar closes after', aside: '18:20' }] },
    sea: { title: 'Nothing loads at sea', alt: 'Three boats at anchor at dawn', text: ['The network stops two miles out. Tideline keeps the next seven days on the phone each time it is opened at the quay.', 'When the forecast is old, the page says how old, instead of showing it as if it were fresh.'] },
    wrong: 'What went wrong', mistakes: [{ title: 'The first version had a score out of ten', text: 'Nobody trusted it. A skipper wants hours and metres, and decides alone.' }, { title: 'The warnings came too often', text: 'One in three was wrong. I kept two kinds out of seven, and people read them again.' }, { title: 'I tested in June', text: 'In November, gloves changed everything. The buttons grew by a third.' }],
    next: 'Next project', nextText: 'Plans a walk of several days around the places where there is water.',
  },
  fr: {
    work: 'Projets', contact: 'Contact', result: 'Dit aux petits bateaux quand ils peuvent sortir du port. 212 bateaux de quatre ports l’ouvrent avant de larguer.', open: 'Ouvrir Tideline', label: 'La page du jour de Tideline : la marée des trois prochains jours, et l’eau dans le port maintenant',
    chart: 'Marée des trois prochains jours', now: 'Eau maintenant', nowValue: '3,4 m', rising: 'monte jusqu’à 12:24', stats: [{ label: 'Basse mer', value: '06:12', note: '1,1 m' }, { label: 'Pleine mer', value: '12:24', note: '5,2 m' }, { label: 'Coucher du soleil', value: '19:48', note: '1 h 28 après le retour' }],
    why: 'Quatre pages pour une seule question', problem: ['Avant chaque sortie, un patron lit un annuaire des marées, une carte des vents, un bulletin de houle et une carte marine. Chacun dit vrai. Aucun ne dit « vous pouvez y aller ».', 'J’ai passé onze matins sur le quai avec neuf d’entre eux. Tous demandaient la même chose : entre quelles heures je peux partir, et quand est-ce que je dois être rentré ?'],
    facts: [{ label: 'Mon rôle', value: 'Design et code' }, { label: 'Avec', value: 'Un maître de port' }, { label: 'Durée', value: '7 mois' }, { label: 'Première version', value: 'Mai 2026' }, { label: 'Fait avec', value: 'React, un petit serveur en Go' }],
    hand: { chart: 'Eau aujourd’hui', go: 'Je pars à 10 h', title: 'Une main suffit', label: 'Tideline sur un téléphone : partez entre 10 h et 12 h', text: ['L’autre main tient un bout. Tout ce qui se touche est en bas de l’écran, assez grand pour des doigts mouillés.', 'La réponse vient en premier, dans les plus grandes lettres. Les raisons sont en dessous, pour ceux qui veulent vérifier.'], leave: 'Partez entre', hours: '10 h et 12 h', water: '4,6 m sur la barre', items: [{ title: 'Vent', text: 'Sud-ouest', aside: '11 nœuds' }, { title: 'Houle', text: 'Toutes les 7 secondes', aside: '0,6 m' }, { title: 'Retour avant', text: 'La barre ferme ensuite', aside: '18:20' }] },
    sea: { title: 'En mer, rien ne charge', alt: 'Trois bateaux au mouillage, à l’aube', text: ['Le réseau s’arrête à deux milles. Tideline garde les sept prochains jours sur le téléphone, à chaque ouverture au quai.', 'Quand la prévision est vieille, la page dit son âge, au lieu de la montrer comme neuve.'] },
    wrong: 'Ce qui n’a pas marché', mistakes: [{ title: 'La première version donnait une note sur dix', text: 'Personne n’y croyait. Un patron veut des heures et des mètres, et il décide seul.' }, { title: 'Les alertes venaient trop souvent', text: 'Une sur trois était fausse. J’en ai gardé deux sortes sur sept, et les gens les lisent de nouveau.' }, { title: 'J’ai testé en juin', text: 'En novembre, les gants ont tout changé. Les boutons ont grandi d’un tiers.' }],
    next: 'Projet suivant', nextText: 'Prévoit une marche de plusieurs jours autour des points d’eau.',
  },
} satisfies Record<Lang, unknown>
