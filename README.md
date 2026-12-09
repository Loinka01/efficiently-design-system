# efficiently Design System

Design tokens and React components for the **efficiently** design system, synced with the Figma library
[efficiently Design System](https://www.figma.com/design/YgpJGfmvmgaCQTvgkOYha9) (v0.11.0).

| Layer | Where |
| --- | --- |
| Figma variables export | `figma/variables.json` |
| Tokens (W3C DTCG) | `tokens/*.json`: primitives, color.light / color.dark, dimension, typography, text-styles, elevation |
| Built tokens (Style Dictionary 5) | `build/css/tokens.css` (`:root`), `build/css/tokens.dark.css` (`[data-theme="dark"]`), `build/js`, `build/json` |
| Components | `src/components`: Button - Action, Pagination, Progress Bar, Spinner |
| Docs | Storybook: https://loinka01.github.io/efficiently-design-system/ (deployed from `main`), locally `npm run storybook` |

## Use

```css
@import '@efficiently/design-system/build/css/tokens.css';
@import '@efficiently/design-system/build/css/tokens.dark.css';

.card { background: var(--eff-surface-default); color: var(--eff-text-primary); box-shadow: var(--eff-elevation-card); border-radius: var(--eff-radius-lg); }
```

Switch theme with `data-theme="dark"` on `<html>` or any container. Light/Dark map 1:1 to the modes of the Figma Color collection.

## Naming

Figma variable path → CSS variable with the `eff` prefix: `text/primary` → `--eff-text-primary`, `color/blue/500` → `--eff-color-blue-500`,
`spacing/16` → `--eff-spacing-16`, text style `Label/Large` → `--eff-text-style-label-large` (font shorthand), effect `Elevation/Card` → `--eff-elevation-card`.
Components use semantic tokens only.

## Scripts

- `npm run tokens`: Figma export → `tokens/` → `build/`
- `npm run storybook` / `npm run build-storybook`
- `npm run typecheck`

## Components ↔ Figma

| React | Figma page | Figma props |
| --- | --- | --- |
| `Button` | Components → Button - Action | Type, Size, State, Label, Left/Right icon |
| `Pagination` | Components → Pagination (Shared) | Version V1, Page Selected, Go To Page |
| `ProgressBar` | Components → Progress Bar (Shared) | Percent, State |
| `Spinner` | Components → Spinner (Shared) | Color, Angle (animation) |

Each component page in Figma has a spec (12 blocks: usage, anatomy, properties, states, tokens, a11y, themes, changelog).
