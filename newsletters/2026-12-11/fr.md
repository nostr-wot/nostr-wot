---
issue: "2026-12-11"
locale: "fr"
status: "prepared"
subject: "Versions actuelles de Nostr WoT et trois guides pratiques"
preheader: "État vérifié du 4 au 11 décembre et guides sur l'identité, la confiance et NWC."
coverageStart: "2026-12-04T09:00:00Z"
coverageEnd: "2026-12-11T09:00:00Z"
timezone: "Europe/Zurich"
---
## Les versions publiées de Nostr WoT restent inchangées

La fenêtre exacte des preuves de cette édition va du 4 décembre à 09:00 UTC au 11 décembre à 09:00 UTC. Le [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) affiche Nostr WoT Extension 0.8.25, mise à jour le 11 novembre, et [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) affiche la version 0.8.25, mise à jour le 12 novembre. Ces deux publications sont antérieures à cette fenêtre.

npm affiche toujours [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publié le 12 novembre, et [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publié le 15 novembre. Les journaux des modifications publiés correspondent à ces versions. Aucune nouvelle extension ni aucun nouveau paquet SDK n'a été publié pendant ces sept jours.

## Utilisez une seule identité dans les applications Nostr compatibles

Notre [guide Nostr pour débutants](https://nostrwot.com/guides/nostr-for-beginners) explique comment créer et sauvegarder une identité, connecter des clients compatibles, choisir des relais, suivre des personnes et publier une première note. Le tutoriel lié de 2:08 montre la même identité passant d'une application à l'autre, tandis que l'extension Nostr WoT conserve la clé privée et les validations d'autorisations dans le navigateur.

La limite est importante. Les clients peuvent se comporter différemment et la couverture des relais n'est pas identique. L'extension laisse le contrôle des signatures à l'utilisateur, mais elle ne rend pas chaque client digne de confiance et ne garantit pas que tous les relais transmettent les mêmes données.

## Vérifiez ce que mesure un score de confiance

Le [guide de personnalisation des paramètres de confiance](https://nostrwot.com/guides/customizing-trust) couvre les requêtes locales, distantes et hybrides du graphe, une profondeur d'un à trois sauts, les poids des sauts, les bonus de chemins et les règles de masquage. Après une modification, vous pouvez tester un npub et examiner le résultat dans son contexte.

Ce score expérimental décrit les relations dans un graphe d'abonnements. Il ne prouve pas l'identité, la vérité ou la sécurité. Les requêtes distantes et hybrides peuvent partager avec l'oracle configuré la clé publique en cours de vérification.

## Donnez à Alby Hub une connexion NWC dédiée

Le [guide Alby Hub avec NWC](https://nostrwot.com/guides/alby-hub-nwc) montre comment créer une connexion séparée avec ses propres autorisations, son budget et son expiration. Il relie `get_info`, `get_balance`, `pay_invoice`, `make_invoice`, `lookup_invoice` et `list_transactions` aux fonctions activées dans l'extension, puis explique comment vérifier l'accès sans envoyer de paiement.

L'URI NWC est un identifiant secret et doit rester privé. NWC contrôle l'accès de l'application, pas la garde ou la récupération des fonds. Si le résultat d'un paiement est inconnu, consultez l'historique du Hub avant de réessayer.
