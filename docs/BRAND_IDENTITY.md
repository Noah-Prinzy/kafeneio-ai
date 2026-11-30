# Kafeneio Ai — Brand Identity

**Version:** 2.0 (direction A, provisional)
**Date:** November 30, 2026
**Status:** Awaiting the founder's choice among five directions in [brand-assets/options/](brand-assets/options/options.png). This document specifies direction A (Roast & Node) in full. If another direction is chosen, sections 2 to 4 are rebuilt for it with the same method. Assets are in [brand-assets/](brand-assets/).

Version 1.0 was a draft with open choices and two contradictions (the wordmark was specified in Inter, which the same document banned, and the OKLCH values did not match their hex values). This version closes them. Every hex below is computed from its OKLCH value by [brand-assets/src/build_brand.py](brand-assets/src/build_brand.py), and every text pairing is contrast-checked in [brand-assets/tokens/contrast.md](brand-assets/tokens/contrast.md).

---

## 1. Brand Strategy

### Name
**Kafeneio Ai**
- *Kafeneio* = coffee house (Greek: καφενείο). *Ai* = artificial intelligence.
- Pronunciation: kaf-eh-NEH-oh eye
- Written "Kafeneio Ai" with a space and a lowercase i. Never "KafeneioAI" or "Kafeneio AI".
- Domain: not yet purchased. See [NAME_CHECK.md](NAME_CHECK.md).

### Personality

| Trait | How it shows |
|-------|--------------|
| **Trustworthy** | Dark roast chrome, plain language, numbers that line up |
| **Rooted** | Colors taken from soil, roasted beans and coffee cherries. No safari clichés. |
| **Intelligent** | AI is one amber node in the mark and one amber action per screen. No sparkles. |
| **B2B serious** | Built for a compliance manager's desk and a clerk's phone in sunlight |

### Anti-slop rules
- No gradients of any kind, no gradient text, no glows, no grain, no glassmorphism, no cream backgrounds
- No purple or blue brand color
- No sparkle icons, no pulsing dots, no emoji in headings
- No pill or eyebrow above headlines, no cards inside cards, no three-icon-card rows
- No 01/02/03 section numbers, no arrows on every button
- Copy: no em dashes, no buzzwords, no two-word slogans, no invented statistics
- One accent color. One visual priority per screen. 4-pt spacing. 16 px or larger body text. Visible hover, focus and pressed states.

---

## 2. Logo

### 2.1 Symbol: bean and node

A coffee bean whose centre crease is a trace line carrying a single node.

- The **bean** is the product.
- The **crease** is the chain of custody running through it.
- The **node** is one mapped plot on that chain. It is also the "Ai": the only amber element in the mark.

Geometrically it is a point on a line, which is exactly what the product stores: a plot on a lot's lineage. The crease and the ring around the node are cut out of the bean, not painted on, so the mark works on any background.

The bean is always neutral (dark on light, light on dark). The node is always amber.

### 2.2 Wordmark

| Part | Typeface | Weight | Color on light | Color on dark |
|------|----------|--------|----------------|---------------|
| **Kafeneio** | Besley | SemiBold 600 | `earth-900` `#26160E` | `slate-50` `#F9FAFC` |
| **Ai** | Besley | Bold 700 | `amber-800` `#88470D` | `amber-500` `#EF9D32` |

- Tracking: -0.012 em. Space between the words: 0.24 em.
- "Ai" is one step heavier so the lighter color carries the same visual weight.
- "Ai" on light backgrounds uses the deep amber because the bright amber fails text contrast on white (see section 3).
- Besley is a Clarendon. Clarendons are the letters of trade marks, ledgers and stencilled coffee sacks, which is the register a supply-chain brand wants. It is rare in software.
- The wordmark is outlined in the SVG files. No font is needed to display it.

### 2.3 Files

| File | Use |
|------|-----|
| `logo/lockup-light.svg`, `lockup-dark.svg` | Primary horizontal lockup. Light = for light backgrounds. |
| `logo/lockup-stacked-light.svg`, `lockup-stacked-dark.svg` | Square spaces, document covers |
| `logo/symbol-light.svg`, `symbol-dark.svg` | Symbol alone |
| `logo/symbol-mono.svg` | One color, inherits `currentColor`. Stamps, fax, embossing. |
| `logo/wordmark-light.svg`, `wordmark-dark.svg` | Where the symbol is already present |
| `favicon/favicon.svg` | Modern browsers |
| `favicon/favicon.ico` | 16, 32, 48 px in one file |
| `favicon/favicon-16.png`, `-32.png`, `-48.png` | Explicit sizes |
| `favicon/apple-touch-icon.png` | 180 px, square, iOS rounds it |
| `favicon/icon-192.png`, `icon-512.png` | PWA manifest |
| `favicon/icon-maskable-512.png` | PWA maskable icon, mark inside the 80% safe zone |

