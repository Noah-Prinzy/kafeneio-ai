# Kafeneio Ai — Brand Identity

**Version:** 2.0
**Date:** November 30, 2026
**Direction:** Attic Meander, chosen by the founder from five rendered directions. The other four were deleted.
**Status:** Final for the pilot. Assets are in [brand-assets/](brand-assets/). Preview: [brand-assets/preview.png](brand-assets/preview.png).

Every hex below is computed from its OKLCH value by [brand-assets/src/build_brand.py](brand-assets/src/build_brand.py). Every text pairing is contrast-checked in [brand-assets/tokens/contrast.md](brand-assets/tokens/contrast.md).

---

## 1. Brand Strategy

### Name
**Kafeneio Ai**
- *Kafeneio* = coffee house (Greek: καφενείο, capitals ΚΑΦΕΝΕΙΟ). *Ai* = artificial intelligence.
- Pronunciation: kaf-eh-NEH-oh eye
- Written "Kafeneio Ai" with a space and a lowercase i. Never "KafeneioAI" or "Kafeneio AI".
- Domain: not yet purchased. See [NAME_CHECK.md](NAME_CHECK.md).

### The idea

Attic black-figure pottery: black glaze on fired clay, bordered by a meander. The meander (Greek key) is one line that never breaks. A chain of custody is the same thing. The brand is Greek in its name, its letters and its line, and Ugandan in its material: terracotta is also the color of murram soil and of a ripe coffee cherry.

### Personality

| Trait | How it shows |
|-------|--------------|
| **Trustworthy** | Black and clay, plain language, numbers that line up |
| **Rooted** | A real Greek typeface from the Greek Font Society. Real Greek spelling in the logo. No imitation Greek letters. |
| **Intelligent** | "Ai" is one clay tile. No sparkles, no glow. |
| **B2B serious** | Built for a compliance manager's desk and a clerk's phone in sunlight |

### Anti-slop rules
From [design_base.md](design_base.md), "Lessons from Reels".
- No gradients, gradient text, glows, grain, glassmorphism or cream backgrounds
- No purple or blue brand color
- No sparkle icons, pulsing dots, or emoji in headings
- No pill or eyebrow above headlines, no cards inside cards, no three-icon-card rows, no colored-border cards
- No 01/02/03 section numbers, no arrows on every button, no dots between words
- No sections fading in on scroll
- Copy: no em dashes, no buzzwords, no two-word slogans, no invented statistics
- One accent color. One visual priority per screen. 4-pt spacing. 16 px or larger body text. Visible hover, focus and pressed states.

---

## 2. Logo

### 2.1 Symbol: the meander bean

A coffee bean whose crease is one unit of a Greek key.

- The **bean** is the product.
- The **crease** is the meander: one unbroken line with right-angle turns. It stands for the chain of custody from plot to container.

The key is cut out of the bean, not painted on it, so the mark works on any background. The symbol is one color. It carries no accent.

### 2.2 Wordmark: the signboard

The wordmark is a composition, not a line of type. It is built like the painted sign over a kafeneio door.

| Element | What it is |
|---------|------------|
| **ΚΑΦΕΝΕΙΟ** | The name in Greek capitals, small and widely tracked, on the top line |
| **Key line** | A single rule that starts with a right-angle hook, runs the width of the sign, and turns down at the far end to meet the tile. It repeats the geometry of the bean's crease. |
| **Kafeneio** | The Latin name, large, in GFS Didot |
| **Ai tile** | "Ai" reversed out of a square terracotta tile standing on the baseline. The only color in the logo. |

Typeface: **GFS Didot**, by the Greek Font Society, based on the Greek types the Didot family cut in Paris in 1805 for modern Greek printing. Greek and Latin come from the same design, so ΚΑΦΕΝΕΙΟ and Kafeneio belong together. All lettering is outlined in the SVG files.

