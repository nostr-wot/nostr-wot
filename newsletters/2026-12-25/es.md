---
issue: "2026-12-25"
locale: "es"
status: "prepared"
subject: "Copias cifradas en Amber y controles de CI en Hashtree"
preheader: "Versiones de Nostr WoT, Amber 7.2.0, Hashtree 0.5.36 y dos guías para volver a consultar."
coverageStart: "2026-12-18T09:00:00Z"
coverageEnd: "2026-12-25T09:00:00Z"
timezone: "Europe/Zurich"
---
## Versiones de Nostr WoT

La [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) y [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) siguen mostrando la extensión Nostr WoT 0.8.25, publicada en noviembre. npm lista [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), del 12 de noviembre, y [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), del 15 de noviembre. No encontramos nuevas versiones de la extensión ni del SDK desde las 09:00 UTC del 18 de diciembre hasta las 09:00 UTC del 25 de diciembre.

## Amber 7.2.0 añade copias cifradas para migrar

[Amber 7.2.0](https://github.com/greenart7c3/Amber/releases/tag/v7.2.0) salió el 21 de diciembre. En Android y escritorio, una copia cifrada ya puede incluir las aplicaciones conectadas y sus permisos junto con las cuentas. Android permite elegir qué restaurar. Ambas plataformas añaden avisos opcionales de firma automática, desactivados por defecto. Antes de dejar de usar el dispositivo anterior, revisá los permisos restaurados y probá una solicitud desde una de las aplicaciones conectadas.

## Hashtree añade controles de CI opcionales antes de fusionar

[Hashtree 0.5.36](https://github.com/mmalmi/hashtree/releases/tag/v0.5.36), publicado el 21 de diciembre, añade comandos para consultar ejecuciones de CI en Nostr y permite exigir comprobaciones de CI de confianza antes de fusionar una pull request. Si mantenés un repositorio de esta forma, decidí primero en qué resultados de CI confiás. Es una opción que el equipo de mantenimiento puede activar.

## Dos guías para volver a consultar

Esta semana compartimos dos guías de Nostr WoT que ya estaban publicadas. En la [guía del WoT Playground](https://nostrwot.com/guides/wot-playground), empezá por las cuentas que seguís directamente, desplegá un nodo y mirá los caminos que te conectan con ese perfil. Para recibir sats, la [guía de dirección Lightning](https://nostrwot.com/guides/lightning-address) explica cómo reclamar una dirección con Quick Setup y añadirla a tu perfil. Actualizar el perfil importa si otras personas todavía usan una dirección anterior.
