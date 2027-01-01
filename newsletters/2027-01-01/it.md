---
issue: "2027-01-01"
locale: "it"
status: "prepared"
subject: "Nostr WoT SDK 4 è disponibile su npm"
preheader: "Prova un grafo di fiducia locale, controlla gli import della v3 e scopri le nuove impostazioni di Amber."
coverageStart: "2026-12-25T09:00:00Z"
coverageEnd: "2027-01-01T09:00:00Z"
timezone: "Europe/Zurich"
---
## Prova l’SDK 4 con un grafo di fiducia locale

[nostr-wot-sdk 4.0.2](https://www.npmjs.com/package/nostr-wot-sdk/v/4.0.2) e [@nostr-wot/ui 3.1.0](https://www.npmjs.com/package/@nostr-wot/ui/v/3.1.0) sono usciti il 30 dicembre. Con Node.js 24, esegui `npx -y nostr-wot-sdk@4.0.2 demo --json`. Dopo aver scaricato il pacchetto, l’esempio usa un grafo sintetico e non richiede relay né un’app di firma. Alice segue Bob, Bob segue Carol e la distanza è di due passaggi.

Se usi la v3, parti dalla [guida alla migrazione](https://github.com/nostr-wot/nostr-wot-sdk/blob/8def1e7aa2683f6e29c79575ddc3bacfe893b698/docs/package-migration.md). Il client v4 si crea con `createClient`. Per mantenere la classe autonoma `WoT`, importala da `@nostr-wot/wot` e aggiungi il pacchetto come dipendenza diretta. Scegli esplicitamente un grafo locale o un Oracle ospitato. Distingui una ricerca non disponibile da una che si è conclusa senza trovare un percorso entro il limite.

Le [note di rilascio](https://github.com/nostr-wot/nostr-wot-sdk/releases/tag/nostr-wot-sdk%404.0.2) descrivono anche un server MCP in sola lettura per consultare esempi dell’SDK, profili e distanze di fiducia. UI 3.1.0 aggiunge un accesso guidato facoltativo con un firmatario temporaneo, la conferma del backup e la configurazione del profilo.

## Estensione per il browser

Il [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) e [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) riportano ancora l’estensione 0.8.25, pubblicata a novembre. Le versioni dell’SDK non modificano l’estensione del browser.

## Amber e Citrine

[Amber 7.3.0](https://github.com/greenart7c3/Amber/releases/tag/v7.3.0), uscito il 28 dicembre, imposta l’approvazione manuale come predefinita per gli account appena configurati su Android. I permessi richiesti nelle schermate di connessione bunker e di accesso partono deselezionati. Quando colleghi un’app, controlla ogni permesso prima di approvarlo.

[Citrine 3.4.2](https://github.com/greenart7c3/Citrine/releases/tag/v3.4.2), uscito il 29 dicembre, consente di inserire più npub insieme su Android o di importare una lista di profili seguiti o una lista curata in Access Control. Controlla le voci importate prima di usare la lista per decidere chi può usare il relay.
