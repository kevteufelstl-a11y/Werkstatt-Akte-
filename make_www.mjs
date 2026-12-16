// Kopiert nur die App-Dateien nach www/ (für die APK)
import { cpSync, mkdirSync, rmSync, existsSync, writeFileSync } from 'node:fs';
rmSync('www', { recursive: true, force: true }); mkdirSync('www');
for (const f of ['index.html', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'fonts', 'img', 'vendor'])
  cpSync(f, 'www/' + f, { recursive: true });
// Capacitor-Brücke (für Kamera, Texterkennung, Teilen) passend zur installierten Version
const core = 'node_modules/@capacitor/core/dist/capacitor.js';
if (existsSync(core)) cpSync(core, 'www/vendor/capacitor.js'); else console.warn('Achtung: @capacitor/core fehlt');
// Versionsnummer für die Update-Prüfung (kommt aus GitHub Actions)
const code = Number(process.env.VERSION_CODE || 0), name = process.env.VERSION_NAME || 'Entwicklerversion';
writeFileSync('www/build.js', `window.WA_BUILD=${JSON.stringify({ code, name })};\n`);
console.log('www/ bereit, Version', name);
