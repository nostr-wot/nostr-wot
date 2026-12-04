---
issue: "2026-12-04"
locale: "it"
status: "prepared"
subject: "Citrine 3.3.5 e lo stato attuale delle release Nostr WoT"
preheader: "Release verificate dal 27 novembre al 4 dicembre e una guida pratica alla migrazione passkey."
coverageStart: "2026-11-27T09:00:00Z"
coverageEnd: "2026-12-04T09:00:00Z"
timezone: "Europe/Zurich"
---

## Le versioni pubblicate di Nostr WoT non cambiano questa settimana

La finestra esatta delle evidenze di questa edizione va dal 27 novembre alle 09:00 UTC al 4 dicembre alle 09:00 UTC. Il [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) mostra Nostr WoT Extension 0.8.25, aggiornata l'11 novembre, e [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) mostra la versione 0.8.25, aggiornata il 12 novembre. Entrambe le pubblicazioni precedono questa finestra.

Il registro npm mostra [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), pubblicato il 12 novembre, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), pubblicato il 15 novembre. I changelog pubblicati corrispondono a queste versioni. Durante i sette giorni di questa edizione non sono stati pubblicati una nuova estensione o un nuovo pacchetto SDK.

## Citrine 3.3.5 riduce il lavoro in background

[Citrine 3.3.5](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.5) è stata pubblicata il 27 novembre alle 10:04 UTC. La versione riduce la frequenza e l'attività dei worker in background, mantiene attivo il servizio Tor solo quando serve e disabilita parte del comportamento in background quando il dispositivo è in modalità di risparmio energetico.

La serie 3.3 ha spostato su Arti il supporto Tor integrato di Citrine, ha aggiunto l'accesso SOCKS locale autenticato e ha conservato gli indirizzi onion esistenti durante la migrazione. Ha incluso anche la pulizia degli eventi duplicati nel database. La nostra [analisi documentata di Citrine](https://nostrwot.com/news/2026-12-01/citrine-3-3-tor-and-battery) spiega la sequenza e i limiti della verifica.

Queste conclusioni derivano dalle note di rilascio e dal codice sorgente. Non abbiamo installato l'APK, verificato la sua firma separata, eseguito una migrazione reale dei relay o riprodotto un benchmark della batteria. Prima dell'aggiornamento salva i dati di Citrine e poi verifica che i relay previsti e l'indirizzo onion funzionino ancora.

## Guida in evidenza: migrare un account compatibile con passkey

La nostra [guida alla migrazione passkey](https://nostrwot.com/guides/migrate-passkey-account-to-nostr-wot) mostra come mantenere la stessa identità pubblica Nostr aggiungendo una nuova credenziale passkey Nostr WoT. Avvia il recupero dal dominio passkey originale, conferma che l'npub recuperato corrisponda all'account previsto, aggiungi la nuova credenziale e provala prima di farne affidamento.

Il processo dipende da una passkey PRF compatibile e dal formato di recupero del provider originale. Non è un trasferimento universale delle passkey. Conserva il percorso di recupero originale finché la nuova credenziale non è stata testata con successo.
