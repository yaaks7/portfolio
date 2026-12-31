<!-- design-system:start -->
## Interface

This project uses a design system. Before you create or change anything people see, read `.design-system/SKILL.md` and follow it.

- Style: `limbe`. It is set with `data-style` on the `html` tag.
- Start a new screen from the closest file in `.design-system/patterns`.
- Components come from `@/ds` and `@/ds/<module>`. Do not edit `src/ds`. Modules here: agent, charts, code, dates, docs, effects, learning, media, organization, shop, site, social.
- No raw color, size, radius or shadow. No other component library, font or icon set.
- When you finish: `node .design-system/scripts/check.mjs`, then look at the screen at 390 and 1440 pixels, in light and dark.
<!-- design-system:end -->
