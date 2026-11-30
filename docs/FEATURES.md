# Kafeneio Ai — Feature Specifications

**Version 1.1.** Amended after the loophole review. References like (T1) point to [LOOPHOLE_ANALYSIS.md](LOOPHOLE_ANALYSIS.md).

## Scope tiers for the 30-day pilot (P1)

| Tier | Meaning | Features |
|------|---------|----------|
| **P0** | Must be in the field. The paid engine. | 1, 2, 3, 9 |
| **P1** | Ships only if P0 is in the field by day 18. | 4, 7, 8 (PWA only) |
| **P2** | Deferred until after the pilot. | 5, 6, WhatsApp, inbound SMS, pest heatmap, AI ledger ingestion |

---

## A. Primary Engine: Market-Side Core

### 1. Offline-First Farmer & Plot Mapper (`/farmers`) — P0

- Captures farmer name, phone (optional, may be shared), preferred language, MAAIF registration number, and national ID (optional, encrypted at rest)
- **Consent first:** the agent reads the consent text in the farmer's language and records the answer with text version and timestamp. No consent, no record. (R1)
- **Legality checklist:** basis of land use (owned, customary, leased, family), and a labour declaration. (C2)
- **Plot capture:** walk-the-boundary polygon is the default for every plot. A single point is allowed only below 4 ha, with declared area. Polygons are required at 4 ha and above.
- Capture works with no map tiles: the screen shows the walked trace, live GPS accuracy and area. (T6)
- GPS quality: readings are averaged, accuracy is stored with the plot, capture warns above 10 m and refuses above 20 m.
- On sync the server validates geometry, repairs where safe, checks the plot is inside Uganda, flags overlaps with other plots, and queues deforestation risk screening. (T7)
- **Risk screening** statuses: `not_screened`, `low_risk`, `needs_review`, `high_risk`. Screening is evidence for a human decision, not a legal finding. An exporter user resolves `needs_review`.
- CSV import of existing farmer and plot lists. (P8)
- Client-generated UUIDv7 IDs. Records live in the sync outbox until the server confirms.

### 2. Offline Intake & Sample Defect Screening (`/intake`) — P0

- Coffee form: Red Cherry, Kiboko, Parchment, or Green
- Gross weight, net weight, deduction reason when they differ, moisture %
- **Clerk grade is the grade of record:** `premium`, `faq`, `substandard`, or `ungraded`. It sets the price at the scale and works offline. (T1)
- **On-screen receipt** with a short receipt code, shown immediately, offline.
- **SMS receipt** sent by the server when the record syncs. Deterministic templates in English and Luganda. Lumasaba for the Mbale partner once reviewed. Never LLM-generated. (P3)
- **AI defect scan** runs after sync on the sample photo: estimated defect share by type (unripe, black, insect-damaged, foreign matter) with a confidence value. Stored beside the clerk grade as quality assurance. Large disagreement is flagged to the manager. It never changes a payout. (T1)
- If the plot is unmapped or not `low_risk`, the receipt is marked `conventional` and the clerk sees that at once. Buying is never blocked.
- Records `recorded_offline_at` and `synced_at`

### 3. Segregated Lot Tracker & EUDR Evidence Pack (`/lots`) — P0

Replaces the v1.0 "mass-balance lot tracker". (C1)

- Lineage: `Farm Receipt → Collection Batch → Washing or Dry Mill Lot → Export Lot`
- Stages: `collection_batch`, `washing_lot`, `dry_mill_lot`, `export_container`
- **EUDR stream** on every lot: `eudr_segregated` or `conventional`
- **Segregation guard, enforced by the server:** a segregated lot accepts only receipts from plots that are mapped and `low_risk` with consent recorded, or other segregated lots. Anything else is refused with the reason. A lot that takes any conventional input is conventional for good.
- **Weight reconciliation:** allocations cannot exceed what a source has left. Each lot records input and output weight, and out-turn outside the expected range for that form change is flagged.
- **Evidence pack** for a segregated lot:
  - `plots.geojson` conforming to the EU Information System file description: WGS-84, six decimal places, `ProducerName`, `ProducerCountry`, `ProductionPlace`, and `Area` for point plots
  - `chain_of_custody.csv`: every receipt and lot transfer with weights
  - `screening_report.json`: provider, dataset version and result per plot
  - `legality.csv`: checklist answers per farmer
  - `manifest.json` with SHA-256 of each file
