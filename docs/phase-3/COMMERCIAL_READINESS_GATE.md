# Commercial Readiness Gate (Gate 3.1)

**Datum:** 2026-12-06  
**Huidige status Gate 3.1:** **`BLOCKED — OWNER ACTION REQUIRED`**

---

## 1. Gate 3.1 Controlematrix

| Vereiste | Status | Toelichting |
|---|---|---|
| Zakelijke & Belgische voorwaarden gecontroleerd | **VERIFIED** | Officiële bronnen geverifieerd (RVA T158, FOD Financiën / `e-invoice.be` Peppol 2026, GBA/FOD Economie B2B-marketing, EU AI Act Art. 50). Zie `PHASE_3_COMPLIANCE.md`. |
| Persoonlijke eigenaarshandelingen geïdentificeerd | **VERIFIED** | Expliciete `OWNER GATE — EMPLOYMENT & BENEFITS` en genummerde actielijst in `PHASE_3_OWNER_ACTIONS.md`. |
| Prospectlijst voorbereid (`private/`) | **VERIFIED** | 30 publieke Vlaamse HVAC-bedrijven met Top-10 prioriteit opgeslagen in gitignored `private/FIRST_30_PROSPECTS.json` (`0` gecontacteerd). |
| Demo- & aanbodmateriaal gereed | **VERIFIED** | Landingspagina geaudit & aangescherpt, 12-scenario Voice QA slaagt lokaal, pilotovereenkomst & outreachpakket opgesteld. |
| Privacystromen veilig | **VERIFIED** | `0` PII in Git/GitHub Pages (`HTTP 404` op `/private/`), audio-opname standaard UIT, geen onveilig live formulier. |
| Kostenraming & budgetgates opgesteld | **VERIFIED** | €150 budget opgesplitst met harde limieten (`€0` goedgekeurd, `€0` uitgegeven). |
| **OWNER GATE — EMPLOYMENT & BENEFITS (RVA/KBO)** | **BLOCKED** | Eigenaar moet vóór enige commerciële activiteit schriftelijke bevestiging hebben van uitbetalingsinstelling (HVW/vakbond) / RVA (formulieren C1/C1C) en sociaal verzekeringsfonds. |
| **OWNER GATE — OUTREACH & €50–€150 BUDGET** | **BLOCKED** | Expliciet akkoord eigenaar vereist vóór eerste contact met Top-10 of aankoop `+32` testnummer. |

---

## 2. Overgangsvoorwaarde naar `GO FOR OWNER-APPROVED CUSTOMER DISCOVERY`

Gate 3.1 schakelt pas over van `BLOCKED — OWNER ACTION REQUIRED` naar `GO FOR OWNER-APPROVED CUSTOMER DISCOVERY` zodra de eigenaar expliciet bevestigt:
1. Dat het Belgische arbeidsmarkt-/uitkeringsstatuut (indien van toepassing) schriftelijk is afgedekt vóór commerciële prospectie/facturatie.
2. Dat de Top-10 outreachconcepten zijn goedgekeurd en gecontroleerd op de Bel-me-niet-meer-lijst.
3. Of de eerste gesprekken eerst €0 (puur probleeminterviews + synthetische demo) lopen, of direct met €50 live `+32` testnummer.
