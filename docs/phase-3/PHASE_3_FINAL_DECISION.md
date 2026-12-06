# Phase 3 — Independent Red Team Review & Final Decision (Phase 3M & Gates 3.1–3.5)

**Datum:** 2026-12-06 · **Rol:** Onafhankelijke Red Team Reviewer & Investment Committee

---

## 1. Phase 3M — Independent Red Team (10 Kritische Vragen & Tegenargumenten)

| # | Kritische vraag | Expliciet Tegenargument (waarom onze aanname fout kan zijn) | Nodig tegenbewijs uit de echte markt |
|---|---|---|---|
| 1 | **Is het probleem werkelijk urgent?** | Veel kleine CV-installateurs zitten al maanden volgeboekt; een gemiste oproep voelt voor hen soms eerder als rust dan als omzetverlies, of ze bellen 's avonds gewoon de gemiste nummers terug. | Min. 5 van de 10 geïnterviewde installateurs moeten spontaan bevestigen dat ze recent concrete spoedopdrachten verloren zijn door niet op te nemen. |
| 2 | **Bestaat er al een goedkopere oplossing?** | Ja: gratis voicemail + automatische iOS/Android SMS-reply (*"Ik sta op de werf, stuur uw postcode per SMS"*), WhatsApp Business (€0), of AlloBob (€67–€89/mnd) dat minder dan de helft kost van onze Pro-tier. | Klanten moeten aantonen dat bellers inhaken bij voicemail/auto-SMS en bereid zijn €149–€249/mnd te betalen voor een directe Vlaamse AI-opname zonder eigen configuratiewerk. |
| 3 | **Is de voorgestelde prijs (€250 / €149 / €249) verdedigbaar?** | Voor een zelfstandige met 1–2 man is €149–€249/mnd een zichtbare vaste kost tegenover €0 voicemail. Zonder agendakoppeling kunnen ze het zien als "een dure voicemail". | Echte betaling van €250 voor 14 dagen zonder korting of vriendschapsgunst. |
| 4 | **Is de technische kwaliteit voldoende voor echte klanten?** | Lokale guardrail-tests zeggen **niets** over West-Vlaams/Limburgs dialect, slechte gsm-ontvangst in kelders, werflawaai of frustrerende 1,5s AI-pauzes waardoor bellers afhaken. | Live `+32` test op echte Vlaamse stemmen en lawaai (na €50 budgetakkoord) vóór enige klantpilot. |
| 5 | **Zijn er privacy- of aansprakelijkheidsrisico's?** | Zelfs met audio-opname UIT verwerken subverwerkers (Twilio/Vapi/ElevenLabs) spraakdata; bovendien kan een installateur ons aansprakelijk stellen als een dringend waterlek verkeerd wordt getranscribeerd. | Getekende DPA's, EU-endpoints, contractuele aansprakelijkheidsbeperking tot het pilotbedrag (€250) en juridische review + BA-verzekering vóór schaling. |
| 6 | **Wat gebeurt er als de AI een belangrijke oproep verkeerd behandelt?** | Een foutief terugbelnummer of gemiste gasgeur kost direct een klant of creëert veiligheidsrisico — vertrouwen bij een kmo-zaakvoerder is na 1 slechte ervaring weg. | Harde gasgeur-override (112/Fluvius), verplicht herhalen van telefoonnummer & postcode, en snelle uitschakeling van doorschakeling. |
| 7 | **Zijn de marges realistisch?** | Als we onze eigen setupuren (3u = €150) en koude salesuren (15u = €750) meetellen, is de echte terugverdientijd **7–9 maanden** bij 1 klant. Hoge churn (>10%/mnd) maakt de business direct verlieslatend in tijd. | Retentie van min. 6+ maanden en herhaalbare setup onder 1 uur per nieuwe klant. |
| 8 | **Is de dienst met weinig klanten al rendabel?** | In cash-out wel (vanaf 1–2 klanten), maar **niet** in netto-inkomen als zelfstandige (3 klanten = ~€148/mnd netto in BV, of <€100 in eenmanszaak). Onder 15–20 klanten is dit geen volwaardig inkomen. | Bewijs van herhaalbare acquisitie buiten koud 1-op-1 bellen (bv. referrals via groothandels/installateurs). |
| 9 | **Kunnen we klanten daadwerkelijk bereiken?** | Installateurs die hun eigen klanten al niet kunnen opnemen op de werf, nemen zeker geen koude verkooptelofoons op. Koude B2B-respons kan makkelijk <5% liggen. | Werkelijke respons- en gespreksratio meten op de eerste 10–30 benaderingen. |
| 10 | **Wat is het sterkste argument om deze business NIET voort te zetten?** | **Combinatie van hoge acquisitiewrijving (koud bellen naar drukke vakmensen), directe prijsconcurrentie (AlloBob €67/mnd, gratis SMS-auto-reply) en lage netto-opbrengst bij <15 klanten** — waardoor het risico groot is op een arbeidsintensieve low-margin agency in plaats van een schaalbaar product. | Dit argument kan uitsluitend weerlegd worden door echte betalende pilots met hoge retentie; anders **KILL** na 30 benaderingen. |

---

## 2. Overzicht Phase 3 Gates (3.1 – 3.5)

| Gate | Status (2026-12-06) | Onderbouwing |
|---|---|---|
| **Gate 3.1 — Commercial Readiness** | **`BLOCKED — OWNER ACTION REQUIRED`** | Alle technische, financiële, compliance- en prospectvoorbereidingen zijn klaar; geblokkeerd op Owner Gate RVA/KBO/Peppol en outreach-akkoord. |
| **Gate 3.2 — Customer Problem Validation** | **`NOT STARTED (BLOCKED)`** | `0` echte interviews uitgevoerd. |
| **Gate 3.3 — Paid Pilot Readiness** | **`BLOCKED`** | Wacht op bewezen probleem (3.2), live `+32` test (€50), juridische check overeenkomst/DPA en eigenaarstoestemming. |
| **Gate 3.4 — First Revenue Verified** | **`REVENUE NOT YET VERIFIED`** | Werkelijk gerealiseerde omzet = `€0`. |
| **Gate 3.5 — Phase 4 Handoff** | **`BLOCKED`** | Geen overgang naar Fase 4 zonder geverifieerde betaling én bewezen levering. |

---

## 3. Definitieve Fase 3 Eindconclusie

**`PHASE 3 PREPARATION COMPLETE — CUSTOMER EXECUTION PENDING`**
