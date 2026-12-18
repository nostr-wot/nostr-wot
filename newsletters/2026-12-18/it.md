---
issue: "2026-12-18"
locale: "it"
status: "prepared"
subject: "Amber 7, NIP-82 e una guida al wallet LNbits"
preheader: "Versioni verificate e cambiamenti pratici di Nostr dall’11 al 18 dicembre."
coverageStart: "2026-12-11T09:00:00Z"
coverageEnd: "2026-12-18T09:00:00Z"
timezone: "Europe/Zurich"
---
## Le versioni di Nostr WoT restano invariate

La finestra esatta delle evidenze di questa edizione va dall’11 dicembre alle 09:00 UTC al 18 dicembre alle 09:00 UTC. Il [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) e [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) mostrano entrambi Nostr WoT Extension 0.8.25, aggiornata il 12 novembre. npm mostra [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), pubblicato il 12 novembre, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), pubblicato il 15 novembre. In questa finestra non sono stati pubblicati una nuova estensione o un nuovo pacchetto SDK.

## Amber 7 porta la firma oltre Android

Amber ha pubblicato la [7.0.0](https://github.com/greenart7c3/Amber/releases/tag/v7.0.0) il 14 dicembre e la [7.0.1](https://github.com/greenart7c3/Amber/releases/tag/v7.0.1) più tardi nello stesso giorno. La versione aggiunge applicazioni di firma per Windows, macOS e Linux, oltre a un client da riga di comando. Le richieste desktop possono usare relay pubblici, un relay WebSocket locale o un socket NIP-5F locale. Android riceve anche un percorso proxy verso un bunker e controlli più severi sulle richieste.

Gli operatori dovrebbero preferire la 7.0.1 perché corregge una falsa segnalazione di arresto su Android quando il produttore del telefono interrompe il servizio di connettività. La verifica ha confermato i registri pubblici delle versioni e i tag del codice sorgente. Non ha installato o eseguito i pacchetti, quindi una nuova installazione deve verificare il file scaricato e provare prima le approvazioni con un’identità usa e getta.

## NIP-82 definisce eventi per le versioni software

[NIP-82](https://github.com/nostr-protocol/nips/blob/8efedb126340e6e04fe23f79ce733ad525e3e9dc/82.md) è stato integrato il 13 dicembre come specifica facoltativa in bozza. Separa applicazioni, versioni, file scaricabili, raccolte curate, prove dei certificati e relay dei cataloghi in diversi tipi di evento. I file possono includere hash SHA-256, versione, tipo MIME e piattaforme supportate, offrendo ai client compatibili dati strutturati per controllare i download.

La specifica rende le prove di una versione interrogabili tramite relay. Non dimostra che un file sia sicuro o affidabile, e la sua integrazione non significa che negozi o client la supportino già.

## Collega LNbits con credenziali limitate

Questa settimana è stata condivisa la guida esistente [Collega LNbits a Nostr WoT](https://nostrwot.com/guides/lnbits-wallet-setup). Confronta una connessione NWC dedicata con l’accesso diretto tramite l’Admin API di LNbits. NWC può usare autorizzazioni separate, un limite di spesa e una scadenza. L’accesso diretto richiede la chiave Admin API del wallet, che può spendere i fondi di quel wallet.

La guida spiega come controllare saldo, fatture e cronologia dei pagamenti dopo la configurazione. Gli URL di associazione e le chiavi API sono credenziali e devono restare privati. Se l’esito di un pagamento è sconosciuto, controlla la cronologia di LNbits prima di riprovare.
