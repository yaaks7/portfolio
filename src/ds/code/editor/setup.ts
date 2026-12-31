import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language'
import { Compartment, EditorState, type Extension } from '@codemirror/state'
import { drawSelection, EditorView, highlightActiveLine, keymap, lineNumbers, placeholder as hint } from '@codemirror/view'
import { colors, LANGUAGES, languageOf } from '../highlight'

export type Settings = { lang?: string; readOnly: boolean; numbers: boolean; wrap: boolean; placeholder?: string; attributes: Record<string, string> }
export type Handle = { set: (settings: Settings) => void; write: (code: string) => void; focus: () => void; destroy: () => void }

/** CodeMirror writes its styles in the page by itself, above our layers. Its look goes through its own theme, with our tokens. */
const look = EditorView.theme({
  '&': { maxHeight: 'var(--max)', background: 'transparent', color: 'var(--ds-code-fg)' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { overflow: 'auto', fontFamily: 'inherit', lineHeight: 'inherit' },
  '.cm-content': { minHeight: 'calc(var(--lines) * 1.7em + 28px)', padding: '14px 0', caretColor: 'var(--ds-code-fg)' },
  '.cm-line': { padding: '0 20px 0 14px' },
  '.cm-gutters': { background: 'var(--ds-code-bg)', color: 'var(--ds-code-muted)', border: '0' },
  '.cm-lineNumbers .cm-gutterElement': { minWidth: 'calc(3ch + 14px)', padding: '0 0 0 14px' },
  // Out of the window the editor does not measure its lines, and the numbers are too close in a picture of the whole page. The first child only holds the width.
  '.cm-lineNumbers .cm-gutterElement:not(:first-child)': { minHeight: '1.7em' },
  '.cm-activeLine': { background: 'transparent' },
  '&.cm-focused .cm-activeLine': { background: 'color-mix(in srgb, var(--ds-code-fg) 6%, transparent)' },
  '.cm-cursor': { borderLeft: '1.5px solid var(--ds-code-fg)' },
  '.cm-placeholder': { color: 'var(--ds-code-muted)' },
  '.cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground': { background: 'color-mix(in srgb, var(--ds-code-key) 26%, transparent)' },
  '&.cm-focused .cm-matchingBracket': { background: 'transparent', outline: '1px solid var(--ds-code-muted)' },
}, { dark: true })

/** Loaded with the first editor of the page, never with a CodeBlock. */
export function createEditor(parent: HTMLElement, code: string, first: Settings, on: { change: (code: string) => void; run: () => boolean }): Handle {
  const parts = new Compartment(), language = new Compartment()
  let lang: string | undefined, silent = false, live = true
  const extras = (s: Settings): Extension[] => [
    EditorState.readOnly.of(s.readOnly), EditorView.contentAttributes.of(s.attributes),
    s.readOnly ? [] : highlightActiveLine(), s.numbers ? lineNumbers() : [], s.wrap ? EditorView.lineWrapping : [], s.placeholder ? hint(s.placeholder) : [],
  ]
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: code,
      extensions: [
        // Before the usual keys, where Mod and Enter adds a line.
        keymap.of([{ key: 'Mod-Enter', run: on.run }]),
        look, history(), drawSelection(), indentOnInput(), bracketMatching(), closeBrackets(), syntaxHighlighting(colors), language.of([]), parts.of(extras(first)),
        // Tab indents. Escape, then Tab, leaves the editor: CodeMirror does it by itself.
        keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        EditorView.updateListener.of((u) => { if (u.docChanged && !silent) on.change(u.state.doc.toString()) }),
      ],
    }),
  })
  const speak = async (name?: string) => {
    if (name === lang) return
    lang = name
    const key = languageOf(name), support = key && await LANGUAGES[key]()
    if (live && lang === name) view.dispatch({ effects: language.reconfigure([support ?? [], indentUnit.of(key === 'python' || key === 'cpp' ? '    ' : '  ')]) })
  }
  void speak(first.lang).catch(() => {})
  return {
    set: (s) => { view.dispatch({ effects: parts.reconfigure(extras(s)) }); void speak(s.lang).catch(() => {}) },
    write: (next) => { if (next === view.state.doc.toString()) return; silent = true; view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: next } }); silent = false },
    focus: () => view.focus(),
    destroy: () => { live = false; view.destroy() },
  }
}
