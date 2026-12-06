# Experiment A — Prospect Intelligence & Sales Prioritization Strategy

**Datum:** 2026-12-06 · **Opslaglocatie volledige lijst (gitignored):** `private/FIRST_30_PROSPECTS.json`  
**Publieke PII in deze repository:** `0` (uitsluitend geanonimiseerde ID's en regio-/servicesignalen)  
**Huidige contactstatus alle 30 bedrijven:** **`NOT CONTACTED` (0 gecontacteerd)**

---

## 1. Doelgroepprofiel (ICP — Ideal Customer Profile)

- **Sector:** Vlaamse CV-installateurs, chauffagisten en loodgieters met depannage- en/of periodieke onderhoudsdienst (geen GDPR Art. 9 gezondheidsdata).
- **Optimale omvang:** 2–10 techniekers (groot genoeg om oproepen te missen op de werf en €149–€249/mnd te dragen; klein genoeg om geen voltijdse 24/7 binnendienst te hebben).
- **Uitsluitingen:** Nationale leadbrokers/callcenters (eerst KBO-check voor `p-14` en `p-15`), zuivere groothandels zonder particuliere/kmo-depannage.

---

## 2. Prioriteitsscoremodel (0–100)

> **Disclaimer:** De prioriteitsscore is uitsluitend een rangschikkingshulpmiddel voor de gespreksvolgorde, **géén bewijs** dat een bedrijf dit probleem ervaart of klant wil worden.

| Criterium | Max. punten | Beoordelingsbasis |
|---|---:|---|
| Doelgroepfit (CV/sanitair/depannage Vlaanderen) | 15 | Publieke bedrijfsactiviteit op officiële `.be` website |
| Vermoedelijke probleemernst (spoed/piekdruk) | 20 | 24/7 depannage, snelle interventies, ketelpannes |
| Bereikbaarheid (publiek kanaal aanwezig) | 15 | Publiek telefoonnummer / algemeen contactkanaal |
| Mogelijke waarde van 1 afspraak | 15 | Spoedinterventie (€150–€400) of ketelvervanging/warmtepomp |
| Implementatiecomplexiteit (hoger = eenvoudiger) | 10 | Geschikt voor eenvoudige doorschakeling → SMS (geen ERP-koppeling) |
| Waarschijnlijke interesse | 15 | Zelfstandig/kmo-profiel zonder zichtbaar groot callcenter |
| Concurrentiedruk | 10 | Hoge regionale dichtheid (Antwerpen/Leuven/Gent/Brugge) |

---

## 3. Geanonimiseerd Overzicht Top-10 (Wave 1) & Waves 2–3

Volledige bedrijfsnamen, websites, publieke kanalen en onzekerheden staan uitsluitend lokaal in `private/FIRST_30_PROSPECTS.json`.

| Rang | ID | Regio | Profiel / Publiek signaal | Score | Bewijstype | Status |
|---:|---|---|---|---:|---|---|
| 1 | `p-04` | Leuven / Vlaams-Brabant | 24/7 depannage, CV & verstoppingen | 88 | `PUBLIC_SERVICE_SIGNAL` | `NOT CONTACTED` |
| 2 | `p-09` | Oost-Vlaanderen / Aalst | Focus op dringende CV-depannage & onderhoud | 85 | `PUBLIC_SERVICE_SIGNAL` | `NOT CONTACTED` |
| 3 | `p-16` | Regio Brugge / Damme | Eigen team voor onderhoud & dringende interventies | 84 | `PUBLIC_SERVICE_SIGNAL` | `NOT CONTACTED` |
| 4 | `p-17` | Brugge / West-Vlaanderen | Gespecialiseerde gas-CV service & depannage | 83 | `PUBLIC_SERVICE_SIGNAL` | `NOT CONTACTED` |
| 5 | `p-01` | Mechelen / Antwerpen | CV, sanitair & depannage op drukke as | 81 | `ASSUMPTION` | `NOT CONTACTED` |
| 6 | `p-18` | Gent / Oost- & West-Vl. | Onderhoud & herstelling CV en boilers | 80 | `PUBLIC_SERVICE_SIGNAL` | `NOT CONTACTED` |
| 7 | `p-02` | Mechelen / Boom | CV, warmtepompen & vloerverwarming (hoge orderwaarde) | 79 | `ASSUMPTION` | `NOT CONTACTED` |
| 8 | `p-06` | Antwerpen | Sanitair, lekdetectie & ketelonderhoud | 78 | `ASSUMPTION` | `NOT CONTACTED` |
| 9 | `p-05` | Leuven / Vlaams-Brabant | Lokale CV-installateur met depannage | 77 | `ASSUMPTION` | `NOT CONTACTED` |
| 10 | `p-19` | Gent / Oost-Vlaanderen | Expliciet gepositioneerd op snelle interventies bij pannes | 76 | `PUBLIC_SERVICE_SIGNAL` | `NOT CONTACTED` |

- **Wave 2 (rang 11–20):** 10 geverifieerde Vlaamse BV's/kmo's in Mechelen, Antwerpen, Kortrijk, Roeselare, Genk/Limburg en Oost-Vlaanderen (`p-03`, `p-07`, `p-20` t/m `p-27`) — inzetbaar na evaluatie van Wave 1.
- **Wave 3 (rang 21–28):** 8 aanvullende Vlaamse bedrijven (`p-28`, `p-29`, `p-11`, `p-08`, `p-10`, `p-12`, `p-13`, `p-30`).
- **Verify First (rang 29–30):** `p-14` en `p-15` — eerst KBO-structuur controleren om nationale leadbrokers uit te sluiten.

---

## 4. Hygiëne- & Compliance-regels vóór contact

1. **Deduplicatie:** Alle 30 domeinen zijn uniek en gecontroleerd op `2026-12-06`.
2. **Bel-me-niet-meer-lijst:** Vóór telefonisch contact elk nummer toetsen op `donotcallme.be` (verplicht voor eenmanszaken en aanbevolen voor alle kmo's).
3. **E-mail:** Uitsluitend naar algemene bedrijfsadressen (`info@...`) van rechtspersonen (WER-uitzondering), nooit naar privé-adressen zonder rechtsgrond; altijd directe opt-out voorzien.
