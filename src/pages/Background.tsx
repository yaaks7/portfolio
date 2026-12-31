import type { ReactNode } from 'react'
import { Link, List, ListItem, PageHeader, PHONE, Picture, useMedia } from '@/ds'
import { Shell } from '@/components/Shell'
import { CV } from '@/site'

const Out = ({ href, children }: { href: string; children: string }) => <Link href={href} external>{children}</Link>
/** The name is written beside it, so the logo stays silent. Each file is a white square: it reads the same in the dark. On a phone the text is long, so the logo stays with the title. */
const Logo = ({ of }: { of: string }) => <div className="w-12 flex-none self-start sm:self-center"><Picture src={`/img/logos/${of}.webp`} alt="" ratio="1 / 1" /></div>

export function Background() {
  return (
    <Shell current="/background">
      <PageHeader size="lg" title="Background" text="A mechanical engineering degree, a startup, and research on trading systems." />

      <Block title="Experience">
        <History label="Experience" items={[
          { logo: 'datarank', time: 'Dec 2024 to now', title: <>Co-founder and CTO, <Out href="https://datarank-homepage.vercel.app/en">DataRank</Out></>, text: 'An online assessment of how a company manages its data. It covers twelve domains and gives a grade from A to E, an action plan and a PDF report. I built the application, the API and the scoring, which follows fixed rules. AI asks follow-up questions and never changes the grade.' },
          { logo: 'cityu', time: 'Oct to Dec 2025', title: <>Research assistant, <Out href="https://www.cityu.edu.hk/">City University of Hong Kong</Out></>, text: 'Design of a system where language models improve the trading strategies of a Hong Kong brokerage, in place of a manual process. I reviewed the research on trading with several agents, co-designed the four modules and the score that weighs several goals.' },
          { logo: 'polyfinances', time: 'Jan to May 2025', title: <>Software developer, <Out href="https://www.polyfinances.ca/">PolyFinances</Out></>, text: 'A fund managed by students. I built a dashboard for the portfolio and FinXplore, its recruitment platform, in Angular, Python and Flask.' },
          { logo: 'mmprod', time: 'Sep 2024 to Feb 2025', title: <>Software developer, <Out href="https://mmprod.org/">MMPROD</Out></>, text: 'A tool that translates long PDF and Word files with MarianMT. For the first client, a book of 200 pages took less than 10 minutes.' },
          { logo: 'fenix', time: 'May to Aug 2024', title: <>Software engineer intern, <Out href="https://fxhotsauce.com/">FENIX</Out></>, text: 'I rebuilt the website of the company. After the launch, visits rose by 45% and conversion by 85%.' },
        ]} />
      </Block>

      <Block title="Studies">
        <History label="Studies" items={[
          { logo: 'cityu', time: 'Sep to Dec 2025', title: <>Exchange semester, <Out href="https://www.cityu.edu.hk/">City University of Hong Kong</Out></>, text: 'Introductory mathematical finance, derivatives and risk management, foundations of data engineering.' },
          { logo: 'polymtl', time: 'Sep 2020 to Dec 2025', title: <>Bachelor’s in mechanical engineering, <Out href="https://www.polymtl.ca/">Polytechnique Montréal</Out></>, text: 'Dean’s List. Probability and statistics, numerical modeling, linear algebra, differential equations, data structures, Python.' },
        ]} />
      </Block>

      <Block title="Certificates">
        <List label="Certificates">
          <ListItem lead={<Logo of="columbia" />} title="Financial Engineering and Risk Management" text="Columbia University, on Coursera, 2024. Pricing of options, swaps and futures, portfolio optimization, credit risk." href="https://www.coursera.org/account/accomplishments/verify/MQKHD4ZE7ZE4" arrow />
          <ListItem lead={<Logo of="stanford" />} title="Machine Learning" text="Stanford University, on Coursera, 2023. Supervised and unsupervised learning, neural networks, decision trees, reinforcement learning." href="https://www.coursera.org/account/accomplishments/specialization/3GC89C8LX3MX" arrow />
        </List>
      </Block>

      <p className="mt-20 sm:mt-32"><Link href={CV}>Read my CV</Link></p>
    </Shell>
  )
}

/** The period sits at the end of the line, or above the text on a phone, where there is no room for it. */
function History({ label, items }: { label: string; items: { logo: string; time: string; title: ReactNode; text: string }[] }) {
  const phone = useMedia(PHONE)
  return (
    <List label={label}>
      {items.map((i) => <ListItem key={i.time} lead={<Logo of={i.logo} />} title={i.title} aside={phone ? undefined : i.time} text={phone ? <><span className="block">{i.time}</span><span className="mt-2 block">{i.text}</span></> : i.text} />)}
    </List>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 grid gap-8 first-of-type:mt-6 sm:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
      <h2 className="ds-title-2">{title}</h2>
      {children}
    </section>
  )
}