| Part | On light | On dark |
|------|----------|---------|
| Bean, lettering, key line | `glaze-900` `#1B1412` | `stone-100` `#F4F1EF` |
| Ai tile | `terracotta-600` `#B9562C` | `terracotta-500` `#DD7F53` |
| Ai lettering | `stone-50` `#FCFAF8` | `glaze-950` `#110C0A` |

### 2.3 Files

| File | Use |
|------|-----|
| `logo/lockup-light.svg`, `lockup-dark.svg` | **Primary.** Bean plus signboard. Light = for light backgrounds. |
| `logo/lockup-compact-light.svg`, `lockup-compact-dark.svg` | Small sizes. No Greek line. The key line runs under the name and hooks up to the tile. |
| `logo/wordmark-light.svg`, `wordmark-dark.svg` | Signboard without the bean, where the bean is already present |
| `logo/symbol-light.svg`, `symbol-dark.svg` | Bean alone |
| `logo/symbol-mono.svg` | One color, inherits `currentColor`. Stamps, embossing, sack printing. |
| `favicon/favicon.svg` | Modern browsers |
| `favicon/favicon.ico` | 16, 32, 48 px in one file |
| `favicon/favicon-16.png`, `-32.png`, `-48.png` | Explicit sizes |
| `favicon/apple-touch-icon.png` | 180 px, square, iOS rounds it |
| `favicon/icon-192.png`, `icon-512.png` | PWA manifest |
| `favicon/icon-maskable-512.png` | PWA maskable icon, mark inside the 80% safe zone |

The app icon is a terracotta tile with a limewash-white bean. At 16 and 32 px the key is drawn heavier (`favicon-small.svg`) so the crease survives the pixel grid.

### 2.4 Lockup rules

- **Proportions** are built into the files. Do not rebuild the lockup by hand or reset the type.
- **Clear space:** the height of the capital K on all four sides.
- **Which lockup:**
  - 220 px wide or more on screen (45 mm in print): primary lockup
  - 120 to 220 px: compact lockup. The Greek line is too small to read below 220 px.
  - Under 120 px: bean alone. Minimum 16 px.
- **Backgrounds:** light variant on white, `stone-50`, `stone-100`. Dark variant on `glaze-950`, `glaze-900`. On photographs or any mid-tone, put the logo in a solid panel.
- **Never:** stretch, rotate, outline, add a shadow, recolor the bean terracotta, recolor the tile, remove the key line, set the name as plain text in another typeface, or replace Greek letters with look-alike Latin ones.

---

## 3. Color

**One accent: terracotta.** Glaze and stone are neutrals. Leaf green, crimson and ochre are status colors only. They mark the state of a plot, lot or receipt and never decorate.

### 3.1 Palette

| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| `glaze-950` | `oklch(16% 0.01 45)` | `#110C0A` | Text, app chrome, dark background |
| `glaze-900` | `oklch(20% 0.012 45)` | `#1B1412` | Logo ink, secondary button, dark card |
| `glaze-800` | `oklch(27% 0.016 45)` | `#2D2420` | Dark border, dark muted surface |
| `glaze-700` | `oklch(35% 0.02 45)` | `#443732` | Secondary hover |
| `glaze-600` | `oklch(45% 0.022 48)` | `#60524B` | |
| `glaze-500` | `oklch(56% 0.02 50)` | `#7F716A` | |
| `stone-950` | `oklch(17% 0.006 60)` | `#110F0D` | |
| `stone-900` | `oklch(22% 0.007 60)` | `#1D1A17` | |
| `stone-800` | `oklch(30% 0.008 60)` | `#312D2A` | |
| `stone-700` | `oklch(39% 0.008 60)` | `#484441` | |
| `stone-600` | `oklch(48% 0.008 60)` | `#615D59` | Muted text |
| `stone-500` | `oklch(58% 0.008 60)` | `#7E7976` | Input border |
| `stone-400` | `oklch(71% 0.007 60)` | `#A5A09D` | Muted text in dark mode |
| `stone-300` | `oklch(84% 0.006 60)` | `#CECAC7` | |
| `stone-200` | `oklch(91% 0.005 60)` | `#E4E0DE` | Border |
| `stone-100` | `oklch(96% 0.004 60)` | `#F4F1EF` | Muted surface, logo ink on dark |
| `stone-50` | `oklch(98.5% 0.003 60)` | `#FCFAF8` | App background |
| `terracotta-800` | `oklch(42% 0.11 40)` | `#7D3317` | Primary pressed |
| `terracotta-700` | `oklch(50% 0.13 40)` | `#9E4421` | Primary hover, terracotta text and links, focus ring |
| `terracotta-600` | `oklch(57% 0.14 42)` | `#B9562C` | **Primary action, Ai tile** |
| `terracotta-550` | `oklch(63% 0.138 43)` | | Primary pressed in dark mode |
| `terracotta-500` | `oklch(69% 0.13 45)` | `#DD7F53` | Primary in dark mode |
| `terracotta-300` | `oklch(85% 0.07 48)` | `#F5C1A6` | Primary hover in dark mode |
| `terracotta-100` | `oklch(95.5% 0.025 50)` | `#FFECE2` | Hover surface |
| `leaf-800` | `oklch(36% 0.08 148)` | `#1A4824` | Good badge text |
| `leaf-700` | `oklch(45% 0.11 148)` | `#1F652F` | Good |
| `leaf-500` | `oklch(64% 0.14 148)` | `#46A359` | Good in dark mode |
| `leaf-100` | `oklch(95% 0.04 148)` | `#DDF6E0` | Good badge surface |
| `crimson-800` | `oklch(38% 0.14 12)` | `#7B0F2E` | Stop badge text |
| `crimson-700` | `oklch(47% 0.18 12)` | `#A70F3F` | Destructive |
| `crimson-500` | `oklch(66% 0.17 12)` | `#E65D76` | Destructive in dark mode |
| `crimson-100` | `oklch(95% 0.024 12)` | `#FEE8EA` | Stop badge surface |
| `ochre-800` | `oklch(42% 0.08 90)` | `#5E4B0C` | Caution badge text |
| `ochre-500` | `oklch(80% 0.14 92)` | `#DEBA42` | Caution |
| `ochre-100` | `oklch(96% 0.05 95)` | `#FCF2CD` | Caution badge surface |

The full generated table, including every hex, is [brand-assets/tokens/palette.md](brand-assets/tokens/palette.md). The background is a neutral near-white with chroma 0.003. It is not cream.

### 3.2 Two decisions worth knowing

- **Terracotta buttons carry white labels.** White on `terracotta-600` is 4.7:1. Hover and pressed go darker, not lighter, so the label stays readable.
- **Error red is pulled away from terracotta.** Terracotta sits at hue 42. A normal error red sits near 25, close enough to confuse. Destructive and "stop" use a cool crimson at hue 12, and every status also has a text label and an icon, so nothing depends on telling the two apart by color.

### 3.3 Light and dark mapping

| Semantic token | Light | Dark |
|----------------|-------|------|
| `background` | `stone-50` | `glaze-950` |
| `foreground` | `glaze-950` | `stone-100` |
| `card`, `popover` | `white` | `glaze-900` |
| `primary` | `terracotta-600` | `terracotta-500` |
| `primary-foreground` | `white` | `glaze-950` |
| `primary-hover` | `terracotta-700` | `terracotta-300` |
| `primary-pressed` | `terracotta-800` | `terracotta-550` |
| `secondary` | `glaze-900` | `stone-200` |
| `secondary-foreground` | `stone-50` | `glaze-950` |
| `secondary-hover` | `glaze-700` | `white` |
| `muted` | `stone-100` | `glaze-800` |
| `muted-foreground` | `stone-600` | `stone-400` |
| `accent` (hover surface) | `terracotta-100` | `glaze-800` |
| `accent-foreground` | `glaze-900` | `stone-50` |
| `brand-text` | `terracotta-700` | `terracotta-500` |
| `destructive` | `crimson-700` | `crimson-500` |
| `success` | `leaf-700` | `leaf-500` |
| `success-subtle` / `success-on-subtle` | `leaf-100` / `leaf-800` | `leaf-800` / `leaf-100` |
| `warning-subtle` / `warning-on-subtle` | `ochre-100` / `ochre-800` | `ochre-800` / `ochre-100` |
| `danger-subtle` / `danger-on-subtle` | `crimson-100` / `crimson-800` | `crimson-800` / `crimson-100` |
| `border` | `stone-200` | `glaze-800` |
| `input` | `stone-500` | `stone-500` |
| `ring` | `terracotta-700` | `terracotta-500` |
| `chrome` (sidebar, top bar) | `glaze-950` | `glaze-950` |

