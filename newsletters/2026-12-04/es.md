---
issue: "2026-12-04"
locale: "es"
status: "prepared"
subject: "Citrine 3.3.5 y el estado actual de las versiones de Nostr WoT"
preheader: "Versiones verificadas del 27 de noviembre al 4 de diciembre y una guía práctica de migración con passkey."
coverageStart: "2026-11-27T09:00:00Z"
coverageEnd: "2026-12-04T09:00:00Z"
timezone: "Europe/Zurich"
---

## Las versiones publicadas de Nostr WoT no cambian esta semana

La ventana exacta de evidencia de esta edición va del 27 de noviembre a las 09:00 UTC al 4 de diciembre a las 09:00 UTC. [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) muestra Nostr WoT Extension 0.8.25, actualizada el 11 de noviembre, y [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) muestra la versión 0.8.25, actualizada el 12 de noviembre. Ambas publicaciones son anteriores a esta ventana.

El registro npm muestra [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publicado el 12 de noviembre, y [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publicado el 15 de noviembre. Los changelogs publicados coinciden con esas versiones. No se publicó una nueva extensión ni un nuevo paquete del SDK durante los siete días de esta edición.

## Citrine 3.3.5 reduce el trabajo en segundo plano

[Citrine 3.3.5](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.5) se publicó el 27 de noviembre a las 10:04 UTC. La versión reduce la frecuencia y la actividad de los workers en segundo plano, mantiene el servicio Tor activo solo cuando hace falta y desactiva parte del comportamiento en segundo plano cuando el dispositivo está en modo de bajo consumo.

La serie 3.3 migró el soporte Tor integrado de Citrine a Arti, añadió acceso SOCKS local autenticado y conservó las direcciones onion existentes durante la migración. También incorporó limpieza de eventos duplicados en la base de datos. Nuestro [análisis documentado de Citrine](https://nostrwot.com/es/news/2026-12-01/citrine-3-3-tor-y-bateria) explica la secuencia y sus límites.

Estas conclusiones proceden de las notas de versión y del código fuente. No instalamos el APK, no verificamos su firma separada, no ejecutamos una migración real de relés ni reproducimos una prueba de batería. Antes de actualizar, conviene guardar una copia de los datos de Citrine y comprobar después que los relés esperados y la dirección onion siguen funcionando.

## Guía destacada: migrar una cuenta compatible con passkey

Nuestra [guía de migración con passkey](https://nostrwot.com/guides/migrate-passkey-account-to-nostr-wot) muestra cómo conservar la misma identidad pública de Nostr al añadir una nueva credencial passkey de Nostr WoT. La recuperación debe comenzar en el dominio original de la passkey. Después hay que confirmar que el npub recuperado coincide con la cuenta esperada, añadir la nueva credencial y probarla antes de depender de ella.

El proceso depende de una passkey PRF compatible y del formato de recuperación del proveedor original. No es una transferencia universal de passkeys. Conserva la vía de recuperación original hasta haber probado correctamente la nueva credencial.