- Issued packs are immutable and retained five years.
- **Importer share link:** read-only, expiring, revocable. (P6)

### 9. Organization Admin — P0 (new, P6)

- Invite and deactivate users, assign roles
- Manage collection centers and posted prices
- See unsynced-device status and message delivery

---

## B. Secondary Module: AI Planting Hub (`/planting`)

All AI output is labelled advisory. Diagnoses carry a confidence value, and below the threshold the answer is "show this to your agronomist". Chemical products are named only from an approved list kept by the partner's agronomist. Until that list exists the hub gives cultural and organic measures only. (T8)

### 4. AI Plant & Cherry Doctor — P1
- Photo of leaves, stems, or berries, taken offline and analysed on sync or at once when online
- Screens for Coffee Leaf Rust, Coffee Berry Disease, Black Coffee Twig Borer
- Action steps in English or Luganda
- Logged to `planting_ai_sessions` with severity and confidence

### 5. Plot Harvest Readiness Estimator — P2
- Branch photo estimating share of ripe cherry, with a harvest window

### 6. Multilingual Agronomy Copilot & Supply-Shed Health Log — P2
- Text Q&A in the PWA. Voice and WhatsApp follow later.
- Disease reports plotted on the organization's map

---

## C. Connecting Bridge: Farmer Market Directory (`/market-board`)

Invariant: a farmer sees national indicative prices and only the centers of organizations they are registered with. No organization names appear on the public board. (C5)

### 7. Indicative Price Board — P1
- Public page, no login
- Entered by a Kafeneio Ai admin from the published MAAIF figures, with source and date shown. There is no API feed. (P9)
- Kiboko, FAQ, Arabica Parchment

### 8. Collection Centers & "Sell Ready" Ping — P1 (PWA only)
- Centers with buying days, accepted forms, posted prices, and scale verification date
- Ping raised by the agent on the farmer's behalf, or by the farmer in the PWA: coffee form and estimated kg
- Statuses: `open`, `scheduled`, `collected`, `cancelled`
- Ping by SMS needs a shortcode and is P2. (T3)

---

## Role-Based Access and Navigation (C3)

Navigation is set by role. Nobody sees screens they cannot use.

| Feature | Org Admin | Exporter Manager | Mill / Station Manager | Buying Agent / Agronomist | Farmer |
|---------|-----------|------------------|------------------------|---------------------------|--------|
| `/dashboard` | ✅ | ✅ | ✅ (own site) | | |
| `/intake` | | | ✅ | ✅ | |
| `/lots` and evidence packs | ✅ | ✅ | ✅ (no export) | | |
| `/farmers` | ✅ | ✅ | ✅ | ✅ | |
| `/planting` | | | | ✅ | via agent |
| `/market-board` | ✅ | ✅ | ✅ | ✅ | ✅ public, no login |
| Admin | ✅ | | | | |
| SMS receipts | | | | sends | receives |

Home screens:
- **Agent (phone):** three actions. Buy, Register farmer, Check a plant. Unsynced count always visible.
- **HQ (desktop):** sidebar with Dashboard, Lots, Farmers, Admin.
- **Farmer:** no login in the pilot. SMS plus the public price board.

---

## Offline behaviour (T5)

| Works offline | Needs network |
|---------------|---------------|
| Register farmer, capture plot, record consent | Deforestation risk screening |
| Record intake, clerk grade, on-screen receipt | SMS receipt, AI defect scan |
| Take planting photos | AI diagnosis |
| View cached farmers, plots, prices | Lots, evidence packs, admin |

- Sync outbox flushes on app open, on reconnect, on a timer, and by Background Sync where the browser has it.
- Writes are idempotent by client ID. Replays are safe.
- Receipts are append-only. Farmer and plot edits are last-write-wins with an audit entry.
- Device sessions last 30 days. A local PIN unlocks the app offline.
- Photos are resized to 1280 px before storage.

---

## Out of Scope for MVP

- Open farmer-to-buyer marketplace
- Payment escrow and mobile money disbursement (Phase 2)
- Logistics and warehousing (Phase 3)
- Consumer retail app (Phase 4)
- ERP integration beyond CSV (Enterprise tier)
- Bluetooth moisture meters and scales (Phase 2+)
- WhatsApp and inbound SMS (after pilot)
- Filing a Due Diligence Statement
