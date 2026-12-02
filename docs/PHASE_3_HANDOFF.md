# Phase 3 Handoff — First Customer Validation & First Revenue

**Fase 2 status:** `PHASE 2 RESEARCH & RELEASE CLOSED — EXTERNAL VALIDATION PENDING` (`main` @ `2e00fc5`)  
**Werkelijk gerealiseerde omzet:** `€0` · **Uitgevoerde klantgesprekken:** `0 / 10 (ALL NOT CONDUCTED)`

---

## 1. Experiment A — Primaire Commerciële Validatie (`GO` voor max. €150)
- **Niche:** Vlaamse CV-installateurs & loodgieters (3–10 techniekers, geen GDPR Art. 9 gezondheidsdata).
- **Aanbod (herkalibreerd op AlloBob €67–€89/mnd & Ringphone/Solutel €114–€350+/mnd):**
  - **14-dagen betaalde pilot:** **€250 eenmalig** (verrekend bij verlenging).
  - **Doorlopend:** **€149/mnd Basis** (150 min) of **€249/mnd Pro** (350 min, 24/7 routing, €450 setup).
  - **Variabele belkost:** ~€0,17–€0,20/min (Vapi/Retell + ElevenLabs NL/BE + Twilio `+32` + snelle LLM) → ~68–73% brutomarge.
- **Eerste 10 geverifieerde publieke prospects** *(volledige namen & publieke websites uitsluitend lokaal in gitignored `private/prospects-exp-a.json`; 0 PII in GitHub)*:
  1. `p-04` (Leuven · 24/7 depannage, `PUBLIC_SERVICE_SIGNAL`) — `NOT CONDUCTED`
  2. `p-09` (Vlaanderen · dringende depannage, `PUBLIC_SERVICE_SIGNAL`) — `NOT CONDUCTED`
  3. `p-01` (Mechelen–Antwerpen · CV & depannage) — `NOT CONDUCTED`
  4. `p-02` (Mechelen–Boom · CV & warmtepompen) — `NOT CONDUCTED`
  5. `p-03` (Mechelen–Willebroek · sanitair & CV) — `NOT CONDUCTED`
  6. `p-05` (Leuven · CV & depannage) — `NOT CONDUCTED`
  7. `p-06` (Antwerpen · lekdetectie & ketelonderhoud) — `NOT CONDUCTED`
  8. `p-07` (Antwerpen · loodgieterij & CV) — `NOT CONDUCTED`
  9. `p-08` (Vlaanderen · sanitair & CV-onderhoud) — `NOT CONDUCTED`
  10. `p-11` (Vlaanderen · CV-onderhoud & depannage) — `NOT CONDUCTED`
- **Gespreks- & Demo-uitvoering:** Gebruik `docs/phase-2/HANDOFF_EXPERIMENT_A_FIRST_10_CALLS.md`, synthetische preview `experiments/exp-a-b2b-receptionist/index.html` en lokale browser-CRM (`localStorage`).
- **Harde beslisregels:**
  - **SCALE:** ≥2 betaalde €250 pilots binnen 14 dagen én ≥1 verlenging naar €149/€249 per maand.
  - **ITERATE:** ≥4 enthousiaste demo's met prijs-/koppelingbezwaar → 1× aanbod bijsturen.
  - **KILL:** <3 demo-aanvragen na 30 benaderingen óf 0 betaalde pilots na 14 dagen.

---

## 2. Experiment B — Secundaire Technische Validatie (`ITERATE`, €0–€30, Geen MVP, Geen Ads)
- **Niche:** RingValue / GemID — goud-/zilverkeurmerk- & sieradengids (iOS, synergie met RingSizer #1 `'ring size tool'`, #6 `'ring size chart'`).
- **Strikte volgorde (zie `docs/phase-2/HANDOFF_EXPERIMENT_B_MINIMAL_TEST.md`):**
  1. **Stap 1 (€0–€5):** 15–20 eigen/publieke macrofoto's testen op `585/750/925` stempels + onscherpe controlefoto's. Poort: ≥85% juiste stempellezing én 100% weigering valse karaatzekerheid. Zo niet → **KILL**.
  2. **Stap 2 (€0, pas na Stap 1 + goedkeuring):** Subtiele in-app kliktest vanuit RingSizer naar `experiments/exp-b-ringvalue/index.html` (€9,99 credit-bundel vs. €39,99/jaar). Poort: ≥8% klik + ≥6% prijsvoorkeur → **GO (10-dagen MVP)**; <3% klik na 500+ vertoningen → **KILL**.

---

## 3. Verplichte Eigenaarspoorten & Belgische Voorwaarden (vóór start Fase 3)
- [ ] **Belgisch ondernemings- & uitkeringsstatuut** bevestigd door eigenaar bij bevoegde instantie / sociaal verzekeringsfonds.
- [ ] **Peppol B2B e-facturatie** gereed (verplicht in België sinds 1 jan 2026, ook onder €25k BTW-vrijstelling en in bijberoep).
- [ ] **GDPR & EU AI Act Art. 50:** AI-openingsmelding AAN, audio-opname UIT (enkel realtime transcript → SMS), standaard DPA getekend vóór pilot.
- [ ] **Aparte eigenaarstoestemming (1):** Akkoord voor persoonlijke 1-op-1 outreach op `p-04` t/m `p-11`.
- [ ] **Aparte eigenaarstoestemming (2):** Akkoord voor max. €50 (binnen €150 budget) voor een live `+32` testnummer (Twilio + Vapi/Retell + ElevenLabs).
