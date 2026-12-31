import { Showcase } from './showcase'

export type TerminalLine = {
  text: string
  /** command: what people type, with a $ before it. quiet: what they can skip. mark: the answer, one line. Its words say it too: "broke the build". */
  as?: 'command' | 'quiet' | 'mark'
}

/**
 * What a command line tool shows, in a window.
 * @use A tool without a screen: its place in a portfolio, on the page of a product. A real session, cut to the lines that matter, ten at most.
 * @avoid Code people read or copy: use CodeBlock. The result of an exercise: use RunResult.
 * @example
 * <Terminal title="sift" label="sift finds the test that fails one time out of ten" lines={[
 *   { text: 'sift tests/', as: 'command' }, { text: 'login      40 runs, 40 passed', as: 'quiet' }, { text: 'checkout   40 runs, 36 passed', as: 'mark' }, { text: 'search     40 runs, 40 passed', as: 'quiet' }, { text: 'checkout is not stable' },
 * ]} />
 */
export function Terminal({ title, label, lines, lang = 'en', caption }: {
  /** In the bar: the name of the tool. */
  title: string
  /** What the session shows, in one sentence. */
  label: string
  /** Forty letters a line at most, so that a phone shows them whole. */
  lines: TerminalLine[]
  /** The language of the tool, which is often not the one of the page. */
  lang?: string
  /** Under the window: "Example, with invented packages." */
  caption?: string
}) {
  return (
    <Showcase live title={title} label={label} caption={caption}>
      <pre className="ds-terminal ds-code" tabIndex={0} lang={lang}>{lines.map((l, i) => <span key={i} data-as={l.as}>{l.text || ' '}</span>)}</pre>
    </Showcase>
  )
}
