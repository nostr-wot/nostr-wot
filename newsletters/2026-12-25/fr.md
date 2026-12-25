---
issue: "2026-12-25"
locale: "fr"
status: "prepared"
subject: "Sauvegardes chiffrées dans Amber et contrôles CI dans Hashtree"
preheader: "Versions de Nostr WoT, Amber 7.2.0, Hashtree 0.5.36 et deux guides à redécouvrir."
coverageStart: "2026-12-18T09:00:00Z"
coverageEnd: "2026-12-25T09:00:00Z"
timezone: "Europe/Zurich"
---
## Versions de Nostr WoT

Le [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) et [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) proposent toujours l'extension Nostr WoT 0.8.25, publiée en novembre. Sur npm, [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk) date du 12 novembre et [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity) du 15 novembre. Nous n'avons trouvé aucune nouvelle version de l'extension ou du SDK du 18 décembre à 09 h 00 UTC au 25 décembre à 09 h 00 UTC.

## Amber 7.2.0 ajoute des sauvegardes chiffrées pour la migration

[Amber 7.2.0](https://github.com/greenart7c3/Amber/releases/tag/v7.2.0) est sorti le 21 décembre. Sur Android et sur ordinateur, une sauvegarde chiffrée peut désormais contenir les applications connectées et leurs autorisations, en plus des comptes. Android permet de choisir les éléments à restaurer. Les deux plateformes proposent des notifications facultatives pour la signature automatique, désactivées par défaut. Avant de mettre de côté l'ancien appareil, vérifiez les autorisations restaurées et essayez une demande depuis l'une des applications connectées.

## Hashtree ajoute des contrôles CI facultatifs avant la fusion

[Hashtree 0.5.36](https://github.com/mmalmi/hashtree/releases/tag/v0.5.36), publié le 21 décembre, ajoute des commandes pour consulter les exécutions CI sur Nostr. Il permet d'exiger des contrôles CI de confiance avant de fusionner une pull request. Si vous maintenez un dépôt de cette façon, choisissez d'abord les résultats CI auxquels vous faites confiance. L'équipe de maintenance peut activer cette option.

## Deux guides à redécouvrir

Cette semaine, nous avons partagé deux guides Nostr WoT déjà publiés. Dans le [guide du WoT Playground](https://nostrwot.com/guides/wot-playground), commencez par les profils que vous suivez directement, développez un nœud et examinez les chemins qui vous relient à ce profil. Pour recevoir des sats, le [guide de l'adresse Lightning](https://nostrwot.com/guides/lightning-address) explique comment obtenir une adresse avec Quick Setup et l'ajouter à votre profil. Pensez à actualiser votre profil si des personnes utilisent encore une ancienne adresse.
