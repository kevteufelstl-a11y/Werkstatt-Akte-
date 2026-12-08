# Passt das von Capacitor erzeugte Android-Projekt an: keine Cloud-Sicherung, App-Symbol, Signatur, Versionsnummer
import sys, os, re, shutil
a = sys.argv[1]
man = a + '/app/src/main/AndroidManifest.xml'
m = open(man, encoding='utf-8').read()
# Daten bleiben nur auf dem Gerät: keine automatische Google-Sicherung der App-Daten
m = m.replace('android:allowBackup="true"', 'android:allowBackup="false"')
m = m.replace('</manifest>', '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>')
open(man, 'w', encoding='utf-8').write(m)

res = a + '/app/src/main/res'
for d in os.listdir('android-res'):
    for f in os.listdir('android-res/' + d):
        os.makedirs(res + '/' + d, exist_ok=True)
        shutil.copy('android-res/%s/%s' % (d, f), '%s/%s/%s' % (res, d, f))
bg = res + '/values/ic_launcher_background.xml'
if os.path.exists(bg):
    open(bg, 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#08090b</color>\n</resources>\n')

g = a + '/app/build.gradle'
s = open(g, encoding='utf-8').read()
s = re.sub(r'versionCode \d+', 'versionCode Integer.parseInt(System.getenv("VERSION_CODE") ?: "1")', s)
s = re.sub(r'versionName "[^"]*"', 'versionName (System.getenv("VERSION_NAME") ?: "1.0")', s)
s += '''
// Signatur aus der Bauanleitung (GitHub Actions)
if (System.getenv("KS_FILE")) {
    android.signingConfigs.create("werkstatt") {
        storeFile file(System.getenv("KS_FILE"))
        storePassword System.getenv("KS_PASS")
        keyAlias System.getenv("KEY_ALIAS")
        keyPassword System.getenv("KS_PASS")
    }
    android.buildTypes.release.signingConfig android.signingConfigs.werkstatt
}
'''
open(g, 'w', encoding='utf-8').write(s)
print('Android-Projekt angepasst')
