---
issue: "2026-12-25"
locale: "it"
status: "prepared"
subject: "Backup cifrati in Amber e controlli CI in Hashtree"
preheader: "Versioni di Nostr WoT, Amber 7.2.0, Hashtree 0.5.36 e due guide da rileggere."
coverageStart: "2026-12-18T09:00:00Z"
coverageEnd: "2026-12-25T09:00:00Z"
timezone: "Europe/Zurich"
---
## Versioni di Nostr WoT

Il [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) e [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) riportano ancora l'estensione Nostr WoT 0.8.25, pubblicata a novembre. Su npm trovi [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), del 12 novembre, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), del 15 novembre. Tra le 09:00 UTC del 18 e le 09:00 UTC del 25 dicembre non abbiamo trovato nuove versioni dell'estensione o dell'SDK.

## Amber 7.2.0 aggiunge backup cifrati per la migrazione

[Amber 7.2.0](https://github.com/greenart7c3/Amber/releases/tag/v7.2.0) è uscito il 21 dicembre. Su Android e desktop, un backup cifrato può ora includere le app collegate e i relativi permessi insieme agli account. Su Android è possibile scegliere cosa ripristinare. Entrambe le piattaforme aggiungono notifiche facoltative per le firme automatiche, disattivate per impostazione predefinita. Prima di lasciare il vecchio dispositivo, controlla i permessi ripristinati e prova una richiesta da una delle app collegate.

## Hashtree aggiunge controlli CI facoltativi prima del merge

[Hashtree 0.5.36](https://github.com/mmalmi/hashtree/releases/tag/v0.5.36), pubblicato il 21 dicembre, aggiunge comandi per esaminare le esecuzioni CI su Nostr e consente di richiedere controlli CI attendibili prima del merge di una pull request. Se gestisci un repository in questo modo, decidi prima di quali risultati CI ti fidi. Chi gestisce il repository può attivare questa opzione.

## Due guide da rileggere

Questa settimana abbiamo condiviso due guide di Nostr WoT già pubblicate. Nella [guida a WoT Playground](https://nostrwot.com/guides/wot-playground), parti dai profili che segui direttamente, espandi un nodo e osserva i percorsi che ti collegano a quel profilo. Per ricevere satoshi, la [guida all'indirizzo Lightning](https://nostrwot.com/guides/lightning-address) spiega come ottenere un indirizzo con Quick Setup e aggiungerlo al profilo. Aggiorna il profilo se qualcuno usa ancora un tuo vecchio indirizzo.
