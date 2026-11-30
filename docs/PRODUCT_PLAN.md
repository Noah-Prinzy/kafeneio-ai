# Kafeneio Ai — Product Plan

## Positioning Statement

**For Ugandan coffee exporters, cooperatives, washing stations, and dry mills** who lose 15–30% of their margin and face EU market lockout due to paper-based intake, disconnected field tools, and unbroken traceability — **Kafeneio Ai** is a **Dual-Engine Coffee Supply Chain Intelligence Platform** that combines market-side EUDR compliance and lot traceability with an active in-app AI planting hub for agronomists and field agents.

Unlike farmer-only apps that struggle to monetize, Kafeneio Ai targets the paying economic buyer (exporters and cooperatives) while giving farmers free tools that create supply-side lock-in.

## Vision

Every coffee export container leaving Uganda carries a validated, GPS/polygon-verified EUDR Due Diligence Statement, with unbroken chain-of-custody from farm receipt to export container — and every farmer in the supply shed gets fair weights, instant SMS receipts, and AI-powered crop health support.

## Founding Team & Role Alignment

| Name | Role | Responsibility |
|------|------|---------------|
| **JohnPaul** | Founder | Lead exporter, dry-mill, and cooperative union partnerships in Kampala, Central Region, and Mbale/Bugisu; oversee field onboarding and pilot feedback. |
| **Noah** | Core-builder | Offline PWA & Field UX ownership: Next.js App Router, Dexie.js offline queue, map polygon capture, `/intake`, `/planting`, `/market-board` views. |
| **Eden Kiseka** | Core-builder | Backend, PostGIS & EUDR Engine: FastAPI, PostgreSQL/PostGIS schema, Shapely GeoJSON validation, deforestation risk checks, mass-balance lot lineage. |
| **Saidi** | Core-builder | AI & Multilingual Comms Pipeline: Gemini 2.5 Flash/Pro vision & Luganda/Kiswahili prompts + Africa's Talking SMS/WhatsApp integration. |

## Status

**LOCKED FOR 30-DAY PILOT** — Date Locked: November 30, 2026

## The Locked-In Problem

Ugandan coffee exporters, cooperatives, and washing stations lose **15–30% of their margin** — and risk full EU market lockout — because they rely on:

- Paper receipts that can be manipulated
- Disconnected field tools that don't talk to each other
- No unified digital intake across thousands of smallholders
- No lot segregation at the dry mill
- No active pre-harvest agronomic support
- No transparent buying-station coordination

The result: they cannot prevent pest/disease cherry damage on the farm, stop moisture/defect downgrades at the dry mill, or generate unbroken, GPS/polygon-verified EUDR Due Diligence Statements (DDS) per export container.

**EUDR Enforcement Timeline:**
- Large/medium EU operators: **December 30, 2026**
- Micro/small EU operators: **June 30, 2027**
- Over 60% of Uganda's coffee is exported to Europe
- Mixing even 5% unmapped coffee into a 19.2-ton container renders the entire shipment non-compliant

## Strategic Architecture: Dual-Engine Decision

Rather than choosing market side or planting side exclusively — or building an unmonetizable farmer-only tool — Kafeneio Ai uses a **Dual-Engine Architecture**:

| Engine | Focus | What It Solves | Who Pays |
|--------|-------|---------------|----------|
| **Primary (70%)** | Market Side | First-mile intake accuracy, AI sample defect grading, dry-mill mass-balance lot segregation, automated EUDR plot-to-container compliance | Exporters, cooperative unions, washing stations |
| **Secondary (30%)** | Planting Side | Pre-harvest crop loss from CLR, CBD, BCTB; premature green-cherry picking; poor drying practices | Subsidized by exporter/coop subscription |
| **Bridge** | Farmer Directory | Daily MAAIF indicative farmgate prices, verified collection center locator, "Sell Ready" harvest ping | Free (ecosystem access) |

## How the Platform Serves Both Audiences

### For Low-Scale Smallholder Farmers (Free Access)
- **Fair Weights & Instant Receipts:** Automated SMS receipts in Luganda, Kiswahili, or English immediately upon weighing — eliminates paper manipulation and hidden deductions
- **Price & Buyer Clarity:** Daily indicative farmgate price boards and verified local collection center schedules protect farmers from middleman price distortion
- **Active Crop Doctor:** Free AI leaf/berry disease scanning and localized agronomy advice protect yield and help farmers earn quality premiums

### For Higher-Ups — Exporters, Cooperative Unions & Mill Managers (Paid B2B)
- **1-Click EUDR Export Compliance:** Automated GPS/polygon aggregation, post-December 31, 2020 deforestation risk checks, and validated `.geojson` + chain-of-custody packs per export container
- **Margin Protection:** AI bean/cherry defect grading at intake and strict mass-balance lot tracking prevent wet or defective batches from ruining dry-mill out-turns
- **Supply-Shed Visibility:** Real-time dashboards tracking field-agent buying volumes, upcoming harvest readiness forecasts, and pest outbreak heatmaps across their farmer network

## Success Metrics (30-Day Pilot / First 6 Months)

### Month 1 (Pilot Proof)
- 3 active Ugandan buying organizations
- ≥500 smallholder plots mapped with valid GPS/polygons
- ≥1 complete EUDR container GeoJSON pack generated
- ≥150 active `/planting` AI diagnostic/advisory sessions

### Operational Speed & Reliability
- <30 seconds average offline intake logging time
- ≥99% offline-to-cloud sync completion rate

### Months 2–6 (Commercial Traction)
- 15+ paying B2B organizations across Uganda
- ≥5,000 MT of coffee traced
- ≥$7,500 MRR
- ≥40% of registered farmers receiving SMS receipts, checking daily prices, or using the `/planting` AI Hub
- Measurable reduction in dry-mill moisture/defect rejections across pilot lots

## Geographic Expansion Roadmap

| Phase | Region | Timeline | Focus |
|-------|--------|----------|-------|
| Phase 1 | Uganda | Months 1–3 | Beachhead: 3 pilot partners, 500+ farms, first EUDR container |
| Phase 2 | East Africa | Months 4–9 | Kenya (wet factories), Rwanda (washing stations), Tanzania (AMCOS unions) |
| Phase 3 | Pan-Africa | Months 10–18 | Ethiopia, Côte d'Ivoire, Ghana |
| Phase 4 | Global | Months 18+ | Vietnam, Colombia, Honduras |

## Out of Scope for MVP

- Open speculative farmer-to-buyer marketplace (causes side-selling, alienates paying exporters)
- Payment escrow (Phase 2+)
- Physical logistics/warehousing (Phase 3+)
- Consumer retail app (Phase 4+)
