# Mwanyi Ai

**Coffee supply chain intelligence for Ugandan exporters, cooperatives, washing stations and dry mills. Locked for a 30-day pilot.**

> *"Mwanyi"* is from *emmwanyi*, the Luganda word for coffee. *"Ai"* is artificial intelligence. Formerly Kafeneio Ai.

---

## What This Is

Mwanyi Ai is a B2B platform that turns first-mile coffee buying into segregated, plot-linked lots and a buyer-ready EUDR evidence pack. It is sold to exporters and cooperatives. Farmers pay nothing.

- **Market side (about 70% of effort):** offline intake, clerk grading with an AI defect scan as a second opinion, segregated lot tracking with weight reconciliation, EUDR evidence packs.
- **Planting side (about 30%):** an AI planting hub for agronomists and field agents, starting with leaf and berry diagnosis.
- **Bridge:** a public indicative price board, collection centers, and "Sell Ready" pings.

The EU's deforestation regulation applies to large and medium EU operators from December 30, 2026. The EU importer files the due diligence statement. Mwanyi Ai gives the Ugandan exporter the plot geolocation and chain of custody that importer needs.

## Project Status

| Item | Status |
|------|--------|
| Name | **Mwanyi Ai** (locked) |
| Status | **LOCKED FOR 30-DAY PILOT**, docs v1.1 |
| Date Locked | November 30, 2026 |
| Founding Team | JohnPaul, Noah, Eden Kiseka, Saidi |
| Rollout | Uganda first. Further phases open on metrics. |
| Development | Scaffolded. See [docs/SUMMARY_REPORT.md](docs/SUMMARY_REPORT.md) for what is built and what is not. |

## Documentation

| File | Purpose |
|------|---------|
| [docs/PRODUCT_PLAN.md](docs/PRODUCT_PLAN.md) | Strategy, problem, pricing hypotheses, metrics |
| [docs/FEATURES.md](docs/FEATURES.md) | Feature set in P0/P1/P2 tiers |
| [docs/TECH_STACK.md](docs/TECH_STACK.md) | Stack, security, schema v2, sync protocol |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Weekly plan, metrics, risks |
| [docs/USER_FLOWS.md](docs/USER_FLOWS.md) | 7 user journeys |
| [docs/LOOPHOLE_ANALYSIS.md](docs/LOOPHOLE_ANALYSIS.md) | The review behind v1.1 |
| [docs/BRAND_IDENTITY.md](docs/BRAND_IDENTITY.md) | Logo, color, type, component tokens |
| [docs/brand-assets/](docs/brand-assets/) | Logo SVGs, favicons, tokens |
| [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) | Repo layout and ownership |
| [docs/NAME_CHECK.md](docs/NAME_CHECK.md) | Name availability research |
| [docs/SUMMARY_REPORT.md](docs/SUMMARY_REPORT.md) | Findings, fixes, brand decisions, build progress |

## Quick Start

```
# database and cache (needs Docker)
docker compose up -d db redis

# API
cd apps/api
python -m venv .venv
.venv/Scripts/activate            # Windows. On macOS/Linux: source .venv/bin/activate
pip install -e ".[dev]"
alembic upgrade head
uvicorn app.main:app --reload     # http://localhost:8000/docs

# web
cd apps/web && npm install
npm run dev                                  # http://localhost:3000
```

With no provider keys set, the API logs SMS to the console, uses a stub deforestation screener and returns placeholder AI results, so the whole flow can be exercised locally.

The backend runs on Railway or Render in Docker, not on Cloudflare Workers, because Workers cannot load the Python geometry libraries.
