# Phase 3 — Belgische Commerciële & Juridische Compliance (Phase 3B)

> **Belangrijke disclaimer:** Dit document bundelt actuele, officiële publieke Belgische en Europese regelgeving (gecontroleerd op `2026-12-06`), maar vormt **géén formeel juridisch of fiscaal advies** en impliceert geen juridische goedkeuring.

---

## OWNER GATE — EMPLOYMENT & BENEFITS (VERPLICHTE POORT VÓÓR START)

> **STOP-REGEL:** De eigenaar moet vóór het starten van commerciële activiteiten (inclusief actieve commerciële verkoop, contracten of facturatie) de gevolgen voor een eventuele werkloosheids- of inschakelingsuitkering en ondernemingsstatuut **vooraf schriftelijk laten bevestigen** door de bevoegde instantie (uitbetalingsinstelling HVW/vakbond + RVA, en sociaal verzekeringsfonds).  
> **Veronderstel niet** dat commerciële exploitatie automatisch is toegestaan omdat softwareontwikkeling of marktonderzoek al plaatsvond.

---

## 1. Wat op basis van officiële bronnen algemeen vaststaat (België, 2026)

| Domein | Algemene regel (officiële bron) | Bron |
|---|---|---|
| **RVA "Springplank naar zelfstandige"** | Laat bijberoep met behoud van werkloosheidsuitkering toe voor max. **12 maanden** onder strikte voorwaarden (o.a. geen hoofdberoep in laatste 6 jaar, persoonlijke uitoefening zonder personeel/onderaanneming, beschikbaarheid voor arbeidsmarkt, inkomensplafond). **VERPLICHT voorafgaand aan te vragen** via RVA-formulieren **C1** en **C1C** via HVW/vakbond. Starten zonder voorafgaande aangifte riskeert sancties en terugvordering. | `rva.be` (Infoblad T158), `vlaanderen.be`, `vlaio.be`, `vdab.be` |
| **KBO & BTW-regels** | Commerciële activiteit vereist inschrijving in de Kruispuntbank van Ondernemingen (KBO) via ondernemingsloket en activatie BTW-nummer. Onder €25.000 jaaromzet (stijgt naar €26.000 in 2027) is de btw-vrijstellingsregeling voor kleine ondernemingen (art. 56bis) mogelijk, maar men blijft btw-plichtig. | `financien.belgium.be`, `belgium.be` |
| **Verplichte Peppol B2B e-facturatie (sinds 1 jan 2026)** | **VERPLICHT voor ALLE Belgische B2B-facturen** — **OOK onder de €25.000 btw-vrijstellingsregeling en OOK in bijberoep.** Klassieke PDF per e-mail volstaat niet voor B2B-pilots/abonnementen. Elke btw-plichtige onderneming moet ook Peppol-facturen kunnen ontvangen. | `e-invoice.be`, FOD Financiën |
| **B2B Direct Marketing (E-mail & Bellen)** | E-mail naar algemene bedrijfsadressen van rechtspersonen (`info@...`) valt onder de WER B2B-uitzondering (mits relevant + directe opt-out). Persoonlijke zakelijke e-mails (`voornaam.naam@...` of eenmanszaken) zijn persoonsgegevens onder GDPR (vereisen rechtsgrond + transparantie). Voor bellen geldt opt-out én **verplichte controle van de Bel-me-niet-meer-lijst** (`donotcallme.be`), zeker bij eenmanszaken en kleine kmo's. | `gegevensbeschermingsautoriteit.be`, `economie.fgov.be`, `donotcallme.be` |
| **EU AI Act Art. 50 (AI-telefonietransparantie)** | Natuurlijke personen die met een AI-systeem interageren moeten **vooraf en duidelijk** geïnformeerd worden dat zij met AI spreken (eerste zin van elk gesprek). | EU AI Act Art. 50 (`europa.eu`) |
| **Gespreksopnames & Databewaring (GBA/GDPR)** | Opnemen van telefoongesprekken vereist voorafgaande melding en een geldige GDPR-rechtsgrond (Art. 6). **Standaardbeleid Experiment A:** audio-opname **UIT**, enkel realtime transcript → SMS-samenvatting met korte bewaartermijn (max. 14 dagen). | `gegevensbeschermingsautoriteit.be` |
| **Verwerkersovereenkomsten (DPA)** | Bij inzet van Twilio, Vapi en ElevenLabs treedt de leverancier op als verwerker voor de B2B-klant en zijn telefonie-/AI-providers subverwerkers. Zowel een DPA met de klant als getekende subverwerker-DPA's (met EU SCC's / EU data residency waar mogelijk) zijn vereist vóór live klantdata. | GDPR Art. 28, provider DPA's |
| **Twilio `+32` Regulatoire Bundel** | Belgische telecomregels vereisen via Twilio een goedgekeurde **Regulatory Compliance Bundle** met lokaal Belgisch adresbewijs vóór toewijzing van een `+32` nummer. | `twilio.com` |
| **Beroepsaansprakelijkheid** | Voor een AI-telefoniedienst is beroepsaansprakelijkheidsverzekering (BA Uitbating / BA Beroep) sterk aanbevolen vóór schaling, naast contractuele aansprakelijkheidsbeperking in de pilotovereenkomst (zeker i.v.m. gemiste spoedoproepen). | Algemeen Belgisch ondernemingsrecht |

---

## 2. Wat afhankelijk is van de persoonlijke situatie van de eigenaar
- Huidig arbeidsmarkt- of uitkeringsstatuut (werkloosheid, inschakelingsuitkering, loondienst of zelfstandig hoofd-/bijberoep).
- Keuze rechtsvorm (eenmanszaak in bijberoep/hoofdberoep vs. BV) en btw-regime (vrijstelling <€25k vs. normaal 21%).
- Eventuele cumulatiegrenzen van netto belastbare inkomsten met een uitkering.

## 3. Wat de eigenaar expliciet moet bevestigen vóór commerciële start
1. Schriftelijke bevestiging van uitbetalingsinstelling (HVW/vakbond) / RVA (formulieren C1/C1C indien van toepassing) dat commerciële prospectie en pilotfacturatie toegestaan zijn.
2. Actief KBO-nummer, BTW-nummer en Peppol-facturatietool (verzend- en ontvangstklaar).
3. Juridische/boekhoudkundige controle van pilotovereenkomst, DPA en beroepsaansprakelijkheidsverzekering.

## 4. Acties die voorlopig GEBLOKKEERD zijn
- **GEBLOKKEERD:** Verzenden van commerciële e-mails, LinkedIn-berichten of koude telefoontjes naar `FIRST_30_PROSPECTS`.
- **GEBLOKKEERD:** Aankopen van Belgisch `+32` nummer of activeren betaalde voice-API's (€50–€150 budget).
- **GEBLOKKEERD:** Ondertekenen van klantovereenkomsten, uitsturen van facturen of ontvangen van klantbetalingen.
