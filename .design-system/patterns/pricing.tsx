'use client'
// Prices, in two languages. For whom, how much and how to stop come before the button. The differences and the questions come after.
import { useEffect } from 'react'
import { Accordion, ButtonLink, Link, PageHeader, SiteShell } from '@/ds'
import { PlanTable, Plans } from '@/ds/site'

export type Lang = 'en' | 'fr'
const at = (lang: Lang, path: string) => (lang === 'fr' ? `/fr${path === '/' ? '' : path}` : path)

/** `current` is the place of the plan these people already have, when they are signed in. */
export function Pricing({ lang = 'en', current }: { lang?: Lang; current?: number }) {
  const t = COPY[lang], go = (path: string) => at(lang, path)
  useEffect(() => { document.documentElement.lang = lang; document.title = `${t.price}, Tideline` }, [lang, t.price])
  return (
    <SiteShell
      brand="Tideline" home={go('/')} current={go('/price')} items={[{ href: go('/harbours'), label: t.harbours }, { href: go('/price'), label: t.price }, { href: go('/help'), label: t.help }]}
      actions={<ButtonLink href={go(current === undefined ? '/sign-in' : '/account')} size="sm">{current === undefined ? t.signIn : t.account}</ButtonLink>}
      note={t.note} links={[{ href: go('/help'), label: t.help }, { href: go('/terms'), label: t.terms }, { href: go('/privacy'), label: t.privacy }]}
      languages={[{ lang: 'en', label: 'English', href: at('en', '/price') }, { lang: 'fr', label: 'Français', href: at('fr', '/price') }]}
    >
      <PageHeader size="lg" title={t.title} text={t.intro} />
      <Plans
        label={t.price} currency="EUR" terms={t.stop}
        plans={t.plans.map((p, i) => ({
          ...p, price: PRICES[i], current: i === current, main: current === undefined && i === 1,
          // Signed in, the button of the plan they have leads to it. Nobody has to look for the way to stop.
          action: (period) => i === current ? <ButtonLink href={go('/account/plan')}>{t.manage}</ButtonLink>
            : i === 2 ? <ButtonLink href={go('/contact?about=club')}>{t.ask}</ButtonLink>
              : <ButtonLink href={go(current === undefined ? `/start?plan=${i}&pay=${period}` : `/account/plan?to=${i}&pay=${period}`)} variant={current === undefined && i === 1 ? 'primary' : undefined}>{current !== undefined && i < current ? t.goBack : p.take}</ButtonLink>,
        }))}
      />

      <section aria-labelledby="compare" className="mt-20 sm:mt-32">
        <h2 id="compare" className="ds-title-2">{t.compare}</h2>
        <PlanTable label={t.compare} plans={t.plans.map((p) => p.name)} start={current ?? 1} groups={t.groups} />
      </section>

      <section aria-labelledby="ask" className="mt-20 grid gap-8 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div className="grid content-start gap-4"><h2 id="ask" className="ds-title-2">{t.before}</h2><p className="text-muted">{t.other} <Link href="mailto:hello@example.com">hello@example.com</Link></p></div>
        <Accordion items={t.questions} />
      </section>
    </SiteShell>
  )
}

