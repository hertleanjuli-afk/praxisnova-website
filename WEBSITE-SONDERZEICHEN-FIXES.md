# Website Sonderzeichen Putzkolonne (Paket B Teil 4)

**Stand:** 2026-04-12
**Repo:** praxisnova-website
**Scope:** Em-dash, en-dash und Prosa-Zeichensalat in user-facing Strings

## Ziel

Die Golden Rules fuer user-facing Content:
- **Kein em-dash** (U+2014, also `—`)
- **Kein en-dash** (U+2013, also `–`)
- Echte Umlaute (ae, oe, ue) nur als ae/oe/ue im Code, im gerenderten Output immer `ä ö ü ß`
- Sie-Form in Kundentexten

Zahlenbereiche wie `5–10 Std.` mit en-dash sind zwar typographisch korrekt in deutscher Prosa, verstossen aber gegen die Projektregel und wurden zu `5 bis 10 Std.` umgebaut.

## Fixes

| Datei | Zeile | Vorher | Nachher |
|---|---|---|---|
| src/config/site.ts | 2 | `(Value Ladder v2.0 — März 2026)` | `(Value Ladder v2.0, Maerz 2026)` |
| src/app/opengraph-image.tsx | 5 | `'PraxisNova AI – KI-Automatisierung für Bau, Handwerk & Immobilien'` | `'PraxisNova AI: KI-Automatisierung für Bau, Handwerk und Immobilien'` |
| src/app/page.tsx | 298 | `Launch-Preis endet in {label} — Jetzt sichern!` | `Launch-Preis endet in {label}. Jetzt sichern!` |
| src/app/automatisierung/page.tsx | 29 | `'Spart 5–10 Stunden Admin / Monat'` | `'Spart 5 bis 10 Stunden Admin / Monat'` |
| src/app/automatisierung/page.tsx | 46 | `'Spart 10–15 Stunden Koordination / Woche'` | `'Spart 10 bis 15 Stunden Koordination / Woche'` |
| src/app/automatisierung/page.tsx | 73, 145 | `KI-Quickcheck buchen — €490` | `KI-Quickcheck buchen: €490` |
| src/app/automatisierung/page.tsx | 140 | `...liegen — mit konkreten Zahlen.` | `...liegen, mit konkreten Zahlen.` |
| src/app/automatisierung/bau/page.tsx | 45 | `10–15 Std.` | `10 bis 15 Std.` |
| src/app/automatisierung/bau/page.tsx | 130 | `10–15 Stunden pro Woche` | `10 bis 15 Stunden pro Woche` |
| src/app/automatisierung/bau/page.tsx | 147, 149 | `KI-Quickcheck buchen — €490` | `KI-Quickcheck buchen: €490` |
| src/app/automatisierung/handwerk/page.tsx | 138 | `6–8 Stunden pro Woche` | `6 bis 8 Stunden pro Woche` |
| src/app/automatisierung/handwerk/page.tsx | 155, 157 | `KI-Quickcheck buchen — €490` | `KI-Quickcheck buchen: €490` |
| src/app/automatisierung/immobilien/page.tsx | 14 | `Score 1–10 anhand von...` | `Score 1 bis 10 anhand von...` |
| src/app/automatisierung/immobilien/page.tsx | 128 | `5–10 Stunden pro Monat` | `5 bis 10 Stunden pro Monat` |
| src/app/automatisierung/immobilien/page.tsx | 146, 148 | `KI-Quickcheck buchen — €490` | `KI-Quickcheck buchen: €490` |
| src/app/ueber-uns/page.tsx | 6 | `'Über uns \| PraxisNova AI – Gründerinnen & Team'` | `'Über uns \| PraxisNova AI: Gründerinnen und Team'` |
| src/app/ueber-uns/page.tsx | 7 | `...Samantha Meyer – KI-Strategie...Handwerk & Immobilien.` | `...Samantha Meyer. KI-Strategie...Handwerk und Immobilien.` |
| src/app/datenschutz/page.tsx | 6 | `Datenschutzerklärung der PraxisNova AI – Informationen...` | `Datenschutzerklärung der PraxisNova AI: Informationen...` |
| src/app/impressum/page.tsx | 6 | `Impressum der PraxisNova AI – Angaben gemäß § 5 TMG...` | `Impressum der PraxisNova AI: Angaben gemäß § 5 TMG...` |
| src/app/potenzialrechner/page.tsx | 35-37 | `'1–5'`, `'6–20'`, `'21–50'` | `'1 bis 5'`, `'6 bis 20'`, `'21 bis 50'` |
| src/app/potenzialrechner/page.tsx | 47-48 | `'5–10 Std.'`, `'10–20 Std.'` | `'5 bis 10 Std.'`, `'10 bis 20 Std.'` |
| src/app/potenzialrechner/page.tsx | 70-72 | `'1–2 Tools'`, `'3–5 Tools'`, `'6–10 Tools'` | `'1 bis 2 Tools'`, `'3 bis 5 Tools'`, `'6 bis 10 Tools'` |
| src/app/potenzialrechner/page.tsx | 383 | `Jetzt KI-Quickcheck buchen — €490` | `Jetzt KI-Quickcheck buchen: €490` |

