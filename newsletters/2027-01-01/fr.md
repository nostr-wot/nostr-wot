---
issue: "2027-01-01"
locale: "fr"
status: "prepared"
subject: "Nostr WoT SDK 4 est disponible sur npm"
preheader: "Essayez un graphe de confiance local, vérifiez vos imports v3 et découvrez les nouveaux réglages d’Amber."
coverageStart: "2026-12-25T09:00:00Z"
coverageEnd: "2027-01-01T09:00:00Z"
timezone: "Europe/Zurich"
---
## Essayez le SDK 4 avec un graphe de confiance local

[nostr-wot-sdk 4.0.2](https://www.npmjs.com/package/nostr-wot-sdk/v/4.0.2) et [@nostr-wot/ui 3.1.0](https://www.npmjs.com/package/@nostr-wot/ui/v/3.1.0) sont sortis le 30 décembre. Avec Node.js 24, lancez `npx -y nostr-wot-sdk@4.0.2 demo --json`. Une fois le paquet téléchargé, l’exemple utilise un graphe fictif et se passe de relais et d’application de signature. Alice suit Bob, Bob suit Carol, et la distance est de deux sauts.

Si vous utilisez la v3, commencez par le [guide de migration](https://github.com/nostr-wot/nostr-wot-sdk/blob/8def1e7aa2683f6e29c79575ddc3bacfe893b698/docs/package-migration.md). Le client v4 se crée avec `createClient`. Pour conserver la classe autonome `WoT`, importez-la depuis `@nostr-wot/wot` et ajoutez ce paquet comme dépendance directe. Choisissez explicitement un graphe local ou un Oracle hébergé. Distinguez une requête indisponible d’une recherche qui n’a trouvé aucun chemin dans la limite fixée.

Les [notes de version](https://github.com/nostr-wot/nostr-wot-sdk/releases/tag/nostr-wot-sdk%404.0.2) présentent aussi un serveur MCP en lecture seule pour consulter des exemples du SDK, des profils et des distances de confiance. UI 3.1.0 ajoute une connexion guidée facultative avec un composant de signature temporaire, la confirmation de la sauvegarde et la configuration du profil.

## Extension de navigateur

Le [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) et [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) affichent toujours l’extension 0.8.25, publiée en novembre. Les versions du SDK ne changent pas l’extension du navigateur.

## Amber et Citrine

[Amber 7.3.0](https://github.com/greenart7c3/Amber/releases/tag/v7.3.0), sorti le 28 décembre, utilise par défaut l’approbation manuelle pour les comptes nouvellement configurés sous Android. Les autorisations demandées sont décochées sur les écrans de connexion bunker et d’identification. Avant de connecter une application, vérifiez chaque autorisation avant de l’accorder.

[Citrine 3.4.2](https://github.com/greenart7c3/Citrine/releases/tag/v3.4.2), sorti le 29 décembre, permet de saisir plusieurs npub à la fois sous Android ou d’importer une liste d’abonnements ou une sélection dans Access Control. Vérifiez les entrées importées avant d’utiliser la liste pour décider qui peut accéder au relais.
