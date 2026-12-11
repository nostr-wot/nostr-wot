---
issue: "2026-12-11"
locale: "it"
status: "prepared"
subject: "Versioni attuali di Nostr WoT e tre guide pratiche"
preheader: "Stato verificato dal 4 all'11 dicembre e guide su identità, fiducia e NWC."
coverageStart: "2026-12-04T09:00:00Z"
coverageEnd: "2026-12-11T09:00:00Z"
timezone: "Europe/Zurich"
---
## Le versioni pubblicate di Nostr WoT restano invariate

La finestra esatta delle evidenze di questa edizione va dal 4 dicembre alle 09:00 UTC all'11 dicembre alle 09:00 UTC. Il [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) mostra Nostr WoT Extension 0.8.25, aggiornata l'11 novembre, e [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) mostra la versione 0.8.25, aggiornata il 12 novembre. Entrambe le pubblicazioni precedono questa finestra.

npm mostra ancora [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), pubblicato il 12 novembre, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), pubblicato il 15 novembre. I changelog pubblicati corrispondono a queste versioni. Durante questi sette giorni non sono stati pubblicati una nuova estensione o un nuovo pacchetto SDK.

## Usa una sola identità nelle app Nostr compatibili

La nostra [guida Nostr per principianti](https://nostrwot.com/guides/nostr-for-beginners) spiega come creare e salvare una copia dell'identità, collegare client compatibili, scegliere i relay, seguire persone e pubblicare una prima nota. Il tutorial collegato di 2:08 mostra la stessa identità che passa tra le app mentre l'estensione Nostr WoT conserva nel browser la chiave privata e le approvazioni dei permessi.

Il limite conta. I client possono comportarsi in modo diverso e la copertura dei relay non è identica. L'estensione lascia all'utente il controllo delle firme, ma non rende affidabile ogni client e non garantisce che tutti i relay consegnino gli stessi dati.

## Controlla che cosa misura un punteggio di fiducia

La [guida per personalizzare le impostazioni di fiducia](https://nostrwot.com/guides/customizing-trust) descrive query locali, remote e ibride del grafo, profondità da uno a tre hop, pesi degli hop, bonus dei percorsi e regole di silenziamento. Dopo una modifica puoi verificare un npub e valutare il risultato nel suo contesto.

Questo punteggio sperimentale descrive relazioni nel grafo dei follow. Non dimostra identità, verità o sicurezza. Le query remote e ibride possono condividere con l'oracolo configurato la chiave pubblica controllata.

## Assegna ad Alby Hub una connessione NWC dedicata

La [guida Alby Hub con NWC](https://nostrwot.com/guides/alby-hub-nwc) mostra come creare una connessione separata con permessi, budget e scadenza propri. Collega `get_info`, `get_balance`, `pay_invoice`, `make_invoice`, `lookup_invoice` e `list_transactions` alle funzioni abilitate nell'estensione e spiega come verificare l'accesso senza inviare un pagamento.

L'URI NWC è una credenziale e deve restare privato. NWC controlla l'accesso dell'applicazione, non la custodia o il recupero dei fondi. Se l'esito di un pagamento è sconosciuto, controlla la cronologia di Hub prima di riprovare.
