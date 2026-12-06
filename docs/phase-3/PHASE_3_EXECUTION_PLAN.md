# Phase 3 Execution Plan — First Revenue, Customer Acquisition & Paid Pilot Execution

**Datum:** 2026-12-06 · **Baseline `main`:** `b1fbdf4c4aa0895068aa28b3021fda7289dd0dfa` · **Branch:** `feat/phase-3-commercial-execution`  
**Actuele commerciële status:** Klantgesprekken: `0` · Demo's met prospects: `0` · Betaalde pilots: `0` · Gerealiseerde omzet: **`€0`**

---

## 1. Phase 3A — Repository & Commercial Readiness Audit (Actuele Toestand 2026-12-06)

| Onderdeel | Auditstatus | Werkelijke observatie (2026-12-06) |
|---|---|---|
| `main`-branch & `docs/PHASE_3_HANDOFF.md` | **VERIFIED** | `main` op `b1fbdf4`, `0` openstaande PR's op GitHub. Handoff volledig en consistent. |
| `docs/phase-2/` (14 bestanden) | **VERIFIED** | Alle Fase 2-dossiers, financiële scenario's, compliance-checklist en handoffs aanwezig. |
| Private prospectlijst (`private/`) | **VERIFIED** | Lokaal aanwezig (`private/prospects-exp-a.json`, 15 bedrijven) en uitgebreid naar `private/FIRST_30_PROSPECTS.json` (30 bedrijven). 100% uitgesloten van Git (`.gitignore`) en GitHub Pages (`HTTP 404`). |
| Experiment A & B landingspagina's | **VERIFIED** | Beide live (`HTTP 200`). Exp A verbeterd met transparante pilootvoorwaarden, privacy/Art. 50-sectie en toegankelijkheid; geen onveilig live formulier. |
| Synthetische demo & Voice QA | **VERIFIED** | Exp A synthetische preview actief + nieuwe 12-scenario Voice QA test-suite (`engines/voice-qa.mjs`, `tests/voice-qa.test.mjs`) slaagt lokaal (0 API-kosten). |
| CRM & Sales Pipeline (`site/app.js`, `data/pipeline.json`) | **VERIFIED** | Uitgebreid naar alle 18 commerciële statussen + 5 integriteitslabels (`OWNER_FACT` t/m `AI_SUGGESTION`). Werkt uitsluitend in browser-`localStorage` (beperkingen gedocumenteerd). |
| Financiële berekeningen | **VERIFIED** | Best/base/worst + minuutplafonds + BE BV/eenmanszaak/btw (excl. & incl. 21% btw) doorgerekend in `EXPERIMENT_A_UNIT_ECONOMICS.md`. |
| CI, Secrets & GitHub Actions | **VERIFIED** | `CI — Tests, Security & Build`, `Deploy GitHub Pages` en `CodeQL` groen op `b1fbdf4`; `GEMINI_API_KEY` en macOS `launchd` Appfigures-sync actief. |
| Live telefonietest (`+32`) & echte klantgesprekken | **BLOCKED** | Geblokkeerd op expliciete eigenaarstoestemming, Belgisch ondernemings-/uitkeringsstatuut (RVA) en €50–€150 budgetgoedkeuring. |
| Betaalde pilots & facturatie | **BLOCKED** | Geblokkeerd op KBO/Peppol-activering, eigenaarstoestemming en bewezen klantvraag. |

---

## 2. Uitvoeringsketen (Phase 3K — 4-Weken Herhaalbare Cadans)

> **Belangrijk:** Deze 4-weken cadans is een operationeel werkritme, géén garantie dat prospects binnen vier weken reageren of betalen. Zonder eigenaarstoestemming worden uitsluitend Week 1-voorbereidingen uitgevoerd.

| Week | Focus | Toegestane acties / Poort | Beslismoment |
|---|---|---|---|
| **Week 1 — Commercial Readiness** *(NU UITGEVOERD)* | Juridische blokkades, Top-30 prospects (`private/`), 12-scenario Voice QA, outreachpakket, unit economics, CRM-upgrade, budgetgates. | Volledig autonoom (0 externe communicatie, €0 uitgaven). | Gate 3.1: `BLOCKED — OWNER ACTION REQUIRED` tot eigenaarspoorten groen zijn. |
| **Week 2 — Customer Discovery** *(GEBLOKKEERD)* | **Alleen na eigenaarstoestemming + RVA-check + Bel-me-niet-meer check:** 1-op-1 benadering Top-10 (`p-04` t/m `p-19`), 15-min niet-sturende interviews, echte feedback in lokale CRM. | Vereist akkoord eigenaar (Outreach Gate). | Gate 3.2: ≥5 bevestigde pijnpunten → door naar Week 3; anders ITERATE/KILL. |
| **Week 3 — Offer Validation** *(GEBLOKKEERD)* | **Alleen bij bewezen probleem + budgetgoedkeuring (max. €50 uit €150):** live `+32` testnummer (Twilio + Vapi + ElevenLabs), gerichte demo's, bezwaren verzamelen, €250 pilot voorstellen. | Vereist akkoord eigenaar (Budget Gate €50). | Min. 3–6 demo's en concrete koopintentie. |
| **Week 4 — Paid Pilot Decision** *(GEBLOKKEERD)* | **Alleen na KBO/Peppol + getekende DPA/pilotovereenkomst + bevestigde betaling:** activatie 14-dagen pilot (150 min limiet), dagelijkse meting oproepen/fouten/escalaties. | Vereist Gate 3.3 & Gate 3.4 (`FIRST REVENUE VERIFIED`). | Expliciete `GO / ITERATE / PAUSE / KILL` op basis van echte cijfers. |

---

## 3. WIP-Limiet & Scope-Discipline

- **Maximaal 2 actieve validaties:** Experiment A (primair, B2B Vlaamse HVAC AI-receptionist) en Experiment B (secundair, beperkt tot foto-evaluatieprotocol zonder iOS-app of ads).
- **Geen nieuwe agents, geen gedeelde backend, geen volledige productbouw** vóór bewezen betalingsbereidheid.
