# Kafeneio Ai — Execution Roadmap

## Phase 1 — Uganda Beachhead (Months 1–3)

**Goal:** 30-day live pilot with 2–3 Ugandan partner organizations, 500+ farmers onboarded, first EUDR-verified container GeoJSON pack delivered.

### Team Role Alignment

| Team Member | Role | Ownership |
|-------------|------|-----------|
| **JohnPaul** | Founder | Lead exporter, dry-mill, and cooperative union partnerships in Kampala, Central Region, and Mbale/Bugisu; oversee field onboarding and pilot feedback. |
| **Noah** | Core-builder | Offline PWA & Field UX: Next.js App Router, Dexie.js offline queue, map polygon capture, `/intake`, `/planting`, `/market-board` views. |
| **Eden Kiseka** | Core-builder | Backend, PostGIS & EUDR Engine: FastAPI, PostgreSQL/PostGIS schema, Shapely GeoJSON validation, deforestation risk checks, mass-balance lot lineage. |
| **Saidi** | Core-builder | AI & Multilingual Comms Pipeline: Gemini 2.5 Flash/Pro vision & Luganda/Kiswahili prompts + Africa's Talking SMS/WhatsApp integration. |

### Week 1: Foundation
- [ ] Core database schema (PostGIS) — organizations, farmers, farm_plots, users
- [ ] FastAPI auth/OTP via Africa's Talking
- [ ] Offline-first PWA shell (Next.js + Dexie.js)
- [ ] Farmer registry & polygon mapper (`/farmers`)

### Week 2: Intake & AI Grading
- [ ] Intake logging (`/intake`) — coffee form, weights, moisture %
- [ ] Gemini Vision sample defect grading — defect %, grade assignment
- [ ] Africa's Talking instant multilingual SMS receipts (EN/LG/SW)

### Week 3: Lot Tracking, EUDR Export, Planting Hub, Market Bridge
- [ ] Mass-balance lot builder (`/lots`) — collection batch → dry mill lot → export container
- [ ] 1-click EUDR GeoJSON exporter — validated `.geojson` + chain-of-custody packs
- [ ] Dedicated `/planting` AI Hub — Plant/Cherry Doctor, Harvest Readiness Estimator, Agronomy Copilot
- [ ] Daily Price Board & "Sell Ready" pings (`/market-board`)

### Week 4: Live Field Deployment
- [ ] Deploy with 3 Ugandan pilot partners:
  - 1 Kampala/Central Robusta exporter
  - 1 Bugisu/Mbale Arabica cooperative union
  - 1 dry mill
- [ ] Onboard 500+ farmers with valid GPS/polygons
- [ ] Log 150+ `/planting` AI diagnostic/advisory sessions
- [ ] Generate first EUDR-compliant export container pack (19.2 MT)

---

## Months 2–6 (Post-Pilot Scale)

### Commercial Traction
- [ ] Convert pilot partners to paid Growth subscriptions ($499/mo + $4/MT)
- [ ] Onboard 15+ paying B2B organizations across Uganda
- [ ] Trace ≥5,000 MT of coffee
- [ ] Reach ≥$7,500 MRR

### Feature Expansion
- [ ] Dry-mill hulling out-turn analytics
- [ ] MTN MoMo / Airtel Money bulk disbursements
- [ ] Optional Bluetooth moisture-meter / digital scale integrations
- [ ] Expand to Kenya and Tanzania (Kiswahili already built in)

### Farmer Impact
- [ ] ≥40% of registered farmers receiving SMS receipts, checking daily prices, or using `/planting` AI Hub
- [ ] Measurable reduction in dry-mill moisture/defect rejections across pilot lots

---

## Success Metrics (First 6 Months KPIs)

### Month 1 (Pilot Proof)
| Metric | Target |
|--------|--------|
| Active Ugandan buying organizations | 3 |
| Smallholder plots mapped with valid GPS/polygons | ≥500 |
| Complete EUDR container GeoJSON packs | ≥1 |
| Active `/planting` AI sessions | ≥150 |

### Operational Speed & Reliability
| Metric | Target |
|--------|--------|
| Average offline intake logging time | <30 seconds |
| Offline-to-cloud sync completion rate | ≥99% |

### Months 2–6 (Commercial Traction)
| Metric | Target |
|--------|--------|
| Paying B2B organizations across Uganda | 15+ |
| MT of coffee traced | ≥5,000 |
| MRR | ≥$7,500 |
| Farmers using SMS receipts / price board / AI Hub | ≥40% of registered |

---

## Risk & Mitigation

| Risk | Mitigation |
|------|-----------|
| **Zero connectivity in rural buying centers** | Full offline-first IndexedDB storage with conflict-free UUIDv7 IDs and automatic background sync when agents reach network coverage |
| **Inaccurate farm polygons** | Enforce <10m GPS accuracy thresholds on-device; run automatic PostGIS geometry repair (`ST_MakeValid`) upon sync |
| **Feature bloat across dual engines** | Keep `/planting` strictly focused on 3 high-impact AI workflows (Plant/Cherry Doctor, Harvest Readiness Estimator, Agronomy Copilot) sharing the same Gemini Vision pipeline as intake grading |
| **Side-selling concerns from paying exporters** | Scope Market Directory to show official MAAIF indicative price bands and the farmer's linked cooperative/exporter collection centers — not unverified third-party brokers |

## Geographic Expansion (Post-Month 6)

| Phase | Region | Timeline | Focus |
|-------|--------|----------|-------|
| Phase 2 | East Africa | Months 4–9 | Kenya (wet factories), Rwanda (washing stations), Tanzania (AMCOS unions) |
| Phase 3 | Pan-Africa | Months 10–18 | Ethiopia, Côte d'Ivoire, Ghana |
| Phase 4 | Global | Months 18+ | Vietnam, Colombia, Honduras |