At 16 and 32 px the favicon uses a heavier crease and a larger node (`favicon-small.svg`) so the mark survives the pixel grid.

### 2.4 Lockup rules

- **Proportions:** symbol height is 1.6 × the cap height of "K". The gap between symbol and wordmark is 0.5 × cap height. Both are built into the files. Do not rebuild the lockup by hand.
- **Clear space:** 1 × cap height of "K" on all four sides.
- **Minimum size:** horizontal lockup 120 px wide on screen, 25 mm in print. Symbol alone 16 px.
- **Backgrounds:** light variant on white, `slate-50`, `slate-100`, `earth-100`. Dark variant on `earth-950`, `earth-900`, `slate-950`, `slate-900`. On photographs or any mid-tone, put the logo in a solid panel.
- **Never:** stretch, rotate, outline, add a shadow, recolor the bean amber, recolor the node, put a tagline inside the lockup, or set the name in another typeface.

---

## 3. Color

Four sources: Ugandan coffee earth (soil and roasted bean), coffee cherry (green on the branch, red when ripe), roasted amber, and enterprise slate.

**One accent: amber.** Earth and slate are neutrals. Leaf green, cherry red and ochre are status colors only. They mark the state of a plot, lot or receipt and never decorate.

### 3.1 Palette

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `earth-950` | `oklch(17% 0.02 50)` | `#170D08` | App chrome, icon tile |
| `earth-900` | `oklch(22% 0.03 50)` | `#26160E` | Wordmark ink |
| `earth-800` | `oklch(29% 0.04 50)` | `#3B2519` | Secondary button |
| `earth-700` | `oklch(37% 0.05 50)` | `#553827` | Secondary hover, secondary in dark mode |
| `earth-600` | `oklch(46% 0.055 52)` | `#714F3B` | |
| `earth-500` | `oklch(56% 0.05 55)` | `#8C6D58` | |
| `earth-300` | `oklch(80% 0.03 60)` | `#CDBAAB` | |
| `earth-200` | `oklch(89% 0.018 62)` | `#E4D8CF` | |
| `earth-100` | `oklch(95% 0.01 65)` | `#F3EDE8` | Print backgrounds only |
| `slate-950` | `oklch(17% 0.015 255)` | `#0B1016` | Text, dark background |
| `slate-900` | `oklch(22% 0.02 255)` | `#141B24` | Dark card |
| `slate-800` | `oklch(30% 0.025 255)` | `#252F3A` | Dark border, dark muted |
| `slate-700` | `oklch(39% 0.025 255)` | `#3C4653` | |
| `slate-600` | `oklch(48% 0.025 255)` | `#545F6C` | Muted text |
| `slate-500` | `oklch(58% 0.022 255)` | `#727B88` | Input border |
| `slate-400` | `oklch(71% 0.018 255)` | `#9AA2AD` | Muted text in dark mode |
| `slate-300` | `oklch(84% 0.012 255)` | `#C5CBD2` | |
| `slate-200` | `oklch(91% 0.008 255)` | `#DEE2E7` | Border |
| `slate-100` | `oklch(96% 0.005 255)` | `#EFF2F5` | Muted surface |
| `slate-50` | `oklch(98.5% 0.003 255)` | `#F9FAFC` | App background |
| `amber-800` | `oklch(47% 0.11 55)` | `#88470D` | Amber text and links on light |
| `amber-700` | `oklch(56% 0.13 58)` | `#AB5E0C` | Focus ring on light |
| `amber-650` | `oklch(63% 0.145 60)` | `#C7700B` | Primary pressed |
| `amber-600` | `oklch(68% 0.15 62)` | `#D88018` | **Primary action** |
| `amber-500` | `oklch(76% 0.15 68)` | `#EF9D32` | Primary hover, primary in dark mode |
| `amber-300` | `oklch(87% 0.09 75)` | `#F7CC91` | |
| `amber-100` | `oklch(96% 0.033 78)` | `#FEF0DA` | Hover surface |
| `leaf-800` | `oklch(36% 0.08 148)` | `#1A4824` | Success badge text |
| `leaf-700` | `oklch(45% 0.11 148)` | `#1F652F` | Success |
| `leaf-500` | `oklch(62% 0.14 148)` | `#3F9C53` | Success in dark mode |
| `leaf-100` | `oklch(95% 0.04 148)` | `#DDF6E0` | Success badge surface |
| `cherry-800` | `oklch(40% 0.13 25)` | `#7F2021` | Danger badge text |
| `cherry-700` | `oklch(50% 0.17 25)` | `#B02A2D` | Destructive |
| `cherry-500` | `oklch(64% 0.18 25)` | `#E55551` | Destructive in dark mode |
| `cherry-100` | `oklch(95% 0.024 25)` | `#FEE9E6` | Danger badge surface |
| `ochre-800` | `oklch(42% 0.08 85)` | `#61490C` | Caution badge text |
| `ochre-500` | `oklch(80% 0.14 90)` | `#E1B942` | Caution |
| `ochre-100` | `oklch(96% 0.05 95)` | `#FCF2CD` | Caution badge surface |