// Replace everything below. A price stands once, here: the page of the product reads it from the same place.
export const PRICES = [0, { month: 3, year: 24 }, 'quote' as const]
const COPY = {
  en: {
    harbours: 'Harbours', price: 'Price', help: 'Help', terms: 'Terms', privacy: 'Privacy', signIn: 'Sign in', account: 'Your account', note: 'Made for small boats.',
    title: 'One harbour is free', intro: 'All of them cost €24 a year. Start with yours, and pay the day you leave it.', stop: 'VAT included. Stop when you want, in your account.',
    manage: 'Manage your plan', ask: 'Write to us', goBack: 'Go back to this plan', compare: 'What differs', before: 'Before you pay', other: 'Something else? A person answers within two working days:',
    plans: [
      { name: 'One harbour', who: 'You go out from the same quay every time.', adds: ['Tide, wind and swell, today and tomorrow', 'The hours that suit your keel', 'Your log'], take: 'Choose a harbour' },
      { name: 'Every harbour', who: 'You follow the coast, or spend the night somewhere else.', adds: ['Every harbour, seven days ahead', 'A message when the wind turns against the tide', 'Seven days kept on your phone, without a network'], take: 'Take every harbour' },
      { name: 'Club', who: 'A sailing school or a club with its own boats.', note: 'It depends on the number of boats', adds: ['One keel for each boat', 'A screen for the clubhouse', 'One invoice a year'], take: '' },
    ],
    groups: [
      { title: 'Forecast', rows: [
        { label: 'Harbours', values: ['1', '340', '340'] }, { label: 'Days ahead', values: ['2', '7', '7'] },
        { label: 'Wind against tide', about: 'A message two hours before the sea gets rough.', values: [false, true, true] }, { label: 'Without a network', about: 'What you opened at the quay stays on your phone.', values: ['2 days', '7 days', '7 days'] },
      ] },
      { title: 'Boats and people', rows: [{ label: 'Boats, each with its keel', values: ['1', '3', 'As many as you have'] }, { label: 'People', values: ['1', '4', 'All members'] }, { label: 'Screen for the clubhouse', values: [false, false, true] }] },
      { title: 'Your log', rows: [{ label: 'Trips kept', values: ['All', 'All', 'All, by boat'] }, { label: 'Take them with you', about: 'A CSV file, at any time.', values: [true, true, true] }] },
    ],
    questions: [
      { title: 'What happens when I stop?', content: 'What you paid for runs to its end. Then you go back to one harbour, the one you choose. Your trips stay, all of them.' },
      { title: 'Do I need a card to start?', content: 'No. You give it the day you take every harbour.' },
      { title: 'Can I change between month and year?', content: 'Yes. The new rhythm starts at the end of what you already paid.' },
    ],
  },
  fr: {
    harbours: 'Ports', price: 'Prix', help: 'Aide', terms: 'Conditions', privacy: 'Vie privée', signIn: 'Se connecter', account: 'Votre compte', note: 'Fait pour les petits bateaux.',
    title: 'Un port est gratuit', intro: 'Tous les ports coûtent 24 € par an. Commencez par le vôtre, et payez le jour où vous en sortez.', stop: 'TVA comprise. Vous arrêtez quand vous voulez, dans votre compte.',
    manage: 'Gérer votre offre', ask: 'Nous écrire', goBack: 'Revenir à cette offre', compare: 'Ce qui change', before: 'Avant de payer', other: 'Une autre question ? Quelqu’un répond sous deux jours ouvrés :',
    plans: [
      { name: 'Un port', who: 'Vous partez toujours du même quai.', adds: ['Marée, vent et houle, aujourd’hui et demain', 'Les heures qui vont à votre quille', 'Votre journal de bord'], take: 'Choisir un port' },
      { name: 'Tous les ports', who: 'Vous suivez la côte, ou vous dormez ailleurs.', adds: ['Tous les ports, sept jours à l’avance', 'Un message quand le vent se lève contre la marée', 'Sept jours gardés sur le téléphone, sans réseau'], take: 'Prendre tous les ports' },
      { name: 'Club', who: 'Une école de voile ou un club avec ses bateaux.', note: 'Selon le nombre de bateaux', adds: ['Une quille par bateau', 'Un écran pour le club-house', 'Une facture par an'], take: '' },
    ],
    groups: [
      { title: 'Prévisions', rows: [
        { label: 'Ports', values: ['1', '340', '340'] }, { label: 'Jours à l’avance', values: ['2', '7', '7'] },
        { label: 'Vent contre marée', about: 'Un message deux heures avant que la mer se forme.', values: [false, true, true] }, { label: 'Sans réseau', about: 'Ce que vous avez ouvert au quai reste sur le téléphone.', values: ['2 jours', '7 jours', '7 jours'] },
      ] },
      { title: 'Bateaux et équipage', rows: [{ label: 'Bateaux, chacun avec sa quille', values: ['1', '3', 'Tous les vôtres'] }, { label: 'Personnes', values: ['1', '4', 'Tous les membres'] }, { label: 'Écran pour le club-house', values: [false, false, true] }] },
      { title: 'Journal de bord', rows: [{ label: 'Sorties gardées', values: ['Toutes', 'Toutes', 'Toutes, par bateau'] }, { label: 'Les emporter', about: 'Un fichier CSV, à tout moment.', values: [true, true, true] }] },
    ],
    questions: [
      { title: 'Que se passe-t-il quand j’arrête ?', content: 'Ce que vous avez payé va jusqu’à son terme. Puis vous revenez à un port, celui que vous choisissez. Toutes vos sorties restent.' },
      { title: 'Faut-il une carte pour commencer ?', content: 'Non. Vous la donnez le jour où vous prenez tous les ports.' },
      { title: 'Peut-on passer du mois à l’année ?', content: 'Oui. Le nouveau rythme commence à la fin de ce que vous avez déjà payé.' },
    ],
  },
}
