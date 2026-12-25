---
issue: "2026-12-25"
locale: "de"
status: "prepared"
subject: "Verschlüsselte Amber-Backups und CI-Prüfungen in Hashtree"
preheader: "Nostr WoT-Versionen, Amber 7.2.0, Hashtree 0.5.36 und zwei Anleitungen zum Nachlesen."
coverageStart: "2026-12-18T09:00:00Z"
coverageEnd: "2026-12-25T09:00:00Z"
timezone: "Europe/Zurich"
---
## Versionen von Nostr WoT

Im [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) und bei [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) ist weiterhin die im November veröffentlichte Nostr WoT Extension 0.8.25 verfügbar. npm führt [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk) vom 12. November und [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity) vom 15. November. Zwischen dem 18. und dem 25. Dezember, jeweils um 09:00 UTC, haben wir keine neue Version der Erweiterung oder des SDK gefunden.

## Amber 7.2.0 ergänzt verschlüsselte Backups für den Umzug

[Amber 7.2.0](https://github.com/greenart7c3/Amber/releases/tag/v7.2.0) erschien am 21. Dezember. Unter Android und auf dem Desktop kann ein verschlüsseltes Backup neben den Konten jetzt auch verbundene Apps und deren Berechtigungen enthalten. Unter Android lässt sich auswählen, was wiederhergestellt wird. Auf beiden Plattformen gibt es optionale Benachrichtigungen für automatische Signaturen, die standardmäßig deaktiviert sind. Prüfe die wiederhergestellten Berechtigungen und teste eine Anfrage aus einer verbundenen App, bevor du das alte Gerät beiseitelegst.

## Hashtree ergänzt optionale CI-Prüfungen vor dem Merge

[Hashtree 0.5.36](https://github.com/mmalmi/hashtree/releases/tag/v0.5.36) erschien am 21. Dezember. Die Version ergänzt Befehle, um CI-Läufe auf Nostr einzusehen, und erlaubt es, vor dem Zusammenführen eines Pull Requests vertrauenswürdige CI-Prüfungen zu verlangen. Wenn du ein Repository so pflegst, entscheide zuerst, welchen CI-Ergebnissen du vertraust. Das Team kann diese Option aktivieren.

## Zwei Anleitungen zum Nachlesen

Diese Woche haben wir zwei bereits veröffentlichte Nostr WoT-Anleitungen geteilt. Beginne im [WoT Playground](https://nostrwot.com/guides/wot-playground) mit Profilen, denen du direkt folgst, klappe einen Knoten auf und untersuche die Pfade zu diesem Profil. Die [Anleitung zur Lightning-Adresse](https://nostrwot.com/guides/lightning-address) erklärt, wie du per Quick Setup eine Adresse zum Empfangen von Sats erhältst und sie deinem Profil hinzufügst. Aktualisiere dein Profil, wenn andere noch eine ältere Adresse verwenden.
