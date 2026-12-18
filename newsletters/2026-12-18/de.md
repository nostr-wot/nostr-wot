---
issue: "2026-12-18"
locale: "de"
status: "prepared"
subject: "Amber 7, NIP-82 und ein LNbits-Wallet-Leitfaden"
preheader: "Verifizierte Releases und praktische Nostr-Änderungen vom 11. bis 18. Dezember."
coverageStart: "2026-12-11T09:00:00Z"
coverageEnd: "2026-12-18T09:00:00Z"
timezone: "Europe/Zurich"
---
## Die Nostr WoT-Versionen bleiben unverändert

Das genaue Evidenzfenster dieser Ausgabe reicht vom 11. Dezember um 09:00 UTC bis zum 18. Dezember um 09:00 UTC. Im [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) und bei [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) ist jeweils Nostr WoT Extension 0.8.25 aufgeführt, aktualisiert am 12. November. npm führt [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), veröffentlicht am 12. November, und [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), veröffentlicht am 15. November. In diesem Zeitraum wurde keine neue Erweiterung und kein neues SDK-Paket veröffentlicht.

## Amber 7 erweitert das Signieren über Android hinaus

Amber veröffentlichte am 14. Dezember [7.0.0](https://github.com/greenart7c3/Amber/releases/tag/v7.0.0) und später am selben Tag [7.0.1](https://github.com/greenart7c3/Amber/releases/tag/v7.0.1). Das Release ergänzt Signieranwendungen für Windows, macOS und Linux sowie einen Kommandozeilen-Client. Desktop-Anfragen können öffentliche Relays, ein lokales WebSocket-Relay oder einen lokalen NIP-5F-Socket verwenden. Android erhält außerdem einen Proxy-Pfad zu einem Bunker und strengere Prüfungen für Anfragen.

Betreiber sollten 7.0.1 verwenden, da diese Version eine falsche Android-Absturzmeldung behebt, die entsteht, wenn der Telefonhersteller den Verbindungsdienst beendet. Die Prüfung bestätigte die öffentlichen Release-Einträge und Quellcode-Tags. Die Pakete wurden nicht installiert oder ausgeführt. Eine neue Installation sollte deshalb das heruntergeladene Artefakt prüfen und Freigaben zuerst mit einer Wegwerfidentität testen.

## NIP-82 definiert Ereignisse für Software-Releases

[NIP-82](https://github.com/nostr-protocol/nips/blob/8efedb126340e6e04fe23f79ce733ad525e3e9dc/82.md) wurde am 13. Dezember als optionaler Entwurf übernommen. Es trennt Anwendungen, Releases, herunterladbare Artefakte, kuratierte Sammlungen, Zertifikatsnachweise und Katalog-Relays in verschiedene Ereignisarten. Artefakte können einen SHA-256-Hash, eine Version, einen MIME-Typ und unterstützte Plattformen enthalten. Dadurch erhalten kompatible Clients strukturierte Daten zur Prüfung von Downloads.

Die Spezifikation macht Release-Nachweise über Relays abfragbar. Sie beweist nicht, dass ein Artefakt sicher oder vertrauenswürdig ist, und ihre Übernahme bedeutet nicht, dass Shops oder Clients sie bereits unterstützen.

## Verbinden Sie LNbits mit begrenzten Zugangsdaten

Der vorhandene Leitfaden [LNbits mit Nostr WoT verbinden](https://nostrwot.com/guides/lnbits-wallet-setup) wurde diese Woche geteilt. Er vergleicht eine eigene NWC-Verbindung mit direktem Zugriff über die LNbits Admin API. Für NWC lassen sich separate Berechtigungen, ein Ausgabenlimit und ein Ablaufdatum festlegen. Der direkte Zugriff benötigt den Admin API-Schlüssel des Wallets, mit dem aus diesem Wallet ausgegeben werden kann.

Der Leitfaden erklärt, wie Saldo, Rechnungen und Zahlungsverlauf nach der Einrichtung geprüft werden. Kopplungs-URLs und API-Schlüssel sind Zugangsdaten und müssen privat bleiben. Wenn das Ergebnis einer Zahlung unbekannt ist, prüfen Sie den LNbits-Verlauf, bevor Sie es erneut versuchen.
