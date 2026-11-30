# Kafeneio Ai — Tech Stack

## Architecture Overview

Monorepo with two apps:
- `apps/web` — Next.js frontend (PWA, deployed on Vercel)
- `apps/api` — FastAPI backend (Python, deployed on Railway or Render — NOT Cloudflare Workers)

**Critical:** Cloudflare Workers cannot execute Python C-extensions (`Shapely`, `GeoPandas`, `PyProj`) needed for EUDR polygon validation. Next.js runs on Vercel; FastAPI runs on Railway/Render in Docker.

## Recommended Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Frontend** | Next.js 14+ (App Router) + Tailwind CSS + shadcn/ui | Role-based dashboards, PWA, works on low-end Android |
| **Mobile** | PWA (Progressive Web App) | No app store install, works offline, installable |
| **Offline Storage** | Dexie.js (IndexedDB) + Background Sync Queue | Both `/intake` and `/planting` store offline records and photos locally with client-generated UUIDv7 IDs; auto-sync to FastAPI when connectivity returns |
| **Backend API** | FastAPI (Python) on Railway/Render (Docker) | Python C-extensions for EUDR polygon validation (Shapely, GeoPandas, PyProj) |
| **Database** | PostgreSQL + PostGIS (Managed) | Multi-tenant, GPS plot mapping, lot traceability, deforestation risk checks |
| **Cache** | Redis | Session management, rate limiting, offline sync state |
| **File Storage** | Cloudflare R2 | Photo storage for intake scans, document exports |
| **Hosting (Frontend)** | Vercel | Edge performance, Next.js optimized |
| **Hosting (Backend)** | Railway or Render | Docker, Python C-extension support |
| **Auth** | Custom phone OTP (Africa's Talking) | Low barrier, no email required |
| **SMS/WhatsApp** | Africa's Talking | Farmer receipts, OTPs, price alerts, sell-ready pings |
| **Maps** | Mapbox / satellite tile API | GPS plot visualization, polygon mapping |
| **Payments** | MTN Mobile Money / Airtel Money (Phase 2+) | Uganda payment reality |
| **Analytics** | Plausible or PostHog (self-hosted) | Privacy-friendly |

## AI Engine Allocation

| Engine | Use Case | Route |
|--------|----------|-------|
| **Gemini 2.5 Flash** | Primary multimodal vision engine — bean-defect scoring (`/intake`), leaf/berry disease + ripeness scans (`/planting`) | `/intake`, `/planting` |
| **Gemini 2.5 Pro** | Primary multilingual reasoning engine — Luganda, Kiswahili, English agronomy copilot conversations | `/planting` |
| **Claude Sonnet** | Secondary engine — ingesting messy legacy CSV/Excel cooperative ledgers, generating formal EUDR audit summaries | Backend batch jobs |

## App Route Map

| Route | Purpose | Primary User |
|-------|---------|-------------|
| `/dashboard` | Exporter/Coop HQ Command Center — Lots, EUDR Readiness, Quality Trends, Pest Heatmaps, Sell-Ready Pings | Exporter HQ |
| `/intake` | Offline First-Mile Buying & AI Sample Grading | Washing Station / Field Agent |
| `/lots` | Dry Mill Mass-Balance Aggregation & 1-Click EUDR GeoJSON Export | Dry Mill / Exporter |
| `/farmers` | Farmer Registry & PostGIS Polygon Mapper | Field Agent / Exporter |
| `/planting` | Dedicated AI Planting Hub — Plant/Cherry Doctor, Harvest Readiness Estimator, Agronomy Copilot | Agronomist / Farmer |
| `/market-board` | Daily Farmgate Price Board, Verified Buying Centers & "Sell Ready" Ping | All roles |

## Core PostgreSQL + PostGIS Schema

```sql
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Organizations (Exporters, Cooperative Unions, Washing Stations, Dry Mills)
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    org_type TEXT CHECK (org_type IN ('exporter', 'cooperative', 'washing_station', 'dry_mill')),
    country_code CHAR(2) DEFAULT 'UG',
    cdd_license_no TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Farmers & Plots (Shared Foundation for EUDR + Planting AI + Market Directory)
CREATE TABLE farmers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id),
    full_name TEXT NOT NULL,
    phone_e164 TEXT UNIQUE NOT NULL,
    preferred_lang TEXT DEFAULT 'lg' CHECK (preferred_lang IN ('en', 'lg', 'sw')),
    national_or_cdd_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE farm_plots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    plot_name TEXT,
    coffee_variety TEXT CHECK (coffee_variety IN ('robusta', 'arabica', 'mixed')),
    area_hectares NUMERIC(8,4) NOT NULL,
    geom GEOMETRY(Geometry, 4326) NOT NULL, -- Point (<4ha) or Polygon (>=4ha)
    eudr_deforestation_status TEXT DEFAULT 'pending'
        CHECK (eudr_deforestation_status IN ('pending', 'compliant', 'flagged', 'non_compliant')),
    estimated_harvest_window TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_farm_plots_geom ON farm_plots USING GIST (geom);

-- 3. Primary Engine: Intake Transactions & AI Quality Grading
CREATE TABLE intake_receipts (
    id UUID PRIMARY KEY, -- Client-generated UUIDv7 for offline sync
    org_id UUID REFERENCES organizations(id),
    agent_id UUID NOT NULL,
    farmer_id UUID REFERENCES farmers(id),
    plot_id UUID REFERENCES farm_plots(id),
    coffee_form TEXT CHECK (coffee_form IN ('red_cherry', 'kiboko', 'parchment', 'green')),
    gross_weight_kg NUMERIC(10,2) NOT NULL,
    net_weight_kg NUMERIC(10,2) NOT NULL,
    moisture_pct NUMERIC(4,2),
    ai_defect_pct NUMERIC(5,2),
    ai_grade TEXT CHECK (ai_grade IN ('specialty_a', 'faq', 'substandard', 'ungraded')),
    sample_photo_url TEXT,
    unit_price_ugx NUMERIC(12,2),
    total_paid_ugx NUMERIC(14,2),
    sms_receipt_sent BOOLEAN DEFAULT FALSE,
    recorded_offline_at TIMESTAMPTZ NOT NULL,
    synced_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Primary Engine: Lot Aggregation & EUDR Mass-Balance Lineage
CREATE TABLE coffee_lots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id),
    lot_code TEXT UNIQUE NOT NULL,
    stage TEXT CHECK (stage IN ('collection_batch', 'washing_lot', 'dry_mill_lot', 'export_container')),
    coffee_form TEXT NOT NULL,
    total_weight_kg NUMERIC(12,2) NOT NULL,
    avg_moisture_pct NUMERIC(4,2),
    is_eudr_compliant BOOLEAN DEFAULT FALSE,
    eudr_geojson_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE lot_lineage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    parent_lot_id UUID REFERENCES coffee_lots(id),
    source_receipt_id UUID REFERENCES intake_receipts(id),
    child_lot_id UUID REFERENCES coffee_lots(id) NOT NULL,
    allocated_weight_kg NUMERIC(12,2) NOT NULL
);

-- 5. Active Secondary Module: Dedicated AI Planting Hub Logs
CREATE TABLE planting_ai_sessions (
    id UUID PRIMARY KEY, -- Client-generated UUIDv7 for offline sync
    org_id UUID REFERENCES organizations(id),
    farmer_id UUID REFERENCES farmers(id),
    plot_id UUID REFERENCES farm_plots(id),
    submitted_by_role TEXT CHECK (submitted_by_role IN ('agronomist', 'field_agent', 'farmer')),
    channel TEXT CHECK (channel IN ('pwa_planting_page', 'whatsapp')),
    feature_type TEXT CHECK (feature_type IN ('disease_pest_scan', 'harvest_readiness', 'agronomy_copilot')),
    image_url TEXT,
    detected_condition TEXT,
    severity_level TEXT CHECK (severity_level IN ('low', 'moderate', 'high', 'none')),
    confidence NUMERIC(4,3),
    user_prompt TEXT,
    ai_recommendation TEXT NOT NULL,
    language TEXT DEFAULT 'en' CHECK (language IN ('en', 'lg', 'sw')),
    recorded_offline_at TIMESTAMPTZ NOT NULL,
    synced_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Connecting Bridge: Daily Price Board, Collection Centers & Sell-Ready Pings
CREATE TABLE collection_centers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id),
    name TEXT NOT NULL,
    district TEXT NOT NULL,
    location GEOMETRY(Point, 4326) NOT NULL,
    buying_days TEXT NOT NULL, -- e.g. 'Mon, Wed, Fri'
    accepted_forms TEXT[] NOT NULL,
    posted_price_ugx JSONB NOT NULL, -- e.g. {"kiboko": 5800, "red_cherry": 1650}
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE sell_ready_pings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id),
    plot_id UUID REFERENCES farm_plots(id),
    target_org_id UUID REFERENCES organizations(id),
    coffee_form TEXT NOT NULL,
    estimated_kg NUMERIC(10,2) NOT NULL,
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'scheduled', 'collected', 'cancelled')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Users (All Roles)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    org_id UUID REFERENCES organizations(id),
    phone_e164 TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT CHECK (role IN ('exporter_manager', 'mill_manager', 'buying_agent', 'agronomist', 'farmer')),
    preferred_lang TEXT DEFAULT 'lg' CHECK (preferred_lang IN ('en', 'lg', 'sw')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Price Board
CREATE TABLE price_board (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    district TEXT NOT NULL,
    coffee_type TEXT CHECK (coffee_type IN ('kiboko', 'faq', 'arabica_parchment')),
    price_min_ugx_per_kg DECIMAL,
    price_max_ugx_per_kg DECIMAL,
    source TEXT DEFAULT 'MAAIF',
    valid_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Environment Variables

```
NEXT_PUBLIC_API_URL=
DATABASE_URL=
REDIS_URL=
GEMINI_API_KEY=
GEMINI_MODEL_FLASH=
GEMINI_MODEL_PRO=
CLAUDE_API_KEY=
CLAUDE_MODEL=
AFRICASTALKING_API_KEY=
AFRICASTALKING_USERNAME=
S3_BUCKET=
S3_REGION=
S3_ACCESS_KEY=
S3_SECRET_KEY=
MAPBOX_ACCESS_TOKEN=
ENCRYPTION_KEY=
```

## Third-Party Integrations

| Service | Purpose |
|---------|---------|
| Africa's Talking | SMS, WhatsApp, phone OTP, farmer receipts |
| MAAIF / Coffee Department | Indicative farmgate price data |
| Gemini 2.5 Flash/Pro | Vision + reasoning AI |
| Claude Sonnet | Legacy ledger ingestion, EUDR audit summaries |
| Mapbox | GPS plot mapping, satellite tiles |
| PostgreSQL + PostGIS | Spatial queries, EUDR polygon validation |
| Cloudflare R2 | Photo and document storage |
