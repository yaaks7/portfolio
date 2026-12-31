import { CopyButton, Link, List, ListItem, PageHeader } from '@/ds'
import { Shell } from '@/components/Shell'
import { CV, EMAIL, GITHUB, LINKEDIN } from '@/site'

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

export function Contact() {
  return (
    <Shell current="/contact" width="reading">
      <PageHeader size="lg" title="Write to me" text="Open to quantitative finance roles." />
      <p className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2"><Link href={`mailto:${EMAIL}`} className="ds-title-3 inline-flex min-h-11 items-center">{EMAIL}</Link><CopyButton value={EMAIL} /></p>
      <List label="Other ways to find me">
        <ListItem title="LinkedIn" text={bare(LINKEDIN)} href={LINKEDIN} arrow />
        <ListItem title="GitHub" text={bare(GITHUB)} href={GITHUB} arrow />
        <ListItem title="CV" text="PDF" href={CV} arrow />
      </List>
    </Shell>
  )
}
