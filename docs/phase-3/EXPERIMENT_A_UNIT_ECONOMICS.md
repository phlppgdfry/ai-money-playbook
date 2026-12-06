# Experiment A — Unit Economics, Margegrenzen & Budgetgates (Phase 3F & 3I)

> **Strikte realiteit:** Werkelijk gerealiseerde omzet = **`€0`**. Werkelijk uitgegeven kosten = **`€0`**. Goedgekeurd budget = **`€0`** (gepland plafond: **€150**). Alle rendabiliteitscijfers zijn **rekenmodellen (`ESTIMATE`)** op basis van geverifieerde tarieven dec 2026.

---

## 1. Realistische Kostenopbouw per Klant (Incl. Setup, Support & CAC!)

Geen kunstmatige marges: onboarding- en supporturen worden expliciet gewaardeerd aan **€50/uur** interne opportuniteitskost (of als zichtbare urenlast voor de oprichter).

| Kostenpost | Basis (€149/mnd, 150 min) | Pro (€249/mnd, 350 min) | Pilot 14d (€250, 150 min) |
|---|---:|---:|---:|
| **Telefonie + Voice AI (€0,20/min base)** | €30,00 | €70,00 | €30,00 |
| **Twilio `+32` nummer + SMS (~60–140 SMS × €0,11)** | €8,00 | €16,80 | €8,00 |
| **Hosting / webhook / monitoring (pro rata)** | €4,00 | €6,00 | €4,00 |
| **Directe technische COGS** | **€42,00** | **€92,80** | **€42,00** |
| **Technische brutomarge (excl. uren)** | **71,8% (€107,00)** | **62,7% (€156,20)** | **83,2% (€208,00)** |
| **Maandelijks onderhoud & support (0,5u Basis / 1,0u Pro @ €50/u)** | €25,00 | €50,00 | €150,00 *(3u setup + opvolging)* |
| **Contributiemarge NA supporturen (vóór CAC/vast)** | **€82,00 (55,0%)** | **€106,20 (42,7%)** | **€58,00 (23,2%)** |

- **Setupuren (eenmalig per nieuwe klant):** ~3 uur onboarding/tuning = **€150 interne kost**. De **€250 betaalde pilot** dekt de directe COGS (€42) én de 3 setupuren (€150) met €58 buffer! Zonder betaalde pilot duurt het 2+ maanden om de setupuren terug te verdienen.
- **Klantenacquisitie (CAC):** Bij 15 uur koude B2B-outreach/demo's voor 1 betalende klant = €0 directe ad-spend, maar **€750 opportuniteitskost** (terugverdientijd op basis van €82–€106 contributie/mnd = **7–9 maanden**, dus retentie en mond-tot-mond in de sector zijn cruciaal!).
- **Vaste maandkosten (terugkerend):** ~€60–€100/mnd (Peppol-facturatietool ~€15–€25, domein/hosting ~€15, basis-SaaS/verzekering pro rata ~€30–€60).

---

## 2. BTW & Belgische Fiscale Vergelijking (Excl. vs. Incl. 21% BTW)

| Aanbod | Excl. BTW (omzet) | Incl. 21% BTW (klantfactuur*) | Netto-impact bij BE BV kmo (20% ven.b.) | Netto-impact bij Eenmanszaak / Bijberoep (~54% comb.*) |
|---|---:|---:|---:|---:|
| **Pilot 14d** | €250,00 | €302,50 | ~80% van winst vóór dividend | ~46% van winst na soc. bijdr. + PB |
| **Basis / mnd** | €149,00 | €180,29 | ~€85,60/mnd (vóór eigen loon/vast) | ~€49,20/mnd (vóór vast) |
| **Pro / mnd** | €249,00 | €301,29 | ~€125,00/mnd (vóór eigen loon/vast) | ~€71,80/mnd (vóór vast) |

*\*Indien btw-vrijstellingsregeling voor kleine ondernemingen (<€25.000/jaar): geen 21% btw op factuur (wel verplichte Peppol e-factuur!), maar ingaande btw op kosten is niet aftrekbaar.*

---

## 3. Best-, Base- & Worst-Case (Maand 6, incl. vaste kosten €100/mnd, excl. eigen uurloon)

| Scenario | Klanten | MRR (excl. btw) | Directe COGS (voice/tel/SMS) | Vaste kosten | EBITDA/mnd (vóór eigen uren) | Supporturen/mnd | Netto/mnd na BE BV 20% |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Worst-case** (hoge belkost €0,26/min, 10% churn, 3 Basis) | 3 | €447 | €162 | €100 | **€185** | 2,5u | €148 |
| **Base-case** (€0,20/min, 4 Basis + 4 Pro, 5% churn) | 8 | €1.592 | €539 | €100 | **€953** | 6,0u | €762 |
| **Best-case** (€0,16/min, 8 Basis + 10 Pro, 3% churn) | 18 | €3.682 | €1.045 | €120 | **€2.517** | 14,0u | €2.014 |

**Break-even (cash-out kosten €100/mnd vast):** **1 Basis-klant (€107 bijdrage)** of **1 Pro-klant (€156 bijdrage)** dekt reeds alle cash-out kosten. **Break-even incl. eigen uurloon (€50/u):** vanaf **3–4 actieve klanten**.

---

## 4. Hard Minuutplafond (Wanneer wordt de marge onvoldoende?)

Drempel: **minimaal 50% technische brutomarge** (directe COGS ≤ 50% van prijs excl. btw).

| Bundel | Prijs (excl. btw) | Max. COGS voor ≥50% marge | Vaste nummer/hosting/SMS | Max. belminuten @ €0,20/min | Max. belminuten @ €0,26/min (worst-case) | Advies bundellimiet |
|---|---:|---:|---:|---:|---:|---|
| **Basis** | €149 | €74,50 | €12,00 | **312 min** | **240 min** | **150 min** (veilig >65% marge; daarna €0,30/min) |
| **Pro** | €249 | €124,50 | €22,80 | **508 min** | **391 min** | **350 min** (veilig >55% marge; daarna €0,30/min) |

> **Conclusie:** Zonder harde minuutlimiet erodeert een zware gebruiker (>390 min op Pro of >240 min op Basis) de marge onder 50%. Daarom zijn **150 min (Basis)** en **350 min (Pro)** + automatische 80%-melding contractueel verplicht.

---

## 5. Phase 3I — Budgetgates & Ledger (Max. €150 na Eigenaarstoestemming)

| Budgetpost | Gepland plafond | Goedgekeurd | Werkelijk uitgegeven | Harde provider-limiet / Anti-abonnement maatregel |
|---|---:|---:|---:|---|
| Belgisch `+32` testnummer (Twilio, 2 mnd) | €10 | €0 | €0 | Prepaid tegoed, geen auto-recharge |
| Telefonie + SMS-bundel (Twilio) | €30 | €0 | €0 | Usage trigger alert op €15 & €25 |
| Voice AI orchestratie + STT/LLM/TTS (Vapi + ElevenLabs) | €60 | €0 | €0 | Pay-as-you-go / laagste tier, hard spend cap $50, kalenderherinnering opzegging |
| Gecontroleerde live testgesprekken (12 scenario's + demo's) | €25 | €0 | €0 | Max. 2 min per testcall, opname UIT |
| Onvoorziene variabele buffer | €25 | €0 | €0 | Enkel vrijgave na expliciet akkoord |
| **TOTAAL EXPERIMENT A** | **€150** | **€0** | **€0** | **Gerealiseerde omzet: €0 · Nog beschikbaar na akkoord: €150** |
