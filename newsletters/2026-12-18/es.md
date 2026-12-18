---
issue: "2026-12-18"
locale: "es"
status: "prepared"
subject: "Amber 7, NIP-82 y una guía de cartera LNbits"
preheader: "Versiones verificadas y cambios prácticos de Nostr del 11 al 18 de diciembre."
coverageStart: "2026-12-11T09:00:00Z"
coverageEnd: "2026-12-18T09:00:00Z"
timezone: "Europe/Zurich"
---
## Las versiones de Nostr WoT no cambian

La ventana exacta de evidencia de esta edición va del 11 de diciembre a las 09:00 UTC al 18 de diciembre a las 09:00 UTC. [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) y [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) muestran Nostr WoT Extension 0.8.25, actualizada el 12 de noviembre. npm muestra [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publicado el 12 de noviembre, y [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publicado el 15 de noviembre. No se publicó una nueva extensión ni un nuevo paquete del SDK durante esta ventana.

## Amber 7 lleva la firma más allá de Android

Amber publicó [7.0.0](https://github.com/greenart7c3/Amber/releases/tag/v7.0.0) el 14 de diciembre y [7.0.1](https://github.com/greenart7c3/Amber/releases/tag/v7.0.1) más tarde ese día. La versión añade aplicaciones de firma para Windows, macOS y Linux, además de un cliente de línea de comandos. Las solicitudes de escritorio pueden usar relés públicos, un relé WebSocket local o un socket local NIP-5F. Android también obtiene una ruta de proxy hacia un bunker y controles más estrictos para las solicitudes.

Conviene usar 7.0.1 porque corrige un informe falso de cierre en Android cuando el fabricante del teléfono detiene el servicio de conectividad. La revisión confirmó los registros públicos de las versiones y las etiquetas del código fuente. No instaló ni ejecutó los paquetes, así que una instalación nueva debe verificar el archivo descargado y probar las aprobaciones con una identidad desechable.

## NIP-82 define eventos para versiones de software

[NIP-82](https://github.com/nostr-protocol/nips/blob/8efedb126340e6e04fe23f79ce733ad525e3e9dc/82.md) se incorporó el 13 de diciembre como una especificación opcional en borrador. Separa aplicaciones, versiones, archivos descargables, conjuntos curados, pruebas de certificados y relés de catálogos en distintos tipos de evento. Los archivos pueden incluir un hash SHA-256, versión, tipo MIME y plataformas compatibles, lo que ofrece datos estructurados para que clientes compatibles comprueben las descargas.

La especificación hace que la evidencia de una versión se pueda consultar mediante relés. No demuestra que un archivo sea seguro o confiable, y su incorporación no significa que las tiendas o los clientes ya la admitan.

## Conecta LNbits con credenciales limitadas

Esta semana se compartió la guía existente [Conectar LNbits a Nostr WoT](https://nostrwot.com/es/guides/lnbits-wallet-setup). Compara una conexión NWC dedicada con el acceso directo mediante la API Admin de LNbits. NWC puede tener permisos separados, un límite de gasto y un vencimiento. El acceso directo necesita la clave Admin API de la cartera, que puede gastar desde esa cartera.

La guía explica cómo comprobar el saldo, las facturas y el historial de pagos después de la configuración. Las URL de emparejamiento y las claves API son credenciales y deben mantenerse privadas. Si no se conoce el resultado de un pago, revisa el historial de LNbits antes de intentarlo de nuevo.
