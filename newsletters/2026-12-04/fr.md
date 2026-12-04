---
issue: "2026-12-04"
locale: "fr"
status: "prepared"
subject: "Citrine 3.3.5 et l’état actuel des versions Nostr WoT"
preheader: "Versions vérifiées du 27 novembre au 4 décembre et guide pratique de migration passkey."
coverageStart: "2026-11-27T09:00:00Z"
coverageEnd: "2026-12-04T09:00:00Z"
timezone: "Europe/Zurich"
---

## Les versions publiées de Nostr WoT restent inchangées cette semaine

La fenêtre exacte des preuves de cette édition va du 27 novembre à 09:00 UTC au 4 décembre à 09:00 UTC. Le [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) affiche Nostr WoT Extension 0.8.25, mise à jour le 11 novembre, et [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) affiche la version 0.8.25, mise à jour le 12 novembre. Ces deux publications sont antérieures à cette fenêtre.

Le registre npm affiche [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publié le 12 novembre, et [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publié le 15 novembre. Les journaux des modifications publiés correspondent à ces versions. Aucune nouvelle extension ni aucun nouveau paquet SDK n'a été publié pendant les sept jours de cette édition.

## Citrine 3.3.5 réduit le travail en arrière-plan

[Citrine 3.3.5](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.5) a été publiée le 27 novembre à 10:04 UTC. La version réduit la fréquence et l'activité des tâches en arrière-plan, ne maintient le service Tor que lorsqu'il est nécessaire et désactive certains comportements en arrière-plan lorsque l'appareil est en mode économie d'énergie.

La série 3.3 a migré la prise en charge intégrée de Tor vers Arti, ajouté un accès SOCKS local authentifié et conservé les adresses onion existantes pendant la migration. Elle a aussi ajouté un nettoyage des événements dupliqués dans la base de données. Notre [analyse documentée de Citrine](https://nostrwot.com/news/2026-12-01/citrine-3-3-tor-and-battery) explique cette séquence et les limites de la vérification.

Ces conclusions viennent des notes de version et du code source. Nous n'avons pas installé l'APK, vérifié sa signature séparée, exécuté une migration sur des relais actifs ni reproduit un test de batterie. Sauvegardez les données de Citrine avant la mise à jour, puis vérifiez que les relais attendus et l'adresse onion fonctionnent toujours.

## Guide à consulter: migrer un compte compatible avec une passkey

Notre [guide de migration passkey](https://nostrwot.com/guides/migrate-passkey-account-to-nostr-wot) explique comment conserver la même identité publique Nostr tout en ajoutant une nouvelle passkey Nostr WoT. Commencez la récupération sur le domaine passkey d'origine, confirmez que le npub récupéré correspond au compte attendu, ajoutez la nouvelle information d'identification et testez-la avant de vous y fier.

Le processus dépend d'une passkey PRF compatible et du format de récupération du fournisseur d'origine. Il ne s'agit pas d'un transfert universel de passkeys. Conservez la méthode de récupération d'origine jusqu'à ce que la nouvelle information d'identification ait été testée avec succès.
