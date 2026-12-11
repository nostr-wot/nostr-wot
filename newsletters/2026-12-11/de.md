---
issue: "2026-12-11"
locale: "de"
status: "prepared"
subject: "Aktuelle Nostr WoT Versionen und drei praktische Anleitungen"
preheader: "Verifizierter Stand vom 4. bis 11. Dezember sowie Hinweise zu Identität, Vertrauen und NWC."
coverageStart: "2026-12-04T09:00:00Z"
coverageEnd: "2026-12-11T09:00:00Z"
timezone: "Europe/Zurich"
---
## Die veröffentlichten Nostr WoT Versionen bleiben unverändert

Das genaue Belegfenster dieser Ausgabe reicht vom 4. Dezember um 09:00 UTC bis zum 11. Dezember um 09:00 UTC. Der [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) führt Nostr WoT Extension 0.8.25 mit einer Aktualisierung vom 11. November. [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) führt Version 0.8.25 mit einer Aktualisierung vom 12. November. Beide Veröffentlichungen liegen vor diesem Fenster.

npm führt weiterhin [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), veröffentlicht am 12. November, und [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), veröffentlicht am 15. November. Die veröffentlichten Änderungsprotokolle stimmen mit diesen Versionen überein. Während dieser sieben Tage erschien keine neue Erweiterung und kein neues SDK-Paket.

## Verwenden Sie eine Identität in kompatiblen Nostr Apps

Unsere bestehende [Nostr Anleitung für Einsteiger](https://nostrwot.com/de/guides/nostr-fuer-einsteiger) erklärt, wie eine Identität erstellt und gesichert wird, kompatible Clients verbunden, Relays ausgewählt, Personen gefunden und eine erste Notiz veröffentlicht werden. Das verlinkte 2:08 Minuten lange Tutorial zeigt dieselbe Identität in verschiedenen Apps, während die Nostr WoT Extension den privaten Schlüssel und die Genehmigungen im Browser behält.

Die Grenze ist wichtig. Clients können sich unterschiedlich verhalten und die Relay-Abdeckung ist nicht identisch. Die Erweiterung lässt dem Nutzer die Kontrolle über Signaturen, macht aber nicht jeden Client vertrauenswürdig und garantiert keine identische Datenlieferung durch alle Relays.

## Prüfen Sie, was ein Vertrauenswert misst

Die [Anleitung zur Anpassung der Vertrauenseinstellungen](https://nostrwot.com/guides/customizing-trust) behandelt lokale, entfernte und hybride Graphabfragen, eine Tiefe von ein bis drei Hops, Hop-Gewichte, Pfadboni und Stummschaltungsregeln. Nach einer Änderung können Sie einen npub prüfen und das Ergebnis im Zusammenhang bewerten.

Dieser experimentelle Wert beschreibt Beziehungen im Follow-Graphen. Er beweist weder Identität noch Wahrheit oder Sicherheit. Entfernte und hybride Abfragen können den geprüften öffentlichen Schlüssel mit dem konfigurierten Oracle teilen.

## Geben Sie Alby Hub eine eigene NWC-Verbindung

Die [Anleitung zu Alby Hub mit NWC](https://nostrwot.com/guides/alby-hub-nwc) zeigt, wie eine getrennte Verbindung mit eigenen Berechtigungen, eigenem Budget und Ablaufdatum erstellt wird. Sie ordnet `get_info`, `get_balance`, `pay_invoice`, `make_invoice`, `lookup_invoice` und `list_transactions` den freigeschalteten Funktionen der Erweiterung zu und erklärt, wie der Zugriff ohne Zahlung geprüft wird.

Die NWC-URI ist ein Zugangsdatenwert und muss privat bleiben. NWC steuert den Zugriff der Anwendung, nicht die Verwahrung oder Wiederherstellung von Geldern. Wenn ein Zahlungsergebnis unbekannt ist, prüfen Sie den Hub-Verlauf vor einem weiteren Versuch.