**Dateien gesamt:** 11
**Zeilen geaendert:** ca. 25

## Blocker: Work-in-Progress in 6 Dateien

Zum Zeitpunkt der Putzkolonne waren folgende 6 Dateien mit uncommitted WIP belegt (Premium-Redesign: Geist Font, refined dark theme). Diese Dateien wurden **nicht angefasst**, damit keine laufende Arbeit ueberschrieben wird:

- `src/app/globals.css` (WIP)
- `src/app/layout.tsx` (WIP) **enthaelt noch en-dashes, Zeile 15 und 24**
- `src/components/Footer.tsx` (WIP)
- `src/components/Nav.tsx` (WIP)
- `src/components/Popup.tsx` (WIP)
- `tailwind.config.js` (WIP)

### Was Angie tun muss

Nach dem Commit der WIP-Aenderungen bitte diese Stellen in `src/app/layout.tsx` nachziehen:

**Zeile 15:**
```diff
-    description: '8,3 Stunden pro Woche verschwendet – wir ändern das. KI-Workshops und Prozessautomatisierung für Bau, Handwerk und Immobilien.',
+    description: '8,3 Stunden pro Woche verschwendet, wir ändern das. KI-Workshops und Prozessautomatisierung für Bau, Handwerk und Immobilien.',
```

**Zeile 24:**
```diff
-    description: '8,3 Stunden pro Woche verschwendet – wir ändern das mit KI.',
+    description: '8,3 Stunden pro Woche verschwendet, wir ändern das mit KI.',
```

Und `Footer.tsx`, `Nav.tsx`, `Popup.tsx` nach dem Commit nochmal mit

```bash
grep -rnE "[—–]" src/
```

pruefen, falls en-/em-dashes im Premium-Redesign hinzugekommen sind.

## Was NICHT angefasst wurde (bewusst)

- `&` als HTML-Entity oder logisches Trennzeichen bleibt erlaubt (`Bau & Handwerk` steht nicht auf der Verbot-Liste). Wurde trotzdem teilweise zu `und` umgebaut wo es natuerlicher klang, aber nicht zwanghaft.
- Echte Umlaute (ä ö ü ß) im Quellcode sind OK und wurden beibehalten.
- URL-Slugs wie `/ueber-uns` bleiben ASCII, das ist Web-Standard und hat nichts mit der Golden Rule zu tun.
- Mittelstrich-Bindestriche (ASCII `-`) bleiben erlaubt, z.B. `KI-Quickcheck`.

## Verifikation nach dem Commit

```bash
cd /Users/anjulihertle/praxisnova-website
grep -rnE "[—–]" src/  # sollte nur layout.tsx-Treffer liefern (WIP)
```

Nach dem Merge der WIP-Aenderungen und des layout.tsx-Fix sollte das Kommando **keine Treffer** mehr liefern.