All 20 checked pairings pass in both modes: body text 17:1 or better, muted text 6:1 or better, button labels 4.7:1 or better, focus ring 6:1 or better, input border 4:1 or better.

Field default is light mode. Phones are read in daylight. Dark mode is offered for HQ.

### 3.4 Status colors

Status is never shown by color alone. Every badge has a text label.

| State | Color | Used for |
|-------|-------|----------|
| Good | leaf | Plot `low_risk`, lot `eudr_segregated`, synced, SMS delivered |
| Caution | ochre | Plot `needs_review`, out-turn outside range, unsynced records |
| Stop | crimson | Plot `high_risk`, mixing refused, sync failed |
| Neutral | stone | `conventional`, `not_screened`, `ungraded` |

`conventional` is neutral, not red. Conventional coffee is ordinary coffee, not an error.

### 3.5 Usage per route

| Route | Surface | The one terracotta action | Status colors show |
|-------|---------|---------------------------|--------------------|
| `/dashboard` | `background`, white cards, `chrome` sidebar | "Review plots" when the queue is not empty | Mapping progress, lots by stream |
| `/intake` | `background`, single column | "Save receipt" | Delivery stream, unsynced count |
| `/lots` | `background`, table on white | "Issue evidence pack" | Lot stream, reconciliation flags |
| `/farmers` | `background`, list, capture screen | "Start walking" during capture, otherwise "Register farmer" | Plot risk status, GPS accuracy |
| `/planting` | `background` | "Take photo" | Severity of diagnosis |
| `/market-board` | `background`, price table in mono figures | "Raise Sell Ready" for signed-in users. None on the public page. | None |

The meander may be used once per screen at most, as a thin rule under a page title. It is not a border for cards.

---

## 4. Typography

No Inter, Roboto, Open Sans, Montserrat, Poppins, Lato, Playfair Display, Instrument Serif or Space Grotesk.

| Role | Typeface | Weights | Source | License |
|------|----------|---------|--------|---------|
| **Logo wordmark** | GFS Didot | Regular | Google Fonts (Greek Font Society) | SIL OFL 1.1 |
| **Headings and data display** | GFS Didot | Regular | Google Fonts | SIL OFL 1.1 |
| **Body and UI** | Schibsted Grotesk | 400, 500, 600 | Google Fonts | SIL OFL 1.1 |
| **Monospace for tabular figures** | Azeret Mono | 400, 500 | Google Fonts | SIL OFL 1.1 |

Three families load in the app. The logo is outlined and loads nothing.

### 4.1 Why these

- **GFS Didot** is the brand's Greek voice. It has one weight, so heading hierarchy comes from size, which keeps pages calm. Its hairlines are thin, so it is never set below 20 px and never used for body text or form labels.
- **Schibsted Grotesk** was drawn for a news publisher: dense reading at small sizes, open shapes that hold up on a cheap screen in sunlight. It does the work. Didot does the signing.
- **Azeret Mono** for price and weight columns. Zero is distinct from O, one from l.

### 4.2 Verified coverage

Checked by reading each font file's character map and feature table.

| Typeface | ŋ and Ŋ | Latin Extended-A | Greek | Tabular figures |
|----------|---------|------------------|-------|-----------------|
| GFS Didot | Yes | 127 of 128 | Full | `tnum` feature |
| Schibsted Grotesk | Yes | 127 of 128 | No (not needed in UI) | `tnum` feature |
| Azeret Mono | Yes | 126 of 128 | No | Monospaced, and `tnum` |

