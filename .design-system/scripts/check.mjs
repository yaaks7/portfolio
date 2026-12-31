#!/usr/bin/env node
// Finds what leaves the design system in the code of a project. node .design-system/scripts/check.mjs [file or folder …]
// A line that has to break a rule ends with: ds-ok, then the reason.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
const root = process.cwd(), record = existsSync('.design-system/installed.json') ? JSON.parse(readFileSync('.design-system/installed.json', 'utf8')) : { library: 'src/ds', modules: null }
const SKIP = /(^|\/)(node_modules|dist|build|out|coverage|\.[^/]+)(\/|$)/, inside = (f) => { const r = relative(root, resolve(f)); return r === record.library || r.startsWith(`${record.library}/`) }
const walk = (p) => (inside(p) || (relative(root, resolve(p)) && SKIP.test(relative(root, resolve(p)))) ? [] : statSync(p).isDirectory() ? readdirSync(p).flatMap((n) => walk(join(p, n))) : /\.(tsx|jsx|ts|js|css|html)$/.test(p) && !/\.(config|test|spec|d)\.\w+$/.test(p) ? [p] : [])
const targets = process.argv.slice(2), files = (targets.length ? targets : ['.']).flatMap(walk), found = []

const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white'
const RULES = [
  [/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?![\w-])/i, 'a raw color', 'Use a token: text-fg, bg-surface, var(--ds-accent)', (l, m) => !/href=|url\(|&#|\bid=|to=/.test(l.slice(Math.max(0, m.index - 12), m.index))],
  [/\b(?:rgba?|hsla?|oklch|oklab)\(/, 'a raw color', 'Use a token'],
  [new RegExp(`\\b(?:text|bg|border|ring|fill|stroke|from|to|via|outline|divide|decoration|shadow|accent|caret|placeholder)-(?:${PALETTE})(?:-\\d{2,3})?(?:/\\d+)?\\b`), 'a color of Tailwind', 'These classes do nothing here. Use text-muted, bg-surface, border-line'],
  [/\bdark:(?=[\w\[!-])/, 'dark:', 'The tokens change with the mode. Remove it'],
  [/\btext-(?:xs|sm|base|lg|[2-9]?xl)\b/, 'a size of Tailwind', 'Use ds-small, ds-body, ds-title-1 to ds-title-4, ds-figure'],
  [/\btext-\[(?!var|color)[\d.]+(?:px|rem|em)\]|\bfont-size\s*:\s*[\d.]+(?:px|rem)|\bfontSize\s*:/, 'a type size by hand', 'Use a type class'],
  [/\brounded(?:-[trbl]{1,2})?-(?:xs|sm|md|lg|[2-4]?xl|full|\[)|\bborder-radius\s*:\s*(?!0|inherit|var)|\bborderRadius\s*:/, 'a radius by hand', 'Use rounded-control, rounded-field, rounded-panel, rounded-tag'],
  [/\bshadow-(?:2xs|xs|sm|md|lg|[2-3]?xl|inner|\[)|\b(?:box-shadow|text-shadow)\s*:\s*(?!none|var)|\bboxShadow\s*:/, 'a shadow by hand', 'Only what floats has one: shadow-float'],
  [/\bbg-(?:gradient|linear|radial|conic)|\b(?:linear|radial|conic)-gradient\(/, 'a gradient', 'The matter is the only effect. Remove it'],
  [/\bbackdrop-(?:blur|filter)|\bblur-(?:sm|md|lg|[2-3]?xl|\[)|\bfilter\s*:\s*blur/, 'a blur', 'No glass, no glow. Use bg-raised'],
  [/\bfont-(?:sans|serif|bold|black|extrabold|light|thin)\b|\bfont-family\s*:\s*(?!var|inherit)|\bfontFamily\s*:/, 'a font by hand', 'The type classes carry the font. To stress a word: font-medium'],
  [/\buppercase\b|text-transform\s*:\s*uppercase/, 'capitals', 'Sentence case everywhere'],
  [/\bz-(?:\d+|\[)|\bz-index\s*:\s*\d/, 'a z-index by hand', 'Use the layers: --ds-z-sticky, menu, dialog, toast, tip'],
  [/\bhover:(?:-?translate|scale|shadow)|\banimate-(?:bounce|pulse|ping)\b/, 'a decorative motion', 'Remove it'],
  [/<(?:button|select|textarea|table|dialog)\b|<input\b(?!.*type=["'](?:hidden|file))/, 'a raw element', 'Use the component: Button, Select, TextArea, DataTable, Dialog, TextField'],
  [/from\s+['"](?:@radix-ui|@headlessui|@mui|@chakra-ui|antd|react-icons|@heroicons|@phosphor-icons|recharts|chart\.js|framer-motion|motion|react-hot-toast|sonner)/, 'another library', 'The system has it. If something is missing, read .design-system/reference/uncovered-cases.md'],
]
// Takes out what sits in the attributes of a tag, so that <Card foot={<b/>} /> reads as one closed tag.
const bare = (s) => { let out = '', deep = 0; for (let i = 0; i < s.length; i++) { if (s[i] === '{' && (deep || s[i - 1] === '=')) deep++; if (!deep) out += s[i]; if (s[i] === '}' && deep) deep-- } return out }
const STAY = /<(?:Scene|VoiceRing)\b|<LineChart\b[^>]*\bsignature\b|<Voice\b/g, BIG = /<AgentFace\b[^>]*size=\{(\d+)\}/g
for (const f of files) {
  const text = readFileSync(f, 'utf8'), lines = text.split('\n'), name = relative(root, resolve(f)), add = (line, what, how) => found.push({ name, line, what, how })
  let note = false
  lines.forEach((l, i) => {
    if (/\/\*/.test(l) && !/\*\//.test(l)) note = true
    const skip = note || /^\s*(?:\/\/|\*|\{?\/\*)/.test(l) || /ds-ok/.test(l); if (/\*\//.test(l)) note = false
    if (skip) return
    for (const [re, what, how, only] of RULES) { const m = re.exec(l); if (m && (!only || only(l, m))) add(i + 1, `${what}: ${m[0].trim()}`, how) }
    const mod = /from\s+['"]@\/ds\/([a-z]+)['"]/.exec(l)?.[1]
    if (mod && record.modules && !record.modules.includes(mod)) add(i + 1, `the module ${mod} is not installed`, `Run the install script with --add=${mod}`)
  })
  if (/\.(tsx|jsx)$/.test(f)) {
    const flat = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, ''), stay = (flat.match(STAY) ?? []).length + [...flat.matchAll(BIG)].filter((m) => +m[1] >= 200).length, frames = (flat.match(/<Frame\b/g) ?? []).length
    if (stay > 1) add(1, `${stay} effects that stay in one file`, 'One per screen. Fine only if they never show together')
    if (frames > 1) add(1, `${frames} frames in one file`, 'One per screen. Fine only if they never show together')
    let deep = 0
    for (const [tag] of bare(flat).matchAll(/<\/?(?:Card|Frame)\b[^>]*>/g)) { if (tag.startsWith('</Card')) deep--; else if (!tag.startsWith('</')) { if (deep > 0) { add(1, 'a box inside a card', 'Never a box in a box'); break } if (tag.startsWith('<Card') && !tag.endsWith('/>')) deep++ } }
  }
}
if (!found.length) { console.log(`Nothing leaves the system in ${files.length} files.`); process.exit(0) }
for (const name of new Set(found.map((x) => x.name))) { console.log(name); for (const x of found.filter((y) => y.name === name)) console.log(`  ${x.line}  ${x.what}\n      ${x.how}`) }
console.log(`\n${found.length} to look at in ${files.length} files.`)
process.exit(1)
