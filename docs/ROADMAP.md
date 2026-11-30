# Kafeneio Ai — Execution Roadmap

**Version 1.1.** Amended after the loophole review. References like (P1) point to [LOOPHOLE_ANALYSIS.md](LOOPHOLE_ANALYSIS.md).

## Phase 1 — Uganda Beachhead

**Goal:** a 30-day build and field pilot with 3 Ugandan partner organizations, 500+ plots mapped with consent, and one evidence pack for a real segregated lot accepted by an EU buyer's test upload.

**What changed from v1.0 (P1):**
- Mapping starts in the field at the end of Week 1, not in Week 4.
- Scope is tiered. P0 is protected. P1 ships only if P0 is in the field by day 18. P2 is after the pilot.
- Week 4 is Christmas week, so it is stabilization, not first deployment. The pilot is measured on January 16, 2027.

### Team Role Alignment

| Team Member | Role | Ownership |
|-------------|------|-----------|
| **JohnPaul** | Founder | Partnerships, field onboarding, pilot feedback. Plus the non-code critical path below. |
| **Noah** | Core-builder | Offline PWA & Field UX |
| **Eden Kiseka** | Core-builder | Backend, PostGIS & EUDR engine |
| **Saidi** | Core-builder | AI and messaging pipeline, template catalogue |

### Day 1 to 3: non-code critical path (JohnPaul)

These have lead times longer than the build. (T3, R1, P3)

- [ ] Submit SMS sender ID application through Africa's Talking (two to three weeks)
- [ ] Start Personal Data Protection Office registration
- [ ] Send consent wording and a data processing agreement to a Ugandan lawyer
- [ ] Sign pilot agreement and data processing agreement with each partner
- [ ] Hire native reviewers for Luganda and Lumasaba strings
- [ ] Ask each partner for existing farmer lists (for CSV import) and for one EU buyer contact willing to test a pack
- [ ] Open the data-exchange conversation with MAAIF

### Week 1 (Dec 1–7): Foundation and mapper — P0

- [ ] Schema v2 migration: all tables, row-level security
- [ ] FastAPI auth: OTP with rate limits, device session. Logged OTP until the sender ID is live.
- [ ] PWA shell: Serwist, Dexie outbox, sync push and pull, PIN unlock, role navigation
- [ ] `/farmers`: consent, farmer form, walk-the-boundary capture, point capture
- [ ] Server geometry validation, overlap flag
- [ ] **End of week: mapper on agents' phones at partner 1**

### Week 2 (Dec 8–14): Intake and receipts — P0

- [ ] `/intake`: form, weights, moisture, clerk grade, on-screen receipt code, offline
- [ ] Receipt stream set on sync. SMS receipt templates in English and Luganda.
- [ ] Deforestation risk screening on sync, review queue
- [ ] AI defect scan after sync, stored as QA
- [ ] CSV import of farmer lists
- [ ] Org admin: users, centers, prices
- [ ] **Mapping running at partners 1 and 2. Intake live at partner 1.**

### Week 3 (Dec 15–21): Lots and evidence pack — P0, then P1

- [ ] `/lots`: create lot, allocate receipts and parent lots, segregation guard, weight reconciliation
- [ ] Evidence pack: GeoJSON, chain of custody, screening report, legality, manifest
- [ ] Importer share link
- [ ] `/dashboard`: mapping progress, lots by stream, review queue
- [ ] **Day 18 gate.** If P0 is in the field: build P1 (Plant & Cherry Doctor, price board, centers, Sell Ready in the PWA). If not: P1 moves to January.
- [ ] **All three partners live. First pack sent to an EU buyer for a test upload.**

### Week 4 (Dec 22–28): Stabilize

- [ ] No new features. Fix what the field reports.
- [ ] Restore-from-backup test
- [ ] Sync completion and receipt delivery measured
- [ ] Pricing interview with each partner
- [ ] Skeleton support rota over the holiday

### Hypercare (Dec 29 – Jan 16)

- [ ] Reach 500 mapped plots
- [ ] Pilot review against the metrics below
- [ ] Decide P1 and P2 order from field evidence

