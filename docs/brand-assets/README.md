# Kafeneio Ai brand assets

Rules for using these files are in [../BRAND_IDENTITY.md](../BRAND_IDENTITY.md).

```
logo/
  lockup-light.svg            primary lockup for light backgrounds
  lockup-dark.svg             primary lockup for dark backgrounds
  lockup-stacked-light.svg    stacked lockup, light backgrounds
  lockup-stacked-dark.svg     stacked lockup, dark backgrounds
  symbol-light.svg            symbol alone, light backgrounds
  symbol-dark.svg             symbol alone, dark backgrounds
  symbol-mono.svg             one color, uses currentColor
  wordmark-light.svg          wordmark alone
  wordmark-dark.svg
favicon/
  favicon.svg                 modern browsers
  favicon.ico                 16, 32 and 48 px
  favicon-16.png, -32.png, -48.png
  apple-touch-icon.png        180 px
  icon-192.png, icon-512.png  PWA manifest
  icon-maskable-512.png       PWA maskable
  favicon-small.svg, icon-square.svg, icon-maskable.svg   sources for the PNGs
tokens/
  tokens.css                  CSS custom properties, light and dark
  colors.json                 palette and semantic mapping
  palette.md                  OKLCH and hex table
  contrast.md                 WCAG contrast report
src/
  build_brand.py              generates tokens, logos and favicon SVGs
  outline.py                  converts text to SVG outlines
  rasterize.mjs               SVG to PNG and ICO
```

"Light" and "dark" name the background the file is for.

Text in the logo files is outlined. No font needs to be installed to display them.

HTML head:

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
```
