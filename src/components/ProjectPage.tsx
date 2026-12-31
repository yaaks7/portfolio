// The page of a project. Every one follows the same order: the result, what shows it, the question, how it was done, what is wrong with it, the next one.
import type { ComponentProps, ReactNode } from 'react'
import { Accordion, Badge, ButtonLink, KeyValue, List, ListItem, PageHeader } from '@/ds'
import { NextPage } from '@/ds/site'
import { nextProject, project, projectHref, type ProjectId } from '@/site'
import { Shell } from './Shell'

export function ProjectPage({ id, result, links, note, children }: {
  id: ProjectId
  /** What the project found or does, in two sentences at most. */
  result: ReactNode
  links: { href: string; label: string }[]
  note?: ReactNode
  children: ReactNode
}) {
  const next = nextProject(id)
  return (
    <Shell current="/" note={note}>
      <PageHeader size="lg" title={project(id).title} meta={project(id).stack.map((s) => <Badge key={s}>{s}</Badge>)} text={<span className="block max-w-measure">{result}</span>} actions={links.length > 0 && links.map((l) => <ButtonLink key={l.href} href={l.href} external>{l.label}</ButtonLink>)} />
      {children}
      <NextPage label="Next project" title={next.title} text={next.text} href={projectHref(next.id)} />
    </Shell>
  )
}

/** The question behind the project, with its facts beside it. */
export function Question({ title, facts, children }: { title: string; facts: ComponentProps<typeof KeyValue>['items']; children: ReactNode }) {
  return (
    <section className="mt-16 grid gap-8 sm:mt-24 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
      <div className="grid max-w-measure content-start gap-5"><h2 className="ds-title-2">{title}</h2>{children}</div>
      <KeyValue items={facts} />
    </section>
  )
}

/** One idea in words, then what shows it on the whole width. */
export function Part({ title, text, children }: { title: string; text: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-20 sm:mt-32">
      <h2 className="ds-title-2 max-w-[24em]">{title}</h2>
      <div className="mt-5 mb-10 grid max-w-measure gap-5">{text}</div>
      {children}
    </section>
  )
}

/** Short points beside their title: limits, mistakes. */
export function Points({ title, items }: { title: string; items: { title: string; text: ReactNode }[] }) {
  return (
    <section className="mt-20 grid gap-8 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
      <h2 className="ds-title-2">{title}</h2>
      <List label={title}>{items.map((i) => <ListItem key={i.title} title={i.title} text={i.text} />)}</List>
    </section>
  )
}

/** The code, the stack and the commands, for those who want them. */
export function Details({ items }: { items: ComponentProps<typeof Accordion>['items'] }) {
  return (
    <section className="mt-20 grid gap-8 sm:mt-32">
      <h2 className="ds-title-2">Under the hood</h2>
      <Accordion multiple items={items} />
    </section>
  )
}
