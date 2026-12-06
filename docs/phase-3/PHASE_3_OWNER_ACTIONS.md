# Phase 3 — Minimale Owner Action Checklist (Prioriteitsvolgorde)

**Status:** Alle autonome voorbereidingen zijn afgerond. Onderstaande acties kunnen **uitsluitend door de eigenaar** uitgevoerd of goedgekeurd worden.

---

## Prioriteit 1 — OWNER GATE: Arbeidsmarkt-, Uitkerings- & Ondernemingsstatuut (HARD BLOCKER)
- [ ] **1.1 RVA / Uitbetalingsinstelling (indien van toepassing):** Vraag vóór enige commerciële activiteit schriftelijke bevestiging aan bij HVW/vakbond over bijberoep / *"Springplank naar zelfstandige"* (RVA-infoblad T158, formulieren **C1** en **C1C**). Start niet vóór officiële aangifte.
- [ ] **1.2 Ondernemingsloket / KBO & BTW:** Bevestig actief KBO-nummer, BTW-regime (vrijstelling <€25k vs. 21%) en aansluiting sociaal verzekeringsfonds vóór eerste factuur.
- [ ] **1.3 Peppol B2B e-facturatie:** Activeer een Peppol-compatibele facturatietool (verplicht in België sinds 1 jan 2026 voor alle B2B-facturen, ook onder €25k vrijstelling).

## Prioriteit 2 — Goedkeuring Customer Discovery (Week 2 — €0 uitgaven)
- [ ] **2.1 Review PR op GitHub:** Beoordeel de Phase 3-PR (`feat/phase-3-commercial-execution`) en merge alleen als je akkoord bent.
- [ ] **2.2 Review Top-10 prospects:** Open lokaal `private/FIRST_30_PROSPECTS.json` (rang 1–10: `p-04` t/m `p-19`) en controleer eventuele eigen netwerkconnecties.
- [ ] **2.3 Bel-me-niet-meer & outreach-akkoord:** Controleer nummers op `donotcallme.be` en geef expliciet akkoord om 1-op-1 probleeminterviews te starten met de concepten uit `EXPERIMENT_A_OUTREACH_APPROVAL_PACK.md`.

## Prioriteit 3 — Conditionele Budgetpoort Live Voice Demo (Week 3 — PAS na ≥3 bevestigde pijnpunten)
- [ ] **3.1 Budgetvrijgave max. €50 (uit €150 plafond):** Geef pas akkoord voor Twilio `+32` + Vapi + ElevenLabs zodra uit de eerste gesprekken blijkt dat installateurs dit probleem echt herkennen.
- [ ] **3.2 Twilio België Regulatory Bundle:** Dien lokaal Belgisch adresbewijs in bij Twilio voor `+32` nummeractivering; stel harde spend-caps in zonder auto-recharge.
- [ ] **3.3 Subverwerker-DPA's:** Accepteer DPA's bij Twilio, Vapi en ElevenLabs en verifieer dat audio-opname UIT staat.

## Prioriteit 4 — Conditionele Pilotpoort (Week 4 — PAS bij concrete klantinteresse)
- [ ] **4.1 Juridische check:** Laat de concept-pilotovereenkomst (`EXPERIMENT_A_OFFER_AND_PILOT.md`) + korte GDPR-DPA + BA-verzekeringsvraag nakijken door boekhouder/jurist.
- [ ] **4.2 Eerste €250 factuur & betaling:** Factureer via Peppol, verifieer echte ontvangst op zakelijke rekening en log in de lokale CRM met provenance `CONNECTOR_VERIFIED` of `OWNER_FACT`.
- [ ] **4.3 Experiment B (optioneel, lagere prioriteit):** Voer pas later de 20-foto nauwkeurigheidstest uit (€0–€5) zonder iOS-app of advertenties.
