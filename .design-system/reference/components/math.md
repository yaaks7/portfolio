<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Math

Formulas.

`import { Formula } from '@/ds/math'`

## Formula

A formula written in LaTeX.

- Use it when: Lessons, exercises, explanations. With `block`, it gets its own line and scrolls sideways when it is wide.
- Not for: A plain number or a simple sum such as 2 + 2: write it as text. A whole text with formulas: use RichText.

```tsx
<p>The stake is <Formula tex="f^* = p - \frac{1-p}{b}" />, never more.</p>
<Formula block name="(1)" tex="\mathbb{E}[\log W] = p\,\log(1 + bf) + (1-p)\,\log(1-f)" />
```

```tsx
<Formula tex="\frac{1}{" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tex` required | `string` |  | LaTeX, without dollar signs. |
| `block` | `boolean` |  | On its own line, larger. |
| `name` | `string` |  | Number of the formula, to refer to it in the text. |
