# Werkstatt-Akte

Digitales Fahrzeuggedächtnis für die Kfz-Werkstatt – Android-App (APK) für Handy und Tablet.
**Alle Kundendaten und Fotos bleiben lokal auf dem Gerät.** Dieses Repository enthält nur den Programmcode.

Einrichtung und Installation: siehe [ANLEITUNG.md](ANLEITUNG.md).

## Funktionen
- Fahrzeug aufnehmen: Kennzeichen oder Fahrzeugschein fotografieren, Texterkennung direkt auf dem Handy (Google ML Kit, offline)
- Fahrzeugschein: Kennzeichen, Hersteller, Modell, Typ, HSN/TSN, FIN, Erstzulassung, Hubraum, Leistung, Kraftstoff, Reifen
- Fahrzeugakte mit Historie, Bemerkungen mit Fotos, Reifendruck/Profiltiefe/Kilometerstand (auch per Foto)
- Technische Werte mit Prüfstatus und Übernahme nur bei baugleichen Fahrzeugen, Schwachstellen, Checklisten, Erinnerungen, Suche
- Fotos nur in der App (nie in der Galerie), Sicherung als ZIP, Update-Abfrage beim Start
- Optional KI (eigener Anthropic-API-Schlüssel) für genaueres Auslesen und den Werkstattassistenten

## Aufbau
- `index.html`, `app.js` – die App; `vendor/` – JSZip; `fonts/` – Schriften
- `make_www.mjs`, `patch_android.py`, `capacitor.config.json` – Android-Hülle (Capacitor)
- `.github/workflows/apk.yml` – baut die APK und veröffentlicht sie unter Releases
- `signing/werkstatt.p12` – Signier-Schlüssel nur für den privaten Gebrauch (kein Passwortschutz im Repository; vor einer Weitergabe der App einen neuen, geschützten Schlüssel erzeugen)
- `tests/app.test.cjs` – Oberflächentest (`npm i jsdom fake-indexeddb` und `node tests/app.test.cjs`)
