# Kafeneio Ai

**Dual-Engine Coffee Supply Chain Intelligence Platform — Locked for 30-Day Pilot**

> *"Kafeneio"* = coffee house (Greek: καφενείο) · *"Ai"* = artificial intelligence

---

## What This Is

Kafeneio Ai is a B2B coffee supply chain intelligence platform built for Ugandan coffee exporters, cooperatives, washing stations, and dry mills — not just smallholder farmers. It uses a **Dual-Engine Architecture**:

- **70% Market Side (Revenue Engine):** EUDR compliance, digital intake, AI sample defect grading, dry-mill mass-balance lot segregation, plot-to-container traceability.
- **30% Planting Side (Active Module):** Dedicated `/planting` AI Hub for agronomists and field agents — disease diagnosis, harvest readiness, multilingual agronomy copilot.
- **Connecting Bridge:** Farmer price transparency board, verified buying-center directory, and "Sell Ready" harvest pings.

## Project Status

| Item | Status |
|------|--------|
| Name | **Kafeneio Ai** (locked) |
| Status | **LOCKED FOR 30-DAY PILOT** |
| Date Locked | November 30, 2026 |
| Founding Team | JohnPaul, Noah, Eden Kiseka, Saidi |
| Problem | EUDR compliance, paper receipts, margin loss (15–30%), container rejection risk |
| Architecture | Dual-Engine: Market-Side Core + Active Planting Hub + Farmer Directory Bridge |
| Geographic Rollout | Uganda (2026/27 Buying Season) → East Africa → Pan-Africa → Global |
| Development | Not started |

## Documentation

| File | Purpose |
|------|---------|
| `docs/PRODUCT_PLAN.md` | Locked product strategy, problem statement, architecture decision, team roles |
| `docs/FEATURES.md` | MVP feature set (30-day pilot scope) |
| `docs/TECH_STACK.md` | Stack fit, adjustments, AI engine allocation, route map, full DB schema |
| `docs/ROADMAP.md` | Execution roadmap, weekly milestones, KPIs, risk mitigation |
| `docs/USER_FLOWS.md` | 5 persona user journeys |
| `docs/NAME_CHECK.md` | Name availability research |
| `docs/PROJECT_STRUCTURE.md` | Repo structure & next steps |

## Quick Start (Pilot)

```
# Frontend (Next.js on Vercel)
cd apps/web
npm install
npm run dev

# Backend (FastAPI on Railway/Render — NOT Cloudflare Workers for Python C-extensions)
cd apps/api
pip install -r requirements.txt
uvicorn main:app --reload

# Estimated 1-month pilot cost: $460/month (excludes team salaries)
```

---

**Locked for 30-day pilot. From first-mile intake to EUDR-verified export container.**
