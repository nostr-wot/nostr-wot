---
issue: "2026-12-04"
locale: "de"
status: "prepared"
subject: "Citrine 3.3.5 und der aktuelle Nostr WoT Versionsstand"
preheader: "Verifizierte Veröffentlichungen vom 27. November bis 4. Dezember und ein praktischer Passkey-Migrationsleitfaden."
coverageStart: "2026-11-27T09:00:00Z"
coverageEnd: "2026-12-04T09:00:00Z"
timezone: "Europe/Zurich"
---

## Die veröffentlichten Nostr WoT Versionen bleiben diese Woche unverändert

Das genaue Belegfenster dieser Ausgabe reicht vom 27. November um 09:00 UTC bis zum 4. Dezember um 09:00 UTC. Der [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) führt Nostr WoT Extension 0.8.25 mit einer Aktualisierung vom 11. November. [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) führt Version 0.8.25 mit einer Aktualisierung vom 12. November. Beide Veröffentlichungen liegen vor diesem Fenster.

Die npm-Registry führt [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), veröffentlicht am 12. November, und [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), veröffentlicht am 15. November. Die veröffentlichten Änderungsprotokolle stimmen mit diesen Versionen überein. Während der sieben Tage dieser Ausgabe erschien keine neue Erweiterung und kein neues SDK-Paket.

## Citrine 3.3.5 verringert die Hintergrundarbeit

[Citrine 3.3.5](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.5) wurde am 27. November um 10:04 UTC veröffentlicht. Die Version reduziert Häufigkeit und Aktivität von Hintergrundprozessen, lässt den Tor-Dienst nur bei Bedarf laufen und schaltet bestimmte Hintergrundfunktionen im Energiesparmodus des Geräts ab.

Die 3.3-Reihe stellte Citrines integrierte Tor-Unterstützung auf Arti um, ergänzte authentifizierten lokalen SOCKS-Zugriff und bewahrte vorhandene onion-Adressen während der Migration. Außerdem wurden doppelte Ereignisse in der Datenbank bereinigt. Unsere [belegte Citrine-Analyse](https://nostrwot.com/news/2026-12-01/citrine-3-3-tor-and-battery) erklärt die Abfolge und die Grenzen der Prüfung.

Diese Ergebnisse stammen aus Versionshinweisen und Quellcode. Wir haben die APK nicht installiert, ihre separate Signatur nicht geprüft, keine Migration mit aktiven Relays durchgeführt und keinen Akkutest reproduziert. Sichern Sie Citrine-Daten vor dem Update und prüfen Sie danach die erwarteten Relays und die onion-Adresse.

## Leitfaden: ein kompatibles Passkey-Konto migrieren

Unser [Passkey-Migrationsleitfaden](https://nostrwot.com/guides/migrate-passkey-account-to-nostr-wot) zeigt, wie dieselbe öffentliche Nostr-Identität erhalten bleibt und ein neuer Nostr WoT Passkey hinzugefügt wird. Starten Sie die Wiederherstellung auf der ursprünglichen Passkey-Domain, bestätigen Sie den erwarteten npub, fügen Sie den neuen Zugang hinzu und testen Sie ihn, bevor Sie sich darauf verlassen.

Der Vorgang hängt von einem kompatiblen PRF-Passkey und dem Wiederherstellungsformat des ursprünglichen Anbieters ab. Er ist keine universelle Passkey-Übertragung. Behalten Sie den ursprünglichen Wiederherstellungsweg, bis der neue Zugang erfolgreich getestet wurde.
