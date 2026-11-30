# Kafeneio Ai — Brand Identity

**Version:** 1.0 (Draft)  
**Date:** November 30, 2026  
**Status:** Draft for review — not yet applied to code

---

## 1. Brand Strategy

### Name
**Kafeneio Ai**
- *Kafeneio* = coffee house / café (Greek: καφενείο)
- *Ai* = artificial intelligence
- Pronunciation: kaf-eh-NEH-oh eye
- Domain: `kafeneioai.com` (to be purchased)

### Positioning
A B2B coffee supply chain intelligence platform for Ugandan coffee exporters, cooperatives, washing stations, and dry mills. Dual-engine architecture: 70% market-side revenue (EUDR compliance, intake, lot traceability), 30% planting-side active AI hub (agronomy, disease diagnosis, harvest readiness).

### Brand Personality
| Trait | Expression |
|-------|-----------|
| **Trustworthy** | Dark, grounded palette; enterprise-grade clarity; no hype |
| **Authentic** | Coffee-rooted colors; Ugandan soil and cherry references; no generic tech gradients |
| **Intelligent** | Clean typography; AI signal subtle (not sparkle icons or gradient text) |
| **African** | Earth tones from Ugandan soil and coffee cherries; not safari clichés |
| **B2B Serious** | Built for exporters and mill managers, not consumers |

### What to Avoid (Anti-Slop, per reel-lessons)
- ❌ Purple/blue gradients, gradient text, radial glows, grain, cream backgrounds
- ❌ Badge or pill above headlines; eyebrows on every heading
- ❌ Cards in cards, three icon cards in a row, colored-border cards, glass everywhere
- ❌ Numbered 01/02/03 sections; dots between words; arrows on every button; sparkle icons; pulsing status dots; emoji in headings
- ❌ Copy with em dashes, buzzwords, "quiet"/"real", two-word slogans, made-up stats
- ✅ One accent colour, 4-pt spacing, one visual priority per screen, consistent radius, 16 px+ body, benefits before features, specific copy, visible hover/focus/pressed states

---

## 2. Color Palette (OKLCH, per design terms)

All colors defined in OKLCH for perceptually uniform scaling. Tailwind-compatible hex fallbacks provided.

### Primary — Coffee Earth (Ugandan soil, roasted beans)
| Role | OKLCH | Hex | Usage |
|------|-------|-----|-------|
| Primary 900 | oklch(22% 0.04 35) | `#1F1712` | Header, footer, primary text on dark |
| Primary 700 | oklch(35% 0.07 40) | `#5D4037` | Primary buttons, active states |
| Primary 500 | oklch(48% 0.09 45) | `#8D6E63` | Secondary UI elements |
| Primary 100 | oklch(94% 0.03 35) | `#EFEBE9` | Subtle backgrounds, dividers |

### Secondary — Coffee Cherry Green (growth, fresh harvest, Uganda)
| Role | OKLCH | Hex | Usage |
|------|-------|-----|-------|
| Secondary 900 | oklch(25% 0.08 130) | `#1B5E20` | Success states, "compliant" badges |
| Secondary 600 | oklch(45% 0.12 135) | `#4CAF50` | Active harvest, go/ready states |
| Secondary 100 | oklch(95% 0.04 130) | `#E8F5E9` | Light backgrounds for secondary sections |

### Accent — Roasted Amber (premium, roast, value, AI signal)
| Role | OKLCH | Hex | Usage |
|------|-------|-----|-------|
| Accent 700 | oklch(60% 0.14 55) | `#F57C00` | Primary CTA buttons, "Ai" highlight, active focus rings |
| Accent 500 | oklch(70% 0.16 60) | `#FF9800` | Hover states, selected indicators |
| Accent 100 | oklch(96% 0.06 55) | `#FFF3E0` | Subtle accent backgrounds |

### Neutral — Slate (tech, enterprise trust, text)
| Role | OKLCH | Hex | Usage |
|------|-------|-----|-------|
| Neutral 950 | oklch(15% 0.01 0) | `#0F172A` | Dark mode backgrounds, body text |
| Neutral 800 | oklch(30% 0.01 0) | `#334155` | Secondary text, borders |
| Neutral 600 | oklch(55% 0.01 0) | `#64748B` | Muted text, placeholder |
| Neutral 100 | oklch(97% 0.01 0) | `#F8FAFC` | Light mode backgrounds |
| Neutral 50 | oklch(99% 0.01 0) | `#FFFFFF` | White, cards, surfaces |

