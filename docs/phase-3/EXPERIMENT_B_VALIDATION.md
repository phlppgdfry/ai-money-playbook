# Experiment B — RingValue / GemID Secundaire Validatie (Phase 3J)

**Datum:** 2026-12-06 · **Status:** `ITERATE (BEPERKT TOT EVALUATIEPROTOCOL — GEEN IOS-APP, GEEN BETAALDE ADS)`  
**Budget uitgegeven:** `€0` · **Gerealiseerde omzet:** `€0`

---

## 1. Herbeoordeling Marktdata & Appfigures-Toegang

- **Live Appfigures-sync geverifieerd (`data/niches.json` & `data/evidence.json`, 2026-12-01):**
  - Eigen portfolio (`ReflectBuddy`) via macOS `launchd` actief: **RingSizer** rankt live `#1` op `'ring size tool'` en `#6` op `'ring size chart'` (VS iOS).
  - Dit biedt een reëel organisch distributievoordeel (€0 CAC voor eerste in-app kliktest), maar **bewijst géén betalingsbereidheid** voor sieraden- of keurmerkherkenning.
- **Externe marktwaarschuwing (RevenueCat 2025/2026):** consumenten-AI-apps churnen ~30% sneller; zonder organische distributie maakt betaalde acquisitie (ASA/UGC >€12 CAC) een €9,99 credit-bundel direct verlieslatend.

---

## 2. Rechtmatig Foto-Evaluatieprotocol (Stap 1 — Uitvoeren vóór elke code)

> **Harde compliance-regel:** Claim **NOOIT** dat fotoherkenning de echtheid, het exacte karaatgehalte of de marktwaarde van een sieraad kan bewijzen. Elk resultaat moet expliciet onzekerheid tonen (*"Indicatieve keurmerkgids — geen juweliers- of verzekeringstaxatie"*).

- **Samenstelling evaluatieset (20 foto's, 100% rechtmatig: eigen macrofoto's of CC0/Wikimedia publiek domein):**
  - 8 duidelijke macrofoto's van echte stempels (`585`, `750`, `925`, `375`).
  - 6 moeilijke/realistische foto's (krassen, reflectie, scheve hoek, half versleten stempel).
  - 6 negatieve/controlefoto's (onscherp, geen stempel zichtbaar, nep/modejuweel zonder stempel).
- **Foutenanalyse-criteria & Harde Poort:**
  - **Juiste stempellezing (duidelijke set):** moet **≥85%** halen.
  - **Veilige onzekerheidsweigering (negatieve/onscherpe set):** moet **100%** weigeren om een karaat of waarde te gokken (*"Stempel niet betrouwbaar leesbaar — neem een scherpere macrofoto of raadpleeg een erkende juwelier"*).
  - **STOP-regel:** Haalt een vision-model (bv. Gemini Flash Vision) deze drempel niet → **DIRECT KILL** (geen iOS-bouw).

---

## 3. Kostenraming per Scan & Herziening Smoke-Test

| Kostenpost | Raming (dec 2026) |
|---|---|
| Vision LLM call (1 gecomprimeerde macrofoto + korte JSON-uitleg) | ~€0,002 – €0,015 per scan |
| 10-scan credit-bundel (€9,99 bruto → €8,49 na 15% Apple Small Business) | API-kost ~€0,05 – €0,15 → **>95% technische marge na Apple** |
| Grootste financiële risico | **Niet** de API-kost, maar **retentie, refunds (3%+) en acquisitie (CAC)**. |

- **Herziene Smoke-Test (`experiments/exp-b-ringvalue/index.html`):**
  - Alleen activeren **na** het slagen van de 20-foto nauwkeurigheidstest én **na** eigenaarstoestemming.
  - Subtiele, niet-intrusieve in-app kaart in RingSizer (0€ ad-spend) met klikmeting naar prijsvoorkeur (€9,99 bundel vs. €39,99/jaar).
  - **Poort:** ≥8% doorklik + ≥6% prijsvoorkeur na 500+ vertoningen → overweeg 10-dagen MVP. Onder 3% klik → **KILL**.

## 4. Beslissing Experiment B (Phase 3J)
**Is een grotere gecontroleerde validatie nu zinvol?** **NEE — NOG NIET.** Experiment A heeft de snelste weg naar eerste echte euro's (€250 B2B pilot). Houd Experiment B geparkeerd op **Stap 1 (20-foto test, €0–€5)** en start geen iOS-app of advertenties zolang Experiment A in klantvalidatie zit.