Where a hex needed slightly less chroma than first specified to fit sRGB, the OKLCH shown is the value actually used.

### 3.2 Why amber buttons have dark labels

White text on `amber-600` has a contrast ratio near 3:1, which fails for button labels. The primary button therefore uses `earth-950` text on amber (6.4:1). Amber as *text* on a light surface uses `amber-800` (6.8:1). Bright amber is never used for small text on white.

### 3.3 Light and dark mapping

| Semantic token | Light | Dark |
|----------------|-------|------|
| `background` | `slate-50` | `slate-950` |
| `foreground` | `slate-950` | `slate-100` |
| `card`, `popover` | `white` | `slate-900` |
| `primary` | `amber-600` | `amber-500` |
| `primary-foreground` | `earth-950` | `earth-950` |
| `primary-hover` | `amber-500` | `amber-300` |
| `primary-pressed` | `amber-650` | `amber-600` |
| `secondary` | `earth-800` | `earth-700` |
| `secondary-foreground` | `slate-50` | `slate-50` |
| `secondary-hover` | `earth-700` | `earth-600` |
| `muted` | `slate-100` | `slate-800` |
| `muted-foreground` | `slate-600` | `slate-400` |
| `accent` (hover surface) | `amber-100` | `earth-800` |
| `accent-foreground` | `earth-900` | `slate-50` |
| `brand-text` | `amber-800` | `amber-500` |
| `destructive` | `cherry-700` | `cherry-500` |
| `success` | `leaf-700` | `leaf-500` |
| `success-subtle` / `success-on-subtle` | `leaf-100` / `leaf-800` | `leaf-800` / `leaf-100` |
| `warning-subtle` / `warning-on-subtle` | `ochre-100` / `ochre-800` | `ochre-800` / `ochre-100` |
| `danger-subtle` / `danger-on-subtle` | `cherry-100` / `cherry-800` | `cherry-800` / `cherry-100` |
| `border` | `slate-200` | `slate-800` |
| `input` | `slate-500` | `slate-500` |
| `ring` | `amber-700` | `amber-500` |
| `chrome` (sidebar, top bar) | `earth-950` | `earth-950` |

All 20 checked pairings pass in both modes: body text 17:1 or better, muted text 6:1 or better, focus ring 4.6:1 or better, input border 4:1 or better.

Field default: light mode. Phones are read in daylight, where a light background with dark text is more legible. Dark mode is offered for HQ.

### 3.4 Status colors and what they mean

Status is never shown by color alone. Every badge has a text label.

| State | Color | Used for |
|-------|-------|----------|
| Good | leaf | Plot `low_risk`, lot `eudr_segregated`, synced, SMS delivered |
| Caution | ochre | Plot `needs_review`, out-turn outside range, unsynced records |
| Stop | cherry | Plot `high_risk`, mixing refused, sync failed |
| Neutral | slate | `conventional`, `not_screened`, `ungraded` |

`conventional` is neutral, not red. Conventional coffee is ordinary coffee, not an error.

### 3.5 Usage per route

| Route | Surface | The one amber action | Status colors show |
|-------|---------|----------------------|--------------------|
| `/dashboard` | `background`, white cards, `chrome` sidebar | "Review plots" when the queue is not empty | Mapping progress, lots by stream |
| `/intake` | `background`, single column | "Save receipt" | Delivery stream (segregated or conventional), unsynced count |
| `/lots` | `background`, table on white | "Issue evidence pack" | Lot stream, reconciliation flags |
| `/farmers` | `background`, list, capture screen | "Start walking" during capture, otherwise "Register farmer" | Plot risk status, GPS accuracy |
| `/planting` | `background` | "Take photo" | Severity of diagnosis |
| `/market-board` | `background`, price table in mono figures | "Raise Sell Ready" for signed-in users. None on the public page. | None |

