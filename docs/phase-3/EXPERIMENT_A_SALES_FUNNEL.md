# Experiment A — Sales Funnel, CRM-Integriteit & Landing Page / Hosting Audit (Phase 3G & 3H)

**Datum:** 2026-12-06 · **Live CRM-items in publieke repo:** `0` (100% privé in browser-`localStorage`)

---

## 1. Phase 3G — Geüpgradede Sales Pipeline (18 Statussen & Dataintegriteit)

De bestaande CRM in `site/index.html`, `site/app.js` en `data/pipeline.json` is uitgebreid (getest in `tests/playbook.test.mjs`) zonder onnodige nieuwe backend:

- **Alle 18 verplichte statussen actief:** `RESEARCHED`, `CONTACT READY`, `APPROVED FOR CONTACT`, `CONTACTED`, `REPLIED`, `DISCOVERY BOOKED`, `DISCOVERY COMPLETED`, `QUALIFIED`, `DEMO REQUESTED`, `DEMO COMPLETED`, `PROPOSAL SENT`, `NEGOTIATING`, `PILOT ACCEPTED`, `PAID`, `PILOT ACTIVE`, `PILOT COMPLETED`, `LOST`, `FOLLOW-UP`.
- **Verplichte velden per record:** datum, status, bron/gebeurtenis, eigenaar volgende actie, vervolgdatum, potentiële dealwaarde (€), werkelijk ontvangen betaling (€), experimentkosten (€), verliesreden, klantfeedback.
- **5 Dataintegriteit-provenance labels:**
  1. `OWNER_FACT` — door de eigenaar geregistreerd feit.
  2. `CONNECTOR_VERIFIED` — door een connector/bank/betaalprovider bevestigde gebeurtenis.
  3. `UNCONFIRMED_PAYMENT` — handmatig ingevoerde, nog niet bevestigde betaling (telt **niet** als geverifieerde omzet!).
  4. `HYPOTHESIS` — commerciële aanname.
  5. `AI_SUGGESTION` — voorstel zonder menselijke verificatie.

### Gedocumenteerde beperkingen van `localStorage`
- **Duurzaamheid:** data leeft enkel in één browserprofiel; het wissen van browsergegevens wist de CRM.
- **Synchronisatie:** geen automatische sync tussen toestellen en geen gedeelde multi-user backend.
- **Mitigatie (zonder voorbarige backend):** gebruik de knop **`Exporteer lokale CRM (JSON)`** na elke gespreksessie en bewaar de export lokaal buiten Git (`private/`). Bouw pas een echte database/backend zodra ≥5 betalende klanten actief zijn.

---

## 2. Phase 3H — Landing Page Audit (`experiments/exp-a-b2b-receptionist/index.html`)

| Auditpunt | Status vóór Fase 3 | Verbetering uitgevoerd in Fase 3 |
|---|---|---|
| Vertrouwen & eerlijkheid | Goed (DEMO-banner, geen neplogo's/testimonials) | Expliciete footer dat 0 pilots actief zijn en geen nepstatistieken gebruikt worden. |
| Duidelijke prijsstelling & voorwaarden | Basis (€250 / €149 / €249) | Aangescherpt met incl. 21% btw (€302,50), 150-min limiet, 1 workflow, stopprocedure en **geen stilzwijgende verlenging**. |
| Eén primaire CTA | 1 demoknop | Behouden als enige primaire CTA (`Simuleer gemiste ketelstoring`) met `aria-controls` en `aria-live="polite"`. |
| Privacyverklaring & EU AI Act Art. 50 | Korte bullet | Volwaardige sectie over Art. 50-melding, audio-opname UIT, 14-dagen bewaartermijn en verplichte DPA. |
| Mobiele weergave, snelheid & toegankelijkheid | Goed, lichtgewicht HTML | Semantische `<header>`, `<footer>`, `aria-labelledby`, `focus-visible` ring en mobiele 1-koloms grid (`<=760px`). |
| Formulieren & conversiemeting | Geen live formulier | Bewust **geen onveilig live PII-formulier** geactiveerd op GitHub Pages. |

---

## 3. Hostingcontrole & Minimale Migratiespecificatie (Commerciële Pilotpagina)

- **Conclusie audit:** GitHub Pages (`phlppgdfry.github.io/ai-money-playbook/`) is uitstekend voor het openbare onderzoeksdashboard en de synthetische demo, maar **ongeschikt** als definitieve commerciële B2B-website met formulieren, betaallinks en verwerking van echte klantgegevens (geen eigen bedrijfsdomein, statische publieke repo, geen server-side validatie).
- **Minimale migratiespecificatie (PAS activeren na eigenaarstoestemming + ≥3 gekwalificeerde prospects):**
  1. **Eigen `.be`-domein** (~€10–€15/jaar) + professioneel zakelijk e-mailadres (`info@<domein>.be`).
  2. **EU-gehoste statische hosting** (bv. Cloudflare Pages / Vercel EU-regio) met HTTPS, privacyverklaring, KBO-/BTW-nummer en contactgegevens in footer (wettelijk verplicht op Belgische bedrijfswebsites, WER Boek XII).
  3. **Facturatie & Betaling:** Belgische Peppol-facturatietool (bv. Billit, Accountable, Yuki of Dexxter) + zakelijke bankrekening. Geen eigen custom betaalbackend bouwen voor de eerste 5 pilots.
  4. **Geen betaalde hosting geactiveerd in deze fase** (wacht op eigenaarstoestemming).