Luganda ŋ and Ŋ and Kiswahili are covered in all three. Rejected by the same check: Atkinson Hyperlegible (no ŋ), Hanken Grotesk, Rethink Sans, Spline Sans Mono and Martian Mono (no tabular feature), Alegreya (old-style figures by default).

GFS Didot must be self-hosted with its full character set. Do not rely on a Greek-only subset.

### 4.3 Scale and rules

| Style | Font | Size / line height | Weight |
|-------|------|--------------------|--------|
| Display (KPI number) | GFS Didot | 40 / 44 | 400 |
| H1 | GFS Didot | 32 / 40 | 400 |
| H2 | GFS Didot | 24 / 32 | 400 |
| H3 | Schibsted Grotesk | 18 / 24 | 600 |
| Body | Schibsted Grotesk | 16 / 24 | 400 |
| Label, button | Schibsted Grotesk | 16 / 24 | 500 |
| Small (never for instructions) | Schibsted Grotesk | 14 / 20 | 400 |
| Table figures | Azeret Mono | 15 / 24 | 400 |

- Body never below 16 px. 14 px is for metadata only.
- `font-variant-numeric: tabular-nums` on every price, weight, percentage and count. Right-align numeric columns.
- Line length 45 to 75 characters for prose.
- `text-wrap: balance` on headings, `pretty` on paragraphs.
- Sentence case. No all-caps labels in the UI. Capitals are reserved for ΚΑΦΕΝΕΙΟ in the logo.
- No italic serif word dropped into a headline.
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
  --font-display: var(--font-didot);
  --font-mono: var(--font-azeret);

  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 6px;
}
```

Radii are small on purpose. The brand's line turns at right angles, so controls are nearly square, not pill-shaped.

### 5.2 Components

Control height 48 px on touch screens, 40 px on desktop.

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
| **Card** | `card` bg, 1 px `border`, 6 px radius, no shadow | if clickable: `input` border | if clickable: ring | | |

Rules:
- One primary button per screen.
- Cards have a border and no shadow. Never a card inside a card.
- Badges are small rectangles with a text label, not pills with dots.
- Icons: Lucide, 20 px, 1.75 stroke, used only where they carry meaning. No sparkle or magic-wand icons for AI features. AI results are labelled "AI estimate" in words.
- Motion: under 300 ms, ease-in-out, off when `prefers-reduced-motion` is set. The intake screen, used hundreds of times a day, does not animate.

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
| GFS Didot | SIL Open Font License 1.1 | Greek Font Society, via Google Fonts |
| Schibsted Grotesk | SIL Open Font License 1.1 | Google Fonts |
| Azeret Mono | SIL Open Font License 1.1 | Google Fonts |
| Lucide icons | ISC | lucide.dev |
| Symbol and lockups | Original work for Kafeneio Ai | `brand-assets/src/build_brand.py` |

Each font's `OFL.txt` was confirmed present in the google/fonts repository. The OFL permits commercial use, embedding and outlining.

Honest note on distinctiveness: the bean and the Greek key are both widely used motifs on their own. What is specific to Kafeneio Ai is the combination: the key cut as the bean's crease, and the signboard composition with the Greek name and the Ai tile. A trademark search for the name and the mark has not been done and should be before any print spend. See [NAME_CHECK.md](NAME_CHECK.md).

---

## 8. Anti-slop self-audit

- [x] No gradients, gradient text, glows or grain
- [x] No purple or blue brand color
- [x] No glassmorphism or backdrop blur
- [x] Background is a neutral near-white, not cream
- [x] No badge or eyebrow above headlines
- [x] No cards inside cards, no colored-border cards
- [x] No sparkle icons or pulsing dots
- [x] One accent color (terracotta). Green, crimson and ochre appear only as status.
- [x] Wordmark is a composition, not plain text on a line
- [x] 4-pt spacing, one radius family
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

`<fonts_dir>` needs `gfsdidot/GFSDidot-Regular.ttf` from the google/fonts repository.