---

## 4. Typography

No Inter, Roboto, Open Sans, Montserrat, Poppins, Lato or Playfair Display.

| Role | Typeface | Weights | Source | License |
|------|----------|---------|--------|---------|
| **Body and UI** | Schibsted Grotesk | 400, 500, 600 | Google Fonts | SIL OFL 1.1 |
| **Headings and data display** | Besley | 500, 600 | Google Fonts | SIL OFL 1.1 |
| **Logo wordmark** | Besley | 600, 700 | Google Fonts | SIL OFL 1.1 |
| **Monospace for tabular figures** | Azeret Mono | 400, 500 | Google Fonts | SIL OFL 1.1 |

Three families load in the app. The wordmark is outlined and loads nothing.

### 4.1 Why these

- **Schibsted Grotesk** was drawn for a Nordic news publisher: built for dense reading at small sizes, with open shapes that hold up on a cheap screen in sunlight. Rare in SaaS.
- **Besley** for headings and large numbers ties every screen to the wordmark. Its lining figures are sturdy, so a KPI such as "19,200 kg" reads like a ledger entry.
- **Azeret Mono** for price and weight columns. Its figures are wide and unambiguous: zero is distinct from O, and one from l.

### 4.2 Verified coverage

Checked by reading each font file's character map and feature table, not from specimen pages.

| Typeface | ŋ and Ŋ | Latin Extended-A | Tabular figures |
|----------|---------|------------------|-----------------|
| Schibsted Grotesk | Yes | 127 of 128 | `tnum` feature |
| Besley | Yes | 128 of 128 | `tnum` feature |
| Azeret Mono | Yes | 126 of 128 | Monospaced, and `tnum` |

Luganda ŋ and Ŋ and Kiswahili are fully covered. Candidates rejected by the same check: Atkinson Hyperlegible Next and Mono (no ŋ), Hanken Grotesk, Rethink Sans, Spline Sans Mono and Martian Mono (no tabular feature), Alegreya (old-style figures by default, wrong for data).

Load the `latin` and `latin-ext` subsets. ŋ is in `latin-ext`.

### 4.3 Scale and rules

| Style | Font | Size / line height | Weight |
|-------|------|--------------------|--------|
| Display (KPI number) | Besley | 36 / 40 | 600 |
| H1 | Besley | 28 / 36 | 600 |
| H2 | Besley | 22 / 28 | 600 |
| H3 | Schibsted Grotesk | 18 / 24 | 600 |
| Body | Schibsted Grotesk | 16 / 24 | 400 |
| Label, button | Schibsted Grotesk | 16 / 24 | 500 |
| Small (never for instructions) | Schibsted Grotesk | 14 / 20 | 400 |
| Table figures | Azeret Mono | 15 / 24 | 400 |

- Body never below 16 px. 14 px is for metadata only.
- `font-variant-numeric: tabular-nums` on every price, weight, percentage and count. Right-align numeric columns.
- Line length 45 to 75 characters for prose.
- `text-wrap: balance` on headings, `pretty` on paragraphs.
- Sentence case everywhere. No all-caps labels.
- Units are written with a space: `48.0 kg`, `UGX 79,200`, `12.5 %`.

---

## 5. Application to shadcn/ui

Tailwind 4 keeps tokens in CSS, so the "Tailwind config" is the `@theme` block in `apps/web/src/app/globals.css`. The generated source of truth is [brand-assets/tokens/tokens.css](brand-assets/tokens/tokens.css).

