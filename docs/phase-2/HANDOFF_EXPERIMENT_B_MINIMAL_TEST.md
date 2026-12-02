# Minimale Testhandleiding Experiment B — RingValue / GemID (€0–€30, Geen MVP, Geen Ads)

> **Status:** `ITERATE / SECUNDAIR EXPERIMENT` · **Geen iOS-app bouwen, geen advertentiebudget activeren.**

## Doel
Bewijzen of (1) foto-AI betrouwbaar genoeg goud-/zilverkeurmerken herkent zonder misleidende taxaties en (2) bestaande RingSizer-gebruikers klik- en betaalintentie tonen voor een €9,99 credit-bundel.

## Stap 1 — Eigen 20-Foto Evaluatieset (€0–€5 API-kost, geen publicatie)
1. Verzamel 15–20 eigen of rechtmatig publieke macrofoto's van sieraden/keurmerken (`585`, `750`, `925`, `14K`, plus 4–5 onscherpe of ongestempelde controlefoto's).
2. Test ze tegen Gemini 2.5 Flash Vision met strenge prompt: geef stempel, onzekerheidsscore en weiger een karaatgarantie bij onscherpte.
3. **Poortcriterium:** ≥85% juiste stempellezing én 100% weigering van valse zekerheid op de controlefoto's. Zo niet → **KILL**.

## Stap 2 — Gratis RingSizer Cross-Promo Kliktest (€0, pas na Stap 1 + goedkeuring)
1. Voeg na goedkeuring één subtiele kaart toe in RingSizer naar de transparante smoke-test pagina (`experiments/exp-b-ringvalue/index.html`, met duidelijke niet-taxatie disclaimer en zonder nepbetalingen).
2. Meet gedurende 14 dagen: unieke klikken, voorkeur tussen **€9,99 eenmalig (10 scans)** vs. **€39,99/jaar**, en vrijwillige opt-in.
3. **Stopcriteria:**
   - **GO (10-dagen MVP):** ≥8% klikintentie + ≥6% prijsvoorkeur + geslaagde Stap 1 (≥85%).
   - **KILL:** <3% klikintentie na 500+ vertoningen of <75% herkenning in Stap 1.