### Semantic (Status)
| Role | OKLCH | Hex | Meaning |
|------|-------|-----|---------|
| Success | oklch(45% 0.12 135) | `#4CAF50` | EUDR compliant, grade A |
| Warning | oklch(70% 0.13 70) | `#FBC02D` | Flagged, re-dry |
| Error | oklch(55% 0.18 25) | `#C62828` | Non-compliant, reject |

---

## 3. Typography (Rare, Distinctive — No Common App Fonts)

**No Inter, Roboto, Open Sans, Montserrat, Poppins, Lato, or Playfair Display.** These are overused in SaaS and look generated. Kafeneio Ai uses fonts rarely seen in business applications.

### Primary Body Font — Sans-Serif (Rare)

| Font | Source | Why It's Rare | Best For |
|------|--------|---------------|----------|
| **Plus Jakarta Sans** | Google Fonts | Clean, neutral geometric; seen in <2% of SaaS apps | Body text, UI labels, navigation |
| **Urbanist** | Google Fonts | Distinctive geometric sans; uncommon in enterprise tools | Headings, section titles, dashboard data |
| **Sora** | Google Fonts | Geometric with soft corners; rare in B2B apps | Large display numbers, hero text |
| **Manrope** | Google Fonts | Humanist geometric; uncommon outside design portfolios | Body, long-form agronomy advice |

**Recommended: Plus Jakarta Sans** for body/UI, **Urbanist** for headings and data display.

### Brand Display Font — Serif (Rare, Logo Only)

| Font | Source | Why It's Rare | Best For |
|------|--------|---------------|----------|
| **Alegreya** | Google Fonts | Beautiful, highly readable serif; almost never used in corporate apps | Logo wordmark, hero headlines |
| **Trocchi** | Google Fonts | Elegant, distinctive serif with personality | Logo wordmark, premium headings |
| **Prata** | Google Fonts | High-contrast fashion serif; premium, rare in agri-tech | Logo wordmark, export compliance docs |

**Recommended: Alegreya** for the logo wordmark — it carries coffee-house heritage without looking like a generic café brand.

### Monospace (Prices, Weights, MT Totals)

| Font | Source | Why It's Rare |
|------|--------|---------------|
| **Space Mono** | Google Fonts | Distinctive geometric mono; rare outside dev tools |
| **JetBrains Mono** | Google Fonts | Known in dev circles, almost never in business apps |

**Recommended: Space Mono** for tabular price figures, weights, and container totals where monospace alignment matters.

### Typographic Rules
- Body: 16 px minimum, line height 1.5–1.6
- Line length: 45–75 characters for readable blocks
- Tabular numbers (`font-variant-numeric: tabular-nums`) for all prices, weights, MT counts — **critical for coffee pricing columns**
- `text-wrap: pretty` to fix widows
- One visual priority per screen; benefits before features
- No em dashes, no buzzwords, no made-up stats in copy

### Language Support Check
Before finalizing any font, verify it includes:
- **ŋ / Ŋ (eng)** — used in Luganda
- Full Latin Extended-A coverage — for Luganda and Kiswahili diacritics
- Tabular numerals — all recommended fonts above include these


### Typographic Rules
- Body: 16 px minimum, line height 1.5–1.6
- Line length: 45–75 characters for readable blocks
- Tabular numbers (`font-variant-numeric: tabular-nums`) for all prices, weights, MT counts
- `text-wrap: pretty` to fix widows
- One visual priority per screen; benefits before features
- No em dashes, no buzzwords, no made-up stats in copy

---

## 4. Logo System

### 4.1 Wordmark
**"Kafeneio Ai"**
- **Kafeneio:** Inter 600 (semi-bold), Neutral 900 (`#1F1712`)
- **Ai:** Inter 700 (bold), Accent 700 (`#F57C00`) — the "Ai" is the AI signal, colored but not gradient
- Letter-spacing: -0.02em (tight but legible)
- No tagline under the wordmark in the primary lockup

### 4.2 Symbol / Icon Mark
**Concept: Coffee Bean + Circuit Node**

A single coffee bean outline where the center crease doubles as a circuit trace / node connection. This visually merges:
- Coffee origin (bean)
- AI / technology (circuit node)
- Traceability (connected line)