### 5.1 Token mapping

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  /* brand additions */
  --color-success: var(--success);
  --color-brand-text: var(--brand-text);
  --color-chrome: var(--chrome);

  --font-sans: var(--font-schibsted);
  --font-display: var(--font-besley);
  --font-mono: var(--font-azeret);

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
}
```

Utilities then read as `bg-primary text-primary-foreground`, `border-input`, `ring-ring`, `font-display`.

### 5.2 Components

One radius for controls (8 px), one for cards (12 px). Control height 48 px on touch screens, 40 px on desktop.

| Component | Default | Hover | Focus-visible | Pressed | Disabled |
|-----------|---------|-------|---------------|---------|----------|
| **Button, primary** | `primary` bg, `primary-foreground` text | `primary-hover` bg | 2 px `ring` with 2 px offset | `primary-pressed` bg, moves down 1 px | 50% opacity, no pointer |
| **Button, secondary** | `secondary` bg, `secondary-foreground` text | `secondary-hover` bg | same ring | moves down 1 px | 50% opacity |
| **Button, outline** | `card` bg, `input` border, `foreground` text | `accent` bg | same ring | `muted` bg | 50% opacity |
| **Button, ghost** | transparent, `foreground` text | `accent` bg | same ring | `muted` bg | 50% opacity |
| **Button, destructive** | `destructive` bg, `destructive-foreground` text | 90% opacity | same ring | moves down 1 px | 50% opacity |
| **Input** | `card` bg, 1 px `input` border, 16 px text | `foreground` border | 2 px `ring`, border `ring` | n/a | `muted` bg |
| **Input, invalid** | `destructive` border, message below in `destructive` with an icon | | | | |
| **Select** | as Input, with a chevron | as Input | as Input | list opens on `popover` | `muted` bg |
| **Select option** | `popover-foreground` | `accent` bg | `accent` bg | check mark on selected | |
| **Badge, good** | `success-subtle` bg, `success-on-subtle` text | | | | |
| **Badge, caution** | `warning-subtle` bg, `warning-on-subtle` text | | | | |
| **Badge, stop** | `danger-subtle` bg, `danger-on-subtle` text | | | | |
| **Badge, neutral** | `muted` bg, `muted-foreground` text | | | | |
| **Card** | `card` bg, 1 px `border`, 12 px radius, no shadow | if clickable: `input` border | if clickable: ring | | |

Rules:
- One primary button per screen.
- Cards have a border and no shadow. Never a card inside a card.
- Badges are rectangles with 4 px radius and a text label, not pills with dots.
- Icons: Lucide, 20 px, 1.75 stroke. No sparkle or magic-wand icons for AI features. AI results are labelled "AI estimate" in words.

### 5.3 Spacing

4-pt grid. Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64. Page padding 16 px on phones, 32 px on desktop. Touch targets at least 48 × 48 px.

---

## 6. Voice

- Say what the screen does. "Save receipt", not "Submit".
- Say what happened and what to do. "Not sent yet. It will send when you have network."
- Name AI plainly. "AI estimate: about 6 % defects. Your grade is the record."
- Never claim compliance. The product provides evidence. "Low risk on screening", not "EUDR compliant".

---

## 7. Licenses and credits

| Asset | License | Source |
|-------|---------|--------|
| Schibsted Grotesk | SIL Open Font License 1.1 | Google Fonts |
| Besley | SIL Open Font License 1.1 | Google Fonts |
| Azeret Mono | SIL Open Font License 1.1 | Google Fonts |
| Lucide icons | ISC | lucide.dev |
| Logo symbol and lockups | Original work for Kafeneio Ai | `brand-assets/src/build_brand.py` |

Each font's `OFL.txt` was confirmed present in the google/fonts repository. The OFL permits commercial use, embedding and outlining. The wordmark is an original arrangement of outlined Besley glyphs, which the license allows. A trademark search for the name and mark has not been done. See [NAME_CHECK.md](NAME_CHECK.md).

Resources used from [design_base.md](design_base.md): Google Fonts and Fontsource (type), Lucide (icons), shadcn/ui and Radix UI (component baseline), Realtime Colors and UI Colors (palette method). Gradient, glass, 3D and animated-background tools in that list were deliberately not used.

---

## 8. Anti-slop self-audit

Checked against the built app shell and the asset files.

- [x] No gradients, gradient text, glows or grain
- [x] No purple or blue brand color
- [x] No glassmorphism or backdrop blur
- [x] Background is a neutral near-white (`slate-50`), not cream
- [x] No badge or eyebrow above headlines
- [x] No cards inside cards
- [x] No sparkle icons or pulsing dots
- [x] One accent color (amber). Green, red and ochre appear only as status.
- [x] 4-pt spacing
- [x] Body text 16 px or larger
- [x] Tabular figures on prices, weights and counts
- [x] Visible hover, focus and pressed states on every control
- [x] All text pairings pass WCAG AA in both modes

## 9. Rebuilding the assets

```
pip install fonttools uharfbuzz
python docs/brand-assets/src/build_brand.py <fonts_dir> docs/brand-assets
npm i sharp && node docs/brand-assets/src/rasterize.mjs docs/brand-assets
```

`<fonts_dir>` needs `besley/Besley[wght].ttf` from the google/fonts repository.
