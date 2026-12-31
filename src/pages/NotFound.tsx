import { ButtonLink, Placeholder } from '@/ds'
import { Shell } from '@/components/Shell'

export function NotFound() {
  return (
    <Shell width="form">
      <Placeholder page kind="empty" title="Page not found" action={<ButtonLink href="/">See the projects</ButtonLink>}>Nothing lives at this address. It may have moved when the site changed.</Placeholder>
    </Shell>
  )
}
