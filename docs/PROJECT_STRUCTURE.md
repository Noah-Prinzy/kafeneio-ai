# Mwanyi Ai — Project Structure

**Version 1.1.** Amended after the loophole review (T10 in [LOOPHOLE_ANALYSIS.md](LOOPHOLE_ANALYSIS.md)).

```
kafeneio-ai/
├── README.md
├── package.json                   # root scripts that delegate to each app
├── docker-compose.yml             # local PostGIS + Redis + API
├── .env.example
├── .github/
│   ├── workflows/ci.yml           # lint, type-check, test for web and api
│   └── CODEOWNERS                 # mirrors the team split
├── docs/
│   ├── PRODUCT_PLAN.md
│   ├── FEATURES.md
│   ├── TECH_STACK.md
│   ├── ROADMAP.md
│   ├── USER_FLOWS.md
│   ├── LOOPHOLE_ANALYSIS.md       # review that produced v1.1 of the docs
│   ├── SUMMARY_REPORT.md          # findings, fixes, brand decisions, build status
│   ├── NAME_CHECK.md
│   ├── BRAND_IDENTITY.md
│   ├── PROJECT_STRUCTURE.md       # this file
│   ├── design_base.md
│   └── brand-assets/              # logo SVGs, favicons, color tokens, build script
├── apps/
│   ├── web/                       # Next.js PWA (Vercel)              owner: Noah
│   │   ├── public/                # icons, logos, sw.js (service worker)
│   │   └── src/
│   │       ├── app/
│   │       │   ├── (app)/         # signed-in routes, role navigation
│   │       │   │   ├── dashboard/
│   │       │   │   ├── intake/
│   │       │   │   ├── lots/
│   │       │   │   ├── farmers/
│   │       │   │   ├── planting/
│   │       │   │   └── admin/
│   │       │   ├── market-board/  # public
│   │       │   ├── login/
│   │       │   └── globals.css    # brand tokens (Tailwind 4 @theme)
│   │       ├── components/
│   │       │   ├── ui/            # shadcn-style primitives on brand tokens
│   │       │   └── ...            # feature components
│   │       └── lib/
│   │           ├── db.ts          # Dexie schema and outbox
│   │           ├── sync.ts        # push, pull, retry
│   │           ├── api.ts         # typed client
│   │           ├── geo.ts         # GPS averaging, area, polygon checks
│   │           └── i18n/          # UI strings per language
│   └── api/                       # FastAPI (Railway/Render, Docker)  owner: Eden, Saidi
│       ├── Dockerfile
│       ├── pyproject.toml
│       ├── alembic.ini
│       ├── migrations/            # the only schema source
│       ├── app/
│       │   ├── main.py
│       │   ├── config.py
│       │   ├── db.py              # engine, session, tenant context
│       │   ├── models.py          # SQLAlchemy models
│       │   ├── schemas.py         # Pydantic request and response models
│       │   ├── security.py        # OTP, JWT, roles, encryption
│       │   ├── routers/           # auth, sync, farmers, intake, lots, planting, market, admin
│       │   └── services/          # owner: Eden → geo, screening, lots, eudr_pack
│       │                          # owner: Saidi → ai, sms, templates
│       └── tests/
└── data/                          # agronomy knowledge base and message templates
    ├── templates/                 # SMS templates per language, with review status
    ├── diseases/                  # CLR, CBD, BCTB reference notes
    └── approved_products/         # per-partner approved chemical lists
```

Changes from v1.0:
- `infra/database` removed. Migrations live only in `apps/api/migrations`.
- `apps/mobile` removed until a native app is a real plan.
- API contract: FastAPI publishes OpenAPI. Generating the web client's types from it (`gen:api`) is not built yet; the web app maps the wire format by hand in `src/lib/sync.ts`.
- CI and CODEOWNERS added so three builders can work in parallel.

## Ownership (CODEOWNERS)

| Path | Owner |
|------|-------|
| `apps/web/` | Noah |
| `apps/api/app/services/geo.py`, `screening.py`, `lots.py`, `eudr_pack.py`, `apps/api/migrations/` | Eden |
| `apps/api/app/services/ai.py`, `sms.py`, `templates.py`, `data/` | Saidi |
| `docs/` | JohnPaul plus one builder |

## Stack Notes

- **Frontend:** Next.js 16 on Vercel (App Router, Tailwind 4, shadcn-style components, hand-written service worker)
- **Backend:** FastAPI on Railway or Render (Docker). Not Cloudflare Workers, which cannot load Shapely and PyProj.
- **Database:** PostgreSQL + PostGIS, managed, with point-in-time recovery and row-level security
- **Offline:** Dexie.js with a sync outbox on `/farmers`, `/intake` and `/planting`
- **AI:** Gemini vision and text models set by environment variable. Claude for ledger ingestion (P2).
- **SMS:** Africa's Talking behind a provider interface
- **Maps:** canvas trace for capture. MapLibre GL + PMTiles for review.
- **Storage:** Cloudflare R2, private

## Database

The schema has the 11 locked tables (organizations, users, farmers, farm_plots, intake_receipts, coffee_lots, lot_lineage, planting_ai_sessions, collection_centers, sell_ready_pings, price_board) and 6 supporting tables added in v1.1 (consent_records, plot_deforestation_checks, eudr_evidence_packs, message_templates, sms_messages, audit_log).

## Local development

```
# database and cache
docker compose up -d db redis

# API
cd apps/api
python -m venv .venv && .venv/Scripts/activate     # or source .venv/bin/activate
pip install -e ".[dev]"
alembic upgrade head
uvicorn app.main:app --reload

# web
cd apps/web && npm install
npm run dev                       
```

## Next Steps

1. Day 1 non-code items in [ROADMAP.md](ROADMAP.md): sender ID, data-protection registration, partner agreements, translators
2. Domain and trademark checks in [NAME_CHECK.md](NAME_CHECK.md)
3. Provision managed PostGIS and deploy the API and web app
4. Week 1 field release of the plot mapper

## Contact

Project: Mwanyi Ai
Founding Team: JohnPaul, Noah, Eden Kiseka, Saidi
Status: LOCKED FOR 30-DAY PILOT (November 30, 2026), docs v1.1
