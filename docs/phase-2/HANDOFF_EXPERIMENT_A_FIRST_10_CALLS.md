# Uitvoeringshandleiding Experiment A — Eerste 10 Echte Klantgesprekken

> **Status:** `READY FOR OWNER APPROVAL` · **Gevoerde gesprekken:** `0 / 10 (ALL NOT CONDUCTED)`  
> **Harde grens:** Geen berichten versturen, niemand bellen en geen testnummer activeren vóór jouw expliciete goedkeuring.

## 1. Exacte Prospectvolgorde (Eerste 10 uit lokale `private/prospects-exp-a.json`)
*Start met de 2 bedrijven met expliciete 24/7 depannage-signalen (`PUBLIC_SERVICE_SIGNAL`), daarna de 8 hoogste prioriteit installateurs op de as Antwerpen–Mechelen–Leuven (leadbrokers `p-14` en `p-15` bewust uitgesloten tot KBO-controle):*
1. `p-04` (Leuven / 24/7 depannage) — `NOT CONDUCTED`
2. `p-09` (Vlaanderen / dringende depannage) — `NOT CONDUCTED`
3. `p-01` (Mechelen–Antwerpen / CV & depannage) — `NOT CONDUCTED`
4. `p-02` (Mechelen–Boom / CV & warmtepompen) — `NOT CONDUCTED`
5. `p-03` (Mechelen–Willebroek / sanitair & CV) — `NOT CONDUCTED`
6. `p-05` (Leuven / CV & depannage) — `NOT CONDUCTED`
7. `p-06` (Antwerpen / lekdetectie & ketelonderhoud) — `NOT CONDUCTED`
8. `p-07` (Antwerpen / loodgieterij & CV) — `NOT CONDUCTED`
9. `p-08` (Vlaanderen / sanitair & CV-onderhoud) — `NOT CONDUCTED`
10. `p-11` (Vlaanderen / CV-onderhoud & depannage) — `NOT CONDUCTED`

*(Open `private/prospects-exp-a.json` lokaal voor bedrijfsnaam en publieke website — nooit naar GitHub kopiëren.)*

## 2. Kernvragen voor een 10–15 min gesprek (Mom Test)
1. *"Wat gebeurt er vandaag met de telefoon als jij en je techniekers op de werf staan?"*
2. *"Hoeveel oproepen per week schat je dat verloren gaan omdat de beller op voicemail komt en meteen de volgende installateur belt?"*
3. *"Hebben jullie ooit een telesecretariaat (bv. Ringphone/Solutel) of antwoorddienst geprobeerd? Wat betaalden jullie en waarom werkt dat wel/niet?"*
4. *"Wat levert één gemiddelde spoeddepannage of nieuw ketelonderhoud op?"*
5. **Betalingstest:** *"Als ik deze week op jullie bestaand nummer (enkel bij geen gehoor) een Vlaamse AI-assistent koppel die binnen 10 sec een SMS stuurt, wil je dit 14 dagen testen voor €250 (verrekend bij verlenging aan €149/€249 per maand)?"*

## 3. Veilig Conceptbericht (1-op-1, pas verzenden na goedkeuring)
> **Onderwerp:** Gemiste spoedoproepen tijdens werfbezoeken  
> Dag [Naam], ik spreek deze week met een tiental Vlaamse CV-installateurs over gemiste oproepen wanneer iedereen op de baan is. Ik bouw een Vlaamse AI-telefoonassistent (EU-hosted, transparant volgens EU AI Act) die enkel opneemt als jullie zelf niet kunnen opnemen en binnen 10 sec een SMS stuurt met postcode en storing. Mag ik je een live testnummer sturen dat je in 2 minuten zelf kunt proberen? Bevalt het, dan draaien we vrijblijvend een 14-dagen pilot voor €250 (verrekend als je daarna doorgaat aan €149/mnd). Groet, Philippe

## 4. Pilotdemonstratie & Werkelijke Belkosten
- **Demo (2 min):** Eerst synthetische preview (`experiments/exp-a-b2b-receptionist/index.html`), daarna (pas na €50 budgetakkoord) live `+32` testnummer bellen (Twilio + Vapi/Retell + ElevenLabs Vlaams, audio-opname UIT, Art. 50 melding AAN, SMS binnen 10 sec).
- **Werkelijke variabele kost:** **~€0,17–€0,20/belminuut** (≈ €0,45–€0,50 per oproep van 2,5 min) + €10/mnd nummer/SMS. Bij €149/mnd (150 min) ≈ **73% brutomarge**; bij €249/mnd (350 min) ≈ **68% brutomarge**.

## 5. Belangrijkste Bezwaren
- **"Klanten willen geen robot."** → Neemt enkel op als alternatief voor voicemail of bezettoon.
- **"AlloBob is €89/mnd."** → Self-serve generieke tool; wij leveren Done-for-You HVAC-triaging + persoonlijke opzet op hun bestaand nummer.
- **"Privacy/GDPR?"** → EU-hosting, Art. 50 melding, geen onnodige audio-opname, standaard DPA.

## 6. Feedbackregistratie & Harde Stopcriteria
Log elk gesprek direct in de lokale browser-CRM (`localStorage`) met urgentiescore (`0–15`), exacte bezwaren en status (`NOT CONDUCTED` → `SPOKEN` → `DEMO` → `PILOT_PAID`).
- **GO / SCALE:** ≥2 betaalde €250 pilots uit eerste 10–30 contacten én ≥1 verlenging naar €149/€249 per maand.
- **ITERATE:** ≥4 positieve demo's maar prijs-/koppelingbezwaar → 1× aanbod bijsturen.
- **KILL:** <3 demo-aanvragen na 30 benaderingen of 0 betaalde pilots na 14 dagen.
