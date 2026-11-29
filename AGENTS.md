# UI kit: rules for every AI tool and person

`@maniatramco/ui-kit` is the shared look of Maniatramco web apps. Apps wear it; they do not restyle it.

## Layout

| Path | Holds |
| --- | --- |
| `src/styles/theme.css` | Every colour, shadow, radius, spacing step and type size, in the light and dark themes. The only file that may name a colour |
| `src/styles/base.css`, `page.css` | Base styles and the `ui-*` page classes |
| `src/components/ui/` | Components, one file each, on Base UI with Tailwind classes that use the tokens |
| `src/page/` | Page patterns: PageHeader, PageState, Panel, Status, Progress, Metric, ConfirmDialog |
| `src/theme/`, `src/app/`, `src/lib/` | Theme provider and boot script, app helpers, `cn` |
| `tokens.json` | Generated from `theme.css` (`npm run tokens`); never edit by hand |
| `gallery/` | The component gallery in both themes |
| `scripts/` | `check-kit.mjs` (the rules below), token generation |
| `tests/` | Vitest: contrast of every text pair, patterns, components |

## Rules

1. **Neutral names only.** No product or company names (`check-kit.mjs` refuses them). An app's own words go in the app.
2. **Colours only in `theme.css`.** Everything else uses `var(--token)` or a token utility (`bg-card`). Tints use
   `color-mix(in srgb, var(--token) N%, transparent)` or Tailwind's `/N` opacity.
3. **No `!important`.**
4. **Contrast.** A new text/ground token pair goes into `tests/contrast.test.ts` and must reach 4.5:1 in both themes.
5. **Every component**: `data-slot`, a `className` that wins over the defaults (through `cn`), keyboard use and a
   visible focus ring, `prefers-reduced-motion` respected, touch targets at least 32px (36px default).
6. **Source, not a build.** The package ships `src/` as TypeScript; apps compile it. Keep imports relative inside `src`.
7. **Versioning.** Bump `package.json` and add a `CHANGELOG.md` entry in the same PR. Run `npm run tokens` if tokens
   changed. Merging to `main` publishes the new version and tags it `v<version>`. Never move or reuse a tag.

## Before you say a change is done

`npm run check`, `npm run typecheck`, `npm test`, `npm run gallery:build`, and look at the gallery in both themes at
desktop and phone width. Report what ran and what did not.
