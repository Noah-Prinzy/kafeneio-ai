# Kafeneio Ai — Feature Specifications

## MVP Feature Set (30-Day Pilot Scope)

### A. Primary Engine: Market-Side Core

#### 1. Offline-First Farmer & EUDR Plot Mapper (`/farmers`)
- Captures farmer profile, phone number, and MAAIF Coffee Development Department ID
- Records single GPS coordinate (<4 ha) or walk-perimeter polygon (≥4 ha) offline
- Runs automated post-December 31, 2020 deforestation checks upon sync
- Client-generated UUIDv7 IDs for offline records with background sync queue

#### 2. AI-Assisted Intake & Batch Grading (`/intake`)
- Logs coffee form: Red Cherry, Kiboko, Parchment, or Green
- Records gross weight (kg), net weight (kg), and moisture %
- **Gemini Vision Sample Scan:** Buying clerk snaps one photo of a sample tray/handful; AI estimates defect percentage (unripe/green, black, insect-damaged, foreign matter) and assigns grade (`Specialty A`, `FAQ`, `Substandard`, `Ungraded`)
- **Instant Multilingual SMS Receipt:** Automated weight, grade, and payout receipt in English, Luganda, or Kiswahili via Africa's Talking
- Offline-first with Dexie.js IndexedDB + background sync queue
- Records `recorded_offline_at` and `synced_at` timestamps

#### 3. Mass-Balance Lot Tracker & 1-Click EUDR Export (`/lots`)
- Tracks lineage from `Farm Receipt → Collection Batch → Dry Mill Lot → Export Container (19.2 MT)`
- Stages: `collection_batch`, `washing_lot`, `dry_mill_lot`, `export_container`
- Blocks accidental mixing of non-compliant lots
- Exports validated `.geojson` + chain-of-custody audit files ready for EU TRACES DDS submission
- Dry-mill mass-balance aggregation with `lot_lineage` table tracking parent/child lot relationships

### B. Active Secondary Module: Dedicated AI Planting Hub (`/planting`)

#### 4. AI Plant & Cherry Doctor
- Photo scan of leaves, stems, or berries
- Diagnoses Coffee Leaf Rust (CLR), Coffee Berry Disease (CBD), Black Coffee Twig Borer (BCTB)
- Organic and chemical action steps in English, Luganda, or Kiswahili
- Logs to `planting_ai_sessions` with severity level and confidence score

#### 5. Plot Harvest Readiness Estimator
- Branch/tree photo scan estimating `% ripe red cherry`
- 2–6 week harvest window prediction
- Feeds supply forecasts to the cooperative

#### 6. Multilingual Agronomy Copilot & Supply-Shed Health Log
- Interactive Q&A (text/voice) in English, Luganda, Kiswahili
- Automatic logging of pest/disease alerts onto cooperative's supply-shed map
- Channels: PWA planting page or WhatsApp bridge

### C. Connecting Bridge: Farmer Market Directory (`/market-board` & SMS/WhatsApp)

#### 7. Daily Indicative Price Board
- Publishes daily MAAIF/Coffee Department farmgate price ranges
- Coffee types: Kiboko, FAQ, Arabica Parchment
- Languages: English, Luganda, Kiswahili
- Stored in `price_board` table with district, coffee type, price range, valid date

#### 8. Verified Collection Center Locator & "Sell Ready" Ping
- Lists nearby verified buying posts, buying days, and active prices
- Stored in `collection_centers` table with location (Point geometry), buying days, accepted forms, posted prices (JSONB)
- Farmers trigger 1-tap or SMS `"Sell Ready"` notification with estimated kg to linked buying agent
- Stored in `sell_ready_pings` table with status: open, scheduled, collected, cancelled

---

## Role-Based Feature Access

| Feature | Exporter HQ | Washing Station Manager | Field Agent/Agronomist | Smallholder Farmer |
|---------|------------|------------------------|------------------------|-------------------|
| `/dashboard` HQ Command Center | ✅ | | | |
| `/intake` Buying & AI Grading | | ✅ | ✅ | |
| `/lots` Mass-Balance & EUDR Export | ✅ | ✅ | | |
| `/farmers` Registry & Plot Mapper | ✅ | ✅ | ✅ | |
| `/planting` AI Planting Hub | | | ✅ | ✅ (limited) |
| `/market-board` Price Board | ✅ | ✅ | ✅ | ✅ |
| SMS Receipts | ✅ | ✅ | ✅ | ✅ |
| "Sell Ready" Ping | | | ✅ | ✅ |

---

## Out of Scope for MVP

- Open speculative farmer-to-buyer marketplace
- Payment escrow / mobile money disbursement (Phase 2)
- Physical logistics/warehousing management (Phase 3)
- Consumer retail app (Phase 4)
- ERP integration beyond CSV/Excel import (Enterprise tier only)
- Bluetooth moisture meter/scale integrations (Phase 2+ optional)
