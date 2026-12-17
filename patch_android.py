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
    open(bg, 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#00000000</color>\n</resources>\n')

# Handy-KI (ML Kit GenAI) braucht mindestens Android 8 (API 26)
vg = a + '/variables.gradle'
if os.path.exists(vg):
    v = open(vg, encoding='utf-8').read()
    v = re.sub(r'minSdkVersion\s*=\s*\d+', 'minSdkVersion = 26', v)
    open(vg, 'w', encoding='utf-8').write(v)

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

# Drucken: kleines eigenes Plugin (Android-Druckdialog, auch "Als PDF speichern")
jd = a + '/app/src/main/java/de/kevin/werkstattakte'
os.makedirs(jd, exist_ok=True)
open(jd + '/PrinterPlugin.java', 'w', encoding='utf-8').write('''package de.kevin.werkstattakte;

import android.content.Context;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Printer")
public class PrinterPlugin extends Plugin {
    private WebView printView;

    @PluginMethod
    public void print(final PluginCall call) {
        final String html = call.getString("html", "");
        final String name = call.getString("name", "Kleinwerk");
        getActivity().runOnUiThread(() -> {
            try {
                WebView w = new WebView(getActivity());
                printView = w;
                w.setWebViewClient(new WebViewClient() {
                    @Override
                    public void onPageFinished(WebView view, String url) {
                        try {
                            PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                            PrintDocumentAdapter ad = view.createPrintDocumentAdapter(name);
                            pm.print(name, ad, new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
                            call.resolve();
                        } catch (Exception e) {
                            call.reject(String.valueOf(e.getMessage()));
                        }
                    }
                });
                w.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null);
            } catch (Exception e) {
                call.reject(String.valueOf(e.getMessage()));
            }
        });
    }
}
''')
# Erlaubnis für Benachrichtigungen (Android 13+), nötig für die Anzeige während der Probefahrt-Erkennung
open(jd + '/HinweisePlugin.java', 'w', encoding='utf-8').write('''package de.kevin.werkstattakte;

import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;

@CapacitorPlugin(name = "Hinweise", permissions = { @Permission(strings = { "android.permission.POST_NOTIFICATIONS" }, alias = "hinweise") })
public class HinweisePlugin extends Plugin {}
''')
# Ortung sparsamer: alle 8 Sekunden statt jede Sekunde
svc = 'node_modules/@capacitor-community/background-geolocation/android/src/main/java/com/equimaps/capacitor_background_geolocation/BackgroundGeolocationService.java'
t = open(svc, encoding='utf-8').read()
assert t.count('setInterval(1000)') == 1 and t.count('setMaxWaitTime(1000)') == 1, 'Ortungs-Plugin hat sich geaendert'
t = t.replace('setInterval(1000)', 'setInterval(8000)').replace('setMaxWaitTime(1000)', 'setMaxWaitTime(8000)')
open(svc, 'w', encoding='utf-8').write(t)
# Name des Benachrichtigungs-Kanals
st = res + '/values/strings.xml'
x = open(st, encoding='utf-8').read()
x = x.replace('</resources>', '    <string name="capacitor_background_geolocation_notification_channel_name">Probefahrt-Erkennung</string>\n</resources>')
open(st, 'w', encoding='utf-8').write(x)

ma = jd + '/MainActivity.java'
open(ma, 'w', encoding='utf-8').write('''package de.kevin.werkstattakte;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PrinterPlugin.class);
        registerPlugin(HinweisePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
''')
print('Drucken-Plugin eingebaut')
