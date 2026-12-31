'use client'
// Contact, in two languages. The address first, for those who prefer their own mail, then a short form. A failure loses nothing.
import { useEffect, useRef, useState } from 'react'
import { Button, CopyButton, Form, Link, PageHeader, SiteShell, TextArea, TextField, toMain } from '@/ds'

export type Lang = 'en' | 'fr'
export type Message = { name: string; email: string; message: string }
const at = (lang: Lang, path: string) => (lang === 'fr' ? `/fr${path === '/' ? '' : path}` : path)

/** `onSend` rejects when the message did not leave. */
export function Contact({ lang = 'en', onSend }: { lang?: Lang; onSend: (message: Message) => Promise<unknown> }) {
  const t = COPY[lang], go = (path: string) => at(lang, path), done = useRef<HTMLHeadingElement>(null)
  const [sending, setSending] = useState(false), [failed, setFailed] = useState(false), [sentTo, setSentTo] = useState('')
  useEffect(() => { document.documentElement.lang = lang; document.title = `${t.contact}, Robin Hale` }, [lang, t.contact])
  useEffect(() => { if (sentTo) done.current?.focus() }, [sentTo])
  const send = async (message: Message) => { setSending(true); setFailed(false); try { await onSend(message); setSentTo(message.email) } catch { setFailed(true) } finally { setSending(false) } }
  return (
    <SiteShell
      width="reading" brand="Robin Hale" home={go('/')} current={go('/contact')} items={[{ href: go('/'), label: t.work }, { href: go('/contact'), label: t.contact }]} links={[{ href: 'https://example.com/code', label: 'Code', external: true }]}
      languages={[{ lang: 'en', label: 'English', href: at('en', '/contact') }, { lang: 'fr', label: 'Français', href: at('fr', '/contact') }]}
    >
      <PageHeader size="lg" title={t.title} text={t.intro} />
      <p className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2"><Link href="mailto:robin@example.com" className="ds-title-3 inline-flex min-h-11 items-center">robin@example.com</Link><CopyButton value="robin@example.com" /></p>
      {sentTo ? (
        <section className="border-t border-line pt-8">
          <h2 ref={done} tabIndex={-1} className="ds-title-3">{t.sent}</h2>
          <p className="mt-2 text-muted">{t.answer(sentTo)}</p>
          <p className="mt-6"><Button onClick={() => { setSentTo(''); toMain() }}>{t.again}</Button></p>
        </section>
      ) : (
        <Form failed={failed && t.failed} actions={<Button type="submit" variant="primary" loading={sending}>{t.send}</Button>} onSubmit={(v) => send(v as Message)}>
          <TextField label={t.name} name="name" autoComplete="name" required />
          <TextField label={t.email} name="email" type="email" autoComplete="email" hint={t.emailHint} required />
          <TextArea label={t.message} name="message" hint={t.messageHint} required />
        </Form>
      )}
    </SiteShell>
  )
}

// Replace the words. A form needs a server or a service that sends the message: without one, keep the address and remove the form.
const COPY = {
  en: { work: 'Work', contact: 'Contact', title: 'Write to me', intro: 'I read everything myself and answer within two working days.', name: 'Your name', email: 'Your email', emailHint: 'Only to answer you.', message: 'Your message', messageHint: 'What you want to make, for whom, and for when.', send: 'Send', failed: 'The message did not leave. It is still here: try again, or use the address above.', sent: 'Your message is on its way', answer: (email: string) => `I answer to ${email} within two working days.`, again: 'Write another one' },
  fr: { work: 'Projets', contact: 'Contact', title: 'Écrivez-moi', intro: 'Je lis tout moi-même et je réponds sous deux jours ouvrés.', name: 'Votre nom', email: 'Votre adresse mail', emailHint: 'Seulement pour vous répondre.', message: 'Votre message', messageHint: 'Ce que vous voulez faire, pour qui, et pour quand.', send: 'Envoyer', failed: 'Le message n’est pas parti. Il est toujours là : réessayez, ou utilisez l’adresse ci-dessus.', sent: 'Votre message est parti', answer: (email: string) => `Je réponds à ${email} sous deux jours ouvrés.`, again: 'En écrire un autre' },
} satisfies Record<Lang, unknown>
