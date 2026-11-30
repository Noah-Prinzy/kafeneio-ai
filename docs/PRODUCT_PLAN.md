# Kafeneio Ai — Product Plan

**Version 1.1.** Amended November 30, 2026 after the loophole review. Every change traces to an item in [LOOPHOLE_ANALYSIS.md](LOOPHOLE_ANALYSIS.md), cited as (C1), (P2) and so on.

## Positioning Statement

**For Ugandan coffee exporters, cooperatives, washing stations, and dry mills** who lose margin and risk losing EU buyers because intake is on paper, field tools are disconnected, and no lot can be traced back to mapped plots, **Kafeneio Ai** is a coffee supply chain intelligence platform that turns first-mile buying into segregated, plot-linked lots and a buyer-ready EUDR evidence pack, with an in-app AI planting hub for the agronomists and field agents who serve the same farmers.

Kafeneio Ai sells to the economic buyer (exporters and cooperatives). Farmers pay nothing and get a receipt they can keep, a public price board, and crop health support through their field agent.

## Vision

Every coffee lot leaving a Kafeneio Ai customer for the EU carries a geolocation file and chain-of-custody record its importer can upload and defend, traced from farm receipt to export container. Every farmer in the supply shed gets a receipt for every delivery and crop advice in a language they read.

## Founding Team & Role Alignment

| Name | Role | Responsibility |
|------|------|---------------|
| **JohnPaul** | Founder | Exporter, dry-mill, and cooperative union partnerships in Kampala, Central Region, and Mbale/Bugisu. Field onboarding and pilot feedback. **Added:** SMS sender ID application on day 1, data-protection registration, MAAIF data-exchange conversation, translator sourcing. |
| **Noah** | Core-builder | Offline PWA & Field UX: Next.js App Router, Dexie.js sync outbox, plot capture, `/intake`, `/planting`, `/market-board` views. |
| **Eden Kiseka** | Core-builder | Backend, PostGIS & EUDR Engine: FastAPI, PostgreSQL/PostGIS schema, geometry validation, deforestation risk screening, segregated lot lineage, evidence packs. |
| **Saidi** | Core-builder | AI & Multilingual Comms: vision and agronomy prompts, message template catalogue, Africa's Talking SMS integration. |

## Status

**LOCKED FOR 30-DAY PILOT.** Date locked: November 30, 2026. Amended the same day (v1.1). Scope is tiered P0/P1/P2 in [FEATURES.md](FEATURES.md).

## The Locked-In Problem

Ugandan coffee exporters, cooperatives, and washing stations lose margin and risk EU market lockout because they rely on:

- Paper receipts that can be altered
- Field tools that do not talk to each other
- No unified digital intake across thousands of smallholders
- No lot segregation at the dry mill
- No pre-harvest agronomic support
- No coordination with farmers on buying days

The result: they cannot stop moisture and defect downgrades at the mill, cannot prove which plots a lot came from, and cannot give an EU buyer the plot-level geolocation that buyer must file.

The "15 to 30 percent margin loss" figure from v1.0 is an unverified estimate. The pilot measures it per partner before it is used in sales material.

### EUDR timeline and what it requires

- Large and medium EU operators and traders: **December 30, 2026**
- Micro and small EU operators: **June 30, 2027**
- Soluble coffee and coffee extracts come into scope on December 30, 2027
- Europe is the main destination for Ugandan coffee

Three points the v1.0 plan had wrong or incomplete:

1. **Who files.** The Due Diligence Statement is filed in the EU Information System by the EU operator (the importer). The Ugandan exporter supplies the geolocation data and evidence. Kafeneio Ai's deliverable is that supply. (P2)
2. **Segregation, not mass balance.** The Commission's FAQ says mass balance does not fulfil EUDR. Coffee for the EU must be kept physically separate from coffee of unknown origin at every stage. (C1)
3. **Two pillars.** Products must be deforestation-free after December 31, 2020 **and** legally produced under Ugandan law. (C2)

## Strategic Architecture: Dual-Engine Decision

The split below is an internal resourcing rule. It does not appear in user-facing copy, where users see only the screens for their role. (C3)

| Engine | Focus | What It Solves | Who Pays |
|--------|-------|---------------|----------|
| **Primary (70%)** | Market Side | First-mile intake accuracy, sample defect screening, segregated lot tracking with weight reconciliation, buyer-ready EUDR evidence packs | Exporters, cooperative unions, washing stations |
| **Secondary (30%)** | Planting Side | Pre-harvest crop loss from CLR, CBD, BCTB. Premature green-cherry picking. Poor drying practice. | Included in the subscription |
| **Bridge** | Farmer Directory | National indicative farmgate prices, collection centers of the farmer's own organizations, "Sell Ready" ping | Free |

## How the Platform Serves Both Audiences

### Smallholder farmers (free)
- **A receipt they keep.** An SMS receipt for every delivery in English or Luganda, with Lumasaba added for the Mbale partner after native review. Sent when the agent's phone syncs. The agent's screen shows a receipt code at the scale.
- **Price clarity.** A public price board with indicative farmgate ranges, source and date shown.
- **Crop health.** AI leaf and berry scans through their field agent, labelled advisory.