---

## Months 2–6 (Post-Pilot Scale)

### Commercial traction
- [ ] Convert pilot partners to paid plans on seasonal billing (P4)
- [ ] 15+ paying organizations in Uganda
- [ ] ≥5,000 MT traced
- [ ] ≥$7,500 subscription MRR, usage reported separately

### Feature expansion, in order
- [ ] P1 items not shipped in the pilot
- [ ] Harvest readiness estimator, agronomy copilot
- [ ] WhatsApp and inbound SMS, once business verification and a shortcode are in place
- [ ] Dry-mill out-turn analytics
- [ ] Mobile money bulk disbursement
- [ ] Bluetooth scale and moisture meter integrations
- [ ] MAAIF registry data exchange

### Farmer impact
- [ ] ≥40% of registered farmers have received an SMS receipt
- [ ] Measured change in moisture and defect rejections against each mill's baseline

---

## Success Metrics

### Pilot proof (measured January 16, 2027)

| Metric | Target |
|--------|--------|
| Active Ugandan buying organizations | 3 |
| Plots mapped with valid geometry and recorded consent | ≥500 |
| Evidence pack for a real segregated lot, validated against the EU file description and loaded by one EU buyer in the acceptance environment | ≥1 |
| Full 19.2 MT container pack | Stretch |
| Planting hub sessions | ≥50 |

### Operational speed and reliability

| Metric | Target |
|--------|--------|
| Median offline intake logging time | <30 seconds |
| Offline records synced within 24 hours of regaining network | ≥99% |
| Receipts lost | 0 |
| SMS receipts delivered, of those with a phone number | ≥95% |

### Months 2–6

| Metric | Target |
|--------|--------|
| Paying organizations | 15+ |
| MT traced | ≥5,000 |
| Subscription MRR | ≥$7,500 |
| Farmers who have received an SMS receipt | ≥40% of registered |

---

## Risk & Mitigation

| Risk | Mitigation |
|------|-----------|
| **No connectivity at buying centers** | Offline-first storage with client UUIDv7 IDs, idempotent sync, persistent-storage request, visible unsynced count |
| **AI and SMS unavailable offline** (T1) | Clerk grade and on-screen receipt are the record. SMS and AI run on sync. |
| **Inaccurate polygons** | Averaged GPS, accuracy stored, warn above 10 m, refuse above 20 m, server validation and overlap flag |
| **Unmapped coffee in an EU lot** (C1) | Server-enforced segregation guard. Conventional is permanent. |
| **Sender ID not approved in time** (T3) | Applied day 1. Logged OTP and admin-issued enrolment codes meanwhile. Provider interface allows a swap. |
| **Scope overrun** (P1) | P0/P1/P2 tiers and a day 18 gate |
| **Partner staff unavailable in peak season and over Christmas** | Mapping starts Week 1. Hypercare to January 16. |
| **Receipts in the wrong language or with errors** (P3) | Template catalogue with native review flag. Unreviewed languages are not sent. |
| **Wrong AI advice** (T8) | Advisory label, confidence threshold, approved-products list |
| **Farmer data misuse or breach** (R1) | Consent records, row-level security, encryption of national ID, audit log, processing agreements |
| **Side-selling concerns** (C5) | Farmers see only their own organizations' centers. Public board shows no organization names. |
| **Model retirement** (T8) | Model IDs in configuration. Deprecation page checked before go-live. |
| **National registry overlap** (P8) | MAAIF number stored, CSV import, positioned as the commercial layer |

## Geographic Expansion

Gated on metrics, not months. See [PRODUCT_PLAN.md](PRODUCT_PLAN.md#geographic-expansion-roadmap-p5).

| Phase | Region | Gate |
|-------|--------|------|
| Phase 2 | Rwanda, Tanzania, then Kenya | 10 paying Ugandan organizations and one renewal |
| Phase 3 | Ethiopia, Burundi, DRC | Two Phase 2 countries live |
| Option | Cocoa in Côte d'Ivoire and Ghana | Separate decision |
| Phase 4 | Vietnam, Colombia, Honduras | Phase 3 live |