**Variants:**
1. **Full symbol + wordmark** — Primary lockup for dashboard, landing page, docs
2. **Symbol only** — Favicon, app icon, mobile PWA icon, notification avatar
3. **Wordmark only** — Secondary use where symbol is already present (e.g., footer)

### 4.3 Lockup Rules
- Clear space: 1× the height of the "K" character around the entire lockup
- Minimum size: 24 px (symbol), 120 px (full lockup width)
- Never stretch, recolor arbitrarily, or add drop shadows
- On dark backgrounds: wordmark in Neutral 50 (`#FFFFFF`), "Ai" in Accent 500 (`#FF9800`)
- On light backgrounds: wordmark in Neutral 900 (`#1F1712`), "Ai" in Accent 700 (`#F57C00`)

### 4.4 Favicon Set
- 16×16, 32×32, 48×48 PNG + SVG
- Apple touch icon 180×180
- Symbol only (bean + node), Accent 700 on Neutral 950

---

## 5. Application to App Routes

| Route | Primary Color Usage | Visual Priority |
|-------|-------------------|-----------------|
| `/dashboard` | Neutral 950 bg, Primary 700 for active nav, Accent 700 for CTAs | EUDR compliance status, lot readiness |
| `/intake` | Secondary 600 for "ready to weigh", Accent 700 for "scan sample" | AI sample grading result |
| `/lots` | Primary 700 for lot lineage, Success green for compliant lots | Mass-balance traceability chain |
| `/farmers` | Secondary 900 for mapped plots, Neutral 600 for unmapped | GPS polygon visualization |
| `/planting` | Secondary 600 for healthy, Warning amber for disease detected | AI diagnosis severity |
| `/market-board` | Neutral 800 for price board, Accent 500 for "Sell Ready" button | Daily farmgate prices |

---

## 6. Component-Level Guidance (shadcn/ui baseline)

Per design-sources: use shadcn defaults as baseline, then recolor and re-space to these tokens. Never ship registry defaults as-is.

| Component | Token | Value |
|-----------|-------|-------|
| Button (primary) | bg | Accent 700 (`#F57C00`) |
| Button (primary) hover | bg | Accent 500 (`#FF9800`) |
| Button (secondary) | bg | Primary 700 (`#5D4037`) |
| Button (ghost) | bg | Neutral 100 (`#F8FAFC`) |
| Input / Select | border | Neutral 800 (`#334155`) |
| Input focus ring | ring | Accent 700 (`#F57C00`) |
| Card | bg | Neutral 50 (`#FFFFFF`) |
| Card border | border | Neutral 200 (`#E2E8F0`) |
| Badge (compliant) | bg | Secondary 100 (`#E8F5E9`) |
| Badge (compliant) text | text | Secondary 900 (`#1B5E20`) |
| Badge (flagged) | bg | Warning 100 (`#FEF9C3`) |
| Badge (flagged) text | text | Warning 900 (`#713F12`) |

---

## 7. Asset Licensing & Credits

Record all external assets in `CREDITS.md`:
- **Inter font:** SIL Open Font License (via Fontsource/Bunny Fonts)
- **Playfair Display/Lora:** SIL Open Font License (verify source)
- **Lucide icons:** ISC License (default shadcn icon library)
- **Photos (if any):** Unsplash/Pexels — record photographer and URL

---

## 8. Immediate Next Steps

1. **Purchase domain:** `kafeneioai.com`
2. **Create logo files:** SVG symbol + wordmark (dark + light variants)
3. **Create favicon set:** 16/32/48 PNG + SVG + Apple touch icon
4. **Define Tailwind config:** Add OKLCH-based color scale to `tailwind.config.ts`
5. **Create `docs/BRAND_IDENTITY.md`** — this file
6. **Apply to shadcn/ui components** before building any route

---

## 9. Anti-Slop Self-Audit (Pre-Application)

Before applying this brand to any file, check:

- [ ] No purple/blue gradients
- [ ] No gradient text
- [ ] No radial glows or grain textures
- [ ] No cream backgrounds (`#FDFDFD` off-white is acceptable, cream is not)
- [ ] No badge/eyebrow spam above headlines
- [ ] No cards-in-cards
- [ ] No sparkle icons or pulsing status dots
- [ ] One accent color (Amber) only
- [ ] 4-pt spacing system throughout
- [ ] 16 px+ body text
- [ ] Tabular numbers for all prices/weights/MT figures
- [ ] Visible hover/focus/pressed states on all interactive elements