### Exporters, cooperative unions and mill managers (paid)
- **Buyer-ready EUDR evidence.** Plot geolocation, deforestation risk screening, legality checklist and chain of custody per lot, exported as a file the EU importer can load.
- **Margin protection.** Moisture and defect capture at intake, and a guard that stops unmapped coffee entering an EU-bound lot.
- **Supply-shed visibility.** Buying volumes by agent, mapping progress, and disease reports across the farmer network.

### EU importers (not a customer, a beneficiary)
- A read-only link to the evidence pack for the lots they buy. They are the reason the exporter pays. (P6)

## Farmer data position (C4, R1)

- The buying organization is the data controller for records it collects. Kafeneio Ai is its processor.
- Consent is recorded at registration, read out in the farmer's language.
- A farmer can get a copy of their own profile and plot data from their organization on request.
- Farmer data is never sold and never shown to another organization.
- A farmer sees prices and centers only for organizations they are registered with. (C5)

## Pricing (hypotheses to validate with pilot partners) (P4)

| Tier | Monthly | For | Includes |
|------|---------|-----|----------|
| **Starter** | $149 | A washing station or primary cooperative, up to 1,000 farmers | 5 seats, intake, registry, lots, 2,000 SMS a month |
| **Growth** | $499 | A cooperative union or mid-size exporter, up to 10,000 farmers | 25 seats, evidence packs, planting hub, 10,000 SMS a month |
| **Enterprise** | $1,500 | Large exporters, multiple supply sheds | Unlimited seats, importer share links, CSV/ERP exchange, support terms |
| **Usage** | $4 per MT | All tiers | Charged only on tonnes issued in an EUDR evidence pack |

Rules:
- Annual contract, invoiced in the customer's harvest months, in UGX or USD.
- **Sponsored plan:** an exporter can pay for the cooperatives and washing stations that supply it.
- SMS beyond the allowance is billed at cost. Receipts are never cut off.
- Pilot partners pay nothing for 30 days and are asked for a signed intent to convert on first accepted pack.

None of these prices has been tested with a buyer. The pilot includes a pricing interview with each partner.

## Success Metrics

### Month 1 (Pilot proof, measured at January 16, 2027) (P1, P7)
- 3 active Ugandan buying organizations
- ≥500 plots mapped with valid geometry and recorded consent
- ≥1 evidence pack for a real segregated lot that validates against the EU GeoJSON file description and that one EU buyer confirms loads in the Information System's acceptance environment
- Stretch: one full 19.2 MT container pack
- ≥50 planting hub sessions (was 150; the hub is P1)

### Operational speed and reliability
- Under 30 seconds median to log an intake offline
- ≥99% of offline records synced within 24 hours of the device regaining network
- Zero receipts lost

### Months 2–6 (Commercial traction)
- 15+ paying organizations in Uganda
- ≥5,000 MT traced, of which the EUDR-pack share is reported separately
- ≥$7,500 subscription MRR. Usage revenue is reported separately.
- ≥40% of registered farmers have received at least one SMS receipt
- Measured change in moisture and defect rejections at pilot mills against their own baseline

## Geographic Expansion Roadmap (P5)

Each phase opens on a gate, not a date.

| Phase | Region | Gate to open | Focus |
|-------|--------|-------------|-------|
| Phase 1 | Uganda | — | 3 pilot partners, 500+ plots, first accepted evidence pack |
| Phase 2 | Rwanda, Tanzania, then Kenya | 10 paying Ugandan organizations and one renewal | Washing stations (Rwanda), AMCOS unions (Tanzania). Kenya last, since its auction and factory system needs different lot logic. Kiswahili reviewed by native speakers. |
| Phase 3 | Ethiopia, Burundi, DRC | Two Phase 2 countries live | Coffee origins. Ethiopia needs Amharic and Afaan Oromo. |
| Option | Côte d'Ivoire, Ghana | Separate decision | These are cocoa origins. The EUDR engine applies, but buyers and national systems differ. |
| Phase 4 | Vietnam, Colombia, Honduras | Phase 3 live | Partner-led |

## Relationship to the national registry (P8)

MAAIF has run a national coffee farmer registration and plot mapping programme since October 2024. Kafeneio Ai is the commercial layer above it: intake, segregated lots and evidence packs. The MAAIF registration number is a first-class field, existing farmer lists can be imported by CSV, and data exchange with MAAIF is a partnership goal for the pilot.

## Regulatory checklist before the first farmer is registered (R1)

- [ ] Consent wording reviewed by a Ugandan lawyer and translated
- [ ] Kafeneio Ai registered with the Personal Data Protection Office
- [ ] Data processing agreement signed with each pilot partner
- [ ] Partner's MAAIF licence number on file
- [ ] SMS sender ID application submitted through Africa's Talking

## Out of Scope for MVP

- Open farmer-to-buyer marketplace. Farmers never see organizations they are not registered with. (C5)
- Payment escrow and mobile money disbursement (Phase 2+)
- Physical logistics and warehousing (Phase 3+)
- Consumer retail app (Phase 4+)
- Filing a Due Diligence Statement on anyone's behalf
