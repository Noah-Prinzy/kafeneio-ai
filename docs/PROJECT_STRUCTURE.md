# Kafeneio Ai — Project Structure

```
Kafeneio-Ai/
├── README.md                      # Project overview & quick start
├── docs/                          # All documentation
│   ├── PRODUCT_PLAN.md            # Locked product strategy & Dual-Engine architecture
│   ├── FEATURES.md                # MVP feature specifications (30-day pilot)
│   ├── TECH_STACK.md              # Stack fit, AI engine allocation, route map, full DB schema
│   ├── ROADMAP.md                 # Execution roadmap, weekly milestones, KPIs, risk mitigation
│   ├── USER_FLOWS.md              # 5 persona user journeys
│   ├── NAME_CHECK.md              # Name availability research
│   └── PROJECT_STRUCTURE.md       # This file
├── apps/                          # Application code (to be built)
│   ├── web/                       # Next.js frontend (PWA, on Vercel)
│   │   ├── app/
│   │   │   ├── dashboard/         # Exporter/Coop HQ Command Center
│   │   │   ├── intake/            # Offline First-Mile Buying & AI Sample Grading
│   │   │   ├── lots/              # Dry Mill Mass-Balance & EUDR Export
│   │   │   ├── farmers/           # Farmer Registry & PostGIS Polygon Mapper
│   │   │   ├── planting/          # Dedicated AI Planting Hub
│   │   │   └── market-board/      # Price Board, Buying Centers & Sell-Ready Ping
│   │   └── components/            # shadcn/ui components
│   ├── api/                       # FastAPI backend (Python, on Railway/Render)
│   │   ├── app/
│   │   │   ├── routers/           # Route handlers for each module
│   │   │   ├── models/            # SQLAlchemy models (matching locked schema)
│   │   │   ├── services/          # AI, SMS, EUDR, sync services
│   │   │   └── db/                # Database connection & migrations
│   │   └── main.py
│   └── mobile/                    # Future: React Native or Flutter (Phase 3+)
├── infra/                         # Infrastructure as code (to be built)
│   ├── database/                  # SQL migrations (PostgreSQL + PostGIS)
│   └── deployment/                # Vercel + Railway/Render config
└── data/                          # Coffee knowledge base (to be built)
    ├── varieties/                 # Coffee variety data (SL14, SL28, Bugisu, Robusta)
    ├── diseases/                  # Disease diagnosis rules (CLR, CBD, BCTB)
    ├── processing/                # Processing method guides
    └── prices/                    # Historical MAAIF price data
```

## Stack Notes (Locked)

- **Frontend:** Next.js 14+ on Vercel (App Router, Tailwind, shadcn/ui)
- **Backend:** FastAPI on Railway or Render (Docker) — NOT Cloudflare Workers
  - Reason: Cloudflare Workers cannot run Python C-extensions (Shapely, GeoPandas, PyProj) needed for EUDR polygon validation
- **Database:** PostgreSQL + PostGIS (Managed)
- **Offline:** Dexie.js (IndexedDB) + Background Sync Queue on `/intake` and `/planting`
- **AI:** Gemini 2.5 Flash (vision), Gemini 2.5 Pro (multilingual reasoning), Claude Sonnet (legacy ledger ingestion)
- **SMS/WhatsApp:** Africa's Talking
- **Maps:** Mapbox / satellite tiles
- **Storage:** Cloudflare R2

## Next Steps

1. **Verify domain & trademark** — kafeneio.ai, kafeneio.co.ug, URSB trademark search
2. **Initialize repo** — Create monorepo with `apps/web` and `apps/api`
3. **Set up database** — PostgreSQL + PostGIS with the locked schema (8 tables: organizations, farmers, farm_plots, intake_receipts, coffee_lots, lot_lineage, planting_ai_sessions, collection_centers, sell_ready_pings, users, price_board)
4. **Build MVP** — Start with Phase 1: Week 1 foundation → Week 4 live field deployment
5. **Beta test** — 30-day pilot with 2–3 Ugandan partner organizations
6. **Convert to paid** — Growth plan ($499/mo + $4/MT) upon first EUDR-verified container

## Contact

Project: Kafeneio Ai
Founding Team: JohnPaul, Noah, Eden Kiseka, Saidi
Focus: Dual-Engine Coffee Supply Chain Intelligence (Market Side + Planting Side)
Geographic scope: Uganda → East Africa → Pan-Africa → Global
Status: LOCKED FOR 30-DAY PILOT (November 30, 2026)
