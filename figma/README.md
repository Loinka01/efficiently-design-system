# Figma export

`variables.json` is exported from the Figma file **efficiently Design System** (YgpJGfmvmgaCQTvgkOYha9) with a plugin script:
collections (Primitives, Color Light/Dark, Dimension, Typography) as `{name: [type, ...valuesPerMode]}` with aliases written as `{path/to/variable}`,
text styles as `[name, family, style, size, lineHeight, letterSpacing]`, effect styles as `[name, [[x, y, blur, spread, color]...]]`.

Not exported on purpose: `color/shared/*` and `color/extra/*` raw primitives that only bind colors inside components imported 1:1 from the source libraries. No semantic token refers to `color/shared/*`.

After a change in Figma: re-export, replace `variables.json`, run `npm run tokens`, commit `tokens/` and `build/`.
