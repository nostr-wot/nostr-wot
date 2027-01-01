---
issue: "2027-01-01"
locale: "es"
status: "prepared"
subject: "Nostr WoT SDK 4 ya está en npm"
preheader: "Probá un grafo de confianza local, revisá las importaciones de v3 y conocé los nuevos valores predeterminados de Amber."
coverageStart: "2026-12-25T09:00:00Z"
coverageEnd: "2027-01-01T09:00:00Z"
timezone: "Europe/Zurich"
---
## Probá SDK 4 con un grafo de confianza local

[nostr-wot-sdk 4.0.2](https://www.npmjs.com/package/nostr-wot-sdk/v/4.0.2) y [@nostr-wot/ui 3.1.0](https://www.npmjs.com/package/@nostr-wot/ui/v/3.1.0) se publicaron el 30 de diciembre. Con Node.js 24, ejecutá `npx -y nostr-wot-sdk@4.0.2 demo --json`. Una vez descargado el paquete, el ejemplo usa un grafo sintético y no necesita un relay ni un firmante. Alice sigue a Bob, Bob sigue a Carol y el resultado es de dos saltos.

Si usás v3, empezá por la [guía de migración](https://github.com/nostr-wot/nostr-wot-sdk/blob/8def1e7aa2683f6e29c79575ddc3bacfe893b698/docs/package-migration.md). El cliente de aplicaciones de v4 empieza con `createClient`. Para conservar la clase independiente `WoT`, importala desde `@nostr-wot/wot` y añadí ese paquete como dependencia directa. Elegí explícitamente un grafo local o un Oracle alojado y distinguí una consulta no disponible de una búsqueda que no encontró un camino dentro del límite.

Las [notas de la versión](https://github.com/nostr-wot/nostr-wot-sdk/releases/tag/nostr-wot-sdk%404.0.2) también presentan un servidor MCP de solo lectura para consultar ejemplos del SDK, perfiles y distancias de confianza. UI 3.1.0 añade un inicio de sesión guiado opcional con un firmante temporal, confirmación de la copia de seguridad y configuración del perfil.

## Extensión del navegador

La [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) y [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) siguen mostrando la extensión 0.8.25, publicada en noviembre. Las versiones del SDK no cambian la extensión del navegador.

## Amber y Citrine

[Amber 7.3.0](https://github.com/greenart7c3/Amber/releases/tag/v7.3.0), publicado el 28 de diciembre, deja la aprobación manual como opción predeterminada para las cuentas que se configuran por primera vez en Android. Los permisos solicitados aparecen sin marcar en las pantallas de conexión bunker e inicio de sesión. Si conectás una aplicación, revisá cada permiso antes de aprobarlo.

[Citrine 3.4.2](https://github.com/greenart7c3/Citrine/releases/tag/v3.4.2), publicado el 29 de diciembre, permite ingresar varios npubs a la vez en Android o importar una lista de seguidos o de curación en Access Control. Revisá las entradas importadas antes de usar esa lista para decidir quién puede usar el relay.
