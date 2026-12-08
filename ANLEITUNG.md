# Werkstatt-Akte – Einrichtung (einmalig, am Handy)

## Schritt 1: Repository
Das Repository `Werkstatt-Akte-` ist öffentlich – so kann die App selbst nach Updates suchen. Darin steht nur der Programmcode, **keine Kundendaten** (die liegen nur in der App auf deinem Handy). Bitte öffentlich lassen.

## Schritt 2: Geheimnis für den Signier-Schlüssel hinterlegen
Der Schlüssel liegt verschlüsselt im Ordner `signing/`. Das Passwort dazu hast du von Claude bekommen.
**Speichere das Passwort zusätzlich sicher ab** (z. B. Passwort-Manager). Ohne es gibt es keine Updates mehr.
1. Im Repository: **Settings** → **Secrets and variables** → **Actions**.
2. **New repository secret** → Name: `KEYSTORE_PASS` → Wert: das Passwort → **Add secret**.

## Schritt 3: Erste Version bauen
1. Oben auf **Actions** → links **APK bauen** → **Run workflow** → grüner Knopf **Run workflow**.
2. 5–10 Minuten warten, bis der Lauf einen grünen Haken hat. Bei rotem Kreuz: roten Schritt öffnen, Text an Claude schicken.

## Schritt 4: App installieren
1. Im Repository rechts **Releases** → neueste Version → **Werkstatt-Akte.apk** herunterladen.
2. Datei öffnen, „Installation aus unbekannten Quellen“ für Chrome erlauben, **Installieren**.
3. Auf dem Tablet genauso.

## Updates
Jede Änderung im Repository baut automatisch eine neue Version. Beim Öffnen fragt die App:
**„Ja, updaten“** oder **„Alte Version behalten“**. Bei „Ja“ lädt Chrome die neue APK – Meldung antippen, **Installieren**. Daten und Fotos bleiben erhalten.

## Datensicherung
Alle Daten liegen nur auf dem Gerät. In der App unter **Mehr → Datensicherung** regelmäßig eine Sicherung erstellen
und z. B. in Google Drive ablegen. Mit derselben Datei überträgst du die Daten aufs Tablet („Sicherung einspielen“).
Wichtig: Wird die App deinstalliert, sind die Daten ohne Sicherung weg.
