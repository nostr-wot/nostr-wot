---
issue: "2027-01-01"
locale: "de"
status: "prepared"
subject: "Nostr WoT SDK 4 ist auf npm verfügbar"
preheader: "Probiere einen lokalen Vertrauensgraphen aus, prüfe deine v3-Importe und sieh dir die neuen Amber-Vorgaben an."
coverageStart: "2026-12-25T09:00:00Z"
coverageEnd: "2027-01-01T09:00:00Z"
timezone: "Europe/Zurich"
---
## SDK 4 mit einem lokalen Vertrauensgraphen ausprobieren

[nostr-wot-sdk 4.0.2](https://www.npmjs.com/package/nostr-wot-sdk/v/4.0.2) und [@nostr-wot/ui 3.1.0](https://www.npmjs.com/package/@nostr-wot/ui/v/3.1.0) sind am 30. Dezember erschienen. Führe mit Node.js 24 den Befehl `npx -y nostr-wot-sdk@4.0.2 demo --json` aus. Nach dem Download verwendet das Beispiel einen künstlichen Graphen und braucht weder Relay noch Signier-App. Alice folgt Bob, Bob folgt Carol. Das Ergebnis sind zwei Schritte.

Wenn du v3 nutzt, beginne mit der [Migrationsanleitung](https://github.com/nostr-wot/nostr-wot-sdk/blob/8def1e7aa2683f6e29c79575ddc3bacfe893b698/docs/package-migration.md). Einen v4-Client erstellst du mit `createClient`. Wenn du die eigenständige Klasse `WoT` behalten möchtest, importiere sie aus `@nostr-wot/wot` und nimm das Paket als direkte Abhängigkeit auf. Wähle ausdrücklich einen lokalen Graphen oder einen gehosteten Oracle. Unterscheide eine nicht verfügbare Abfrage von einer abgeschlossenen Suche, die innerhalb der Grenze keinen Pfad gefunden hat.

Die [Versionshinweise](https://github.com/nostr-wot/nostr-wot-sdk/releases/tag/nostr-wot-sdk%404.0.2) beschreiben auch einen MCP-Server mit Lesezugriff auf SDK-Beispiele, Profile und Entfernungen im Vertrauensgraphen. UI 3.1.0 ergänzt eine optionale geführte Anmeldung mit einer temporären Signierkomponente, einer Backup-Bestätigung und der Profileinrichtung.

## Browser-Erweiterung

Im [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) und bei [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) steht weiterhin die im November veröffentlichte Erweiterung 0.8.25. Die SDK-Versionen ändern die Browser-Erweiterung nicht.

## Amber und Citrine

[Amber 7.3.0](https://github.com/greenart7c3/Amber/releases/tag/v7.3.0) ist am 28. Dezember erschienen. Bei neu eingerichteten Konten unter Android ist die manuelle Freigabe jetzt voreingestellt. Angeforderte Berechtigungen sind auf den Bildschirmen für die Bunker-Verbindung und die Anmeldung zunächst nicht ausgewählt. Prüfe beim Verbinden einer App jede Berechtigung einzeln.

[Citrine 3.4.2](https://github.com/greenart7c3/Citrine/releases/tag/v3.4.2) ist am 29. Dezember erschienen. Unter Android lassen sich mehrere npubs auf einmal eingeben oder eine Folge- oder kuratierte Liste in Access Control importieren. Prüfe die importierten Einträge, bevor du anhand der Liste entscheidest, wer das Relay nutzen darf.
