---
issue: "2026-12-18"
locale: "fr"
status: "prepared"
subject: "Amber 7, NIP-82 et un guide du portefeuille LNbits"
preheader: "Versions vérifiées et changements pratiques de Nostr du 11 au 18 décembre."
coverageStart: "2026-12-11T09:00:00Z"
coverageEnd: "2026-12-18T09:00:00Z"
timezone: "Europe/Zurich"
---
## Les versions de Nostr WoT restent inchangées

La fenêtre exacte des preuves de cette édition va du 11 décembre à 09:00 UTC au 18 décembre à 09:00 UTC. Le [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) et [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) affichent tous deux Nostr WoT Extension 0.8.25, mise à jour le 12 novembre. npm affiche [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publié le 12 novembre, et [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publié le 15 novembre. Aucune nouvelle extension ni aucun nouveau paquet SDK n’a été publié dans cette fenêtre.

## Amber 7 étend la signature au-delà d’Android

Amber a publié la version [7.0.0](https://github.com/greenart7c3/Amber/releases/tag/v7.0.0) le 14 décembre, puis la [7.0.1](https://github.com/greenart7c3/Amber/releases/tag/v7.0.1) plus tard le même jour. La version ajoute des applications de signature pour Windows, macOS et Linux, ainsi qu’un client en ligne de commande. Les demandes sur ordinateur peuvent utiliser des relais publics, un relais WebSocket local ou un socket NIP-5F local. Android reçoit aussi un chemin de proxy vers un bunker et des contrôles plus stricts des demandes.

Les opérateurs devraient choisir la 7.0.1, car elle corrige un faux signalement d’arrêt sur Android quand le fabricant du téléphone interrompt le service de connectivité. La vérification a confirmé les publications et les tags du code source. Elle n’a pas installé ni exécuté les paquets. Une nouvelle installation doit donc vérifier le fichier téléchargé et tester d’abord les autorisations avec une identité jetable.

## NIP-82 définit des événements de version logicielle

[NIP-82](https://github.com/nostr-protocol/nips/blob/8efedb126340e6e04fe23f79ce733ad525e3e9dc/82.md) a été intégré le 13 décembre comme spécification facultative à l’état de brouillon. Il sépare les applications, versions, fichiers téléchargeables, ensembles sélectionnés, preuves de certificats et relais de catalogues en différents types d’événements. Les fichiers peuvent inclure un hash SHA-256, une version, un type MIME et les plateformes prises en charge, ce qui fournit aux clients compatibles des données structurées pour vérifier les téléchargements.

La spécification rend les preuves de version interrogeables par relais. Elle ne prouve pas qu’un fichier est sûr ou fiable, et son intégration ne signifie pas que les boutiques ou les clients la prennent déjà en charge.

## Connectez LNbits avec des identifiants limités

Le guide existant [Connecter LNbits à Nostr WoT](https://nostrwot.com/guides/lnbits-wallet-setup) a été partagé cette semaine. Il compare une connexion NWC dédiée à l’accès direct par l’Admin API de LNbits. NWC peut avoir des autorisations séparées, une limite de dépenses et une expiration. L’accès direct nécessite la clé Admin API du portefeuille, qui permet de dépenser depuis ce portefeuille.

Le guide explique comment vérifier le solde, les factures et l’historique des paiements après la configuration. Les URL d’association et les clés API sont des identifiants et doivent rester privés. Si le résultat d’un paiement est inconnu, vérifiez l’historique de LNbits avant de réessayer.
