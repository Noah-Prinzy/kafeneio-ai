# Kafeneio Ai — User Flows

## Flow A: Exporter Compliance & Quality Manager — EUDR Export Compliance

**User:** Export Compliance Manager at a mid-sized Ugandan exporter (500–10,000+ MT/year)  
**Goal:** Generate a validated EUDR Due Diligence Statement for a 19.2-ton export container

### Steps

1. **Open `/dashboard`** → View EUDR Readiness status across all supply sheds
   - See which lots are compliant, which have deforestation risk flags
   - View pest heatmaps and quality trends

2. **Select a container** → 19.2 MT export lot bound for EU buyer

3. **Audit lot purity** → Review mass-balance lineage:
   - Farm Receipt → Collection Batch → Dry Mill Lot → Export Container
   - Verify each plot's GPS/polygon boundary is mapped
   - Confirm post-December 31, 2020 deforestation checks passed

4. **Generate EUDR pack** → Click "1-Click EUDR Export"
   - System exports validated `.geojson` + chain-of-custody audit files
   - Files ready for EU TRACES DDS submission

5. **Send to EU buyer** → Transmit compliance pack with shipment documents

6. **Container clears EU customs** → No rejection, no margin loss

---

## Flow B: Washing Station / Dry Mill Manager — Offline Intake & AI Grading

**User:** Washing station manager in Bugisu/Mbale  
**Goal:** Record farmer deliveries, grade coffee, issue SMS receipts, aggregate into batches

### Steps

1. **Open `/intake`** (offline-capable PWA on Android phone)

2. **Farmer arrives with cherry** → Buying clerk:
   - Selects or registers farmer (phone number + MAAIF CDD ID)
   - Selects plot (GPS-mapped)
   - Logs coffee form: Red Cherry / Kiboko / Parchment
   - Records gross weight, net weight, moisture %

3. **AI Sample Grading** → Clerk snaps photo of sample tray
   - Gemini Vision estimates defect % (unripe, black, insect-damaged, foreign matter)
   - AI assigns grade: `Specialty A`, `FAQ`, `Substandard`, or `Ungraded`
   - Clerk can override if needed

4. **Instant SMS Receipt** → Automated message to farmer:
   - "Your 48kg cherry graded Specialty A. Weight confirmed. Payout: UGX 220,800."
   - Sent in Luganda, Kiswahili, or English via Africa's Talking

5. **Record saves offline** → Dexie.js IndexedDB stores record locally
   - Auto-syncs to FastAPI when connectivity returns

6. **Aggregate to batch** → End of day, clerk batches all intakes:
   - Batch code generated (e.g., WS-2026-042)
   - Total weight, average moisture, average defect % calculated

7. **Dry mill transfer** → Batch moves to dry mill lot tracking (`/lots`)

---

## Flow C: Field Buying Agent & Coop Agronomist — Dual-Engine Power User

**User:** Field agent visiting village collection centers and smallholder plots  
**Goal:** Map EUDR polygons, grade intake, advise farmers on crop health

### Steps

#### At the Buying Post (Market Side)

1. **Open `/intake`** → Record farmer deliveries (as in Flow B)
2. **Issue SMS receipts** → Farmers get instant weight/grade confirmations
3. **Flag quality issues** → If defect % too high, agent advises farmer on re-drying

#### On Farm Visits (Planting Side — `/planting`)

4. **Open `/planting` AI Hub** → Dedicated agronomy module

5. **AI Plant & Cherry Doctor** → Agent snaps photo of:
   - Coffee leaves with orange spots → Diagnoses Coffee Leaf Rust (CLR)
   - Berries with dark lesions → Diagnoses Coffee Berry Disease (CBD)
   - Twigs with boreholes → Diagnoses Black Coffee Twig Borer (BCTB)
   - AI returns organic + chemical action steps in farmer's language

6. **Plot Harvest Readiness** → Agent scans branch:
   - AI estimates `% ripe red cherry`
   - Predicts 2–6 week harvest window
   - Data feeds cooperative supply forecast

7. **Log Supply-Shed Alert** → Pest/disease detection automatically logged to cooperative map
   - HQ dashboard shows outbreak heatmaps in real time

8. **Mapper EUDR Polygons** (`/farmers`) → Agent walks farm perimeter:
   - Records GPS polygon for plots ≥4 ha
   - Single coordinate for plots <4 ha
   - Offline-first, syncs when back online

---

## Flow D: Smallholder Coffee Farmer — Free Ecosystem Access

**User:** Smallholder farmer with 0.5–3 ha, basic Android or feature phone  
**Goal:** Get fair weights, check prices, know when buyer is coming, get crop advice

### Steps

1. **Sells cherry to buying agent** → Agent weighs and grades via Kafeneio Ai

2. **Receives instant SMS receipt** (in Luganda/Kiswahili/English):
   - "48kg Red Cherry, Specialty A grade. UGX 220,800. Receipt #WS-2026-042-001."

3. **Checks `/market-board`** → Daily indicative farmgate prices:
   - Kiboko: UGX 4,200–4,500/kg
   - FAQ: UGX 5,100–5,400/kg
   - Arabica Parchment: UGX 8,900–9,300/kg

4. **Finds verified collection center** → Nearest buying post, buying days, active prices

5. **Sends "Sell Ready" Ping** → 1-tap or SMS notification to linked buying agent:
   - "I have ~100kg cherry ready for pickup next Tuesday."

6. **Uses AI Plant Doctor** (if smartphone) → Scans sick leaves:
   - "Coffee Leaf Rust detected. Remove affected leaves. Apply copper fungicide."

---

## Flow E: Language Switcher

**User:** Field agent more comfortable in Kiswahili  
**Goal:** Use entire platform in preferred language

### Steps

1. **Tap language selector** → Select "Kiswahili"

2. **All UI switches:**
   - `/dashboard` → "Bodi ya Mkuu"
   - `/intake` → "Wasoko"
   - `/planting` → "Mazao"
   - `/market-board` -> "Bodi ya Bei"

3. **SMS receipts** → Sent in Kiswahili:
   - "Umeuza 48kg ya mbuni, kiwete Specialty A. Malipo: UGX 220,800."

4. **AI agronomy responses** → In Kiswahili via Gemini 2.5 Pro
