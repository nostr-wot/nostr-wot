---
issue: "2026-12-11"
locale: "es"
status: "prepared"
subject: "Versiones actuales de Nostr WoT y tres guías prácticas"
preheader: "Estado verificado del 4 al 11 de diciembre y guías sobre identidad, confianza y NWC."
coverageStart: "2026-12-04T09:00:00Z"
coverageEnd: "2026-12-11T09:00:00Z"
timezone: "Europe/Zurich"
---
## Las versiones publicadas de Nostr WoT no cambian

La ventana exacta de evidencia de esta edición va del 4 de diciembre a las 09:00 UTC al 11 de diciembre a las 09:00 UTC. [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) muestra Nostr WoT Extension 0.8.25, actualizada el 11 de noviembre, y [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) muestra la versión 0.8.25, actualizada el 12 de noviembre. Ambas publicaciones son anteriores a esta ventana.

npm sigue mostrando [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publicado el 12 de noviembre, y [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publicado el 15 de noviembre. Sus changelogs publicados coinciden con esas versiones. No se publicó una nueva extensión ni un nuevo paquete del SDK durante estos siete días.

## Usa una identidad en aplicaciones Nostr compatibles

Nuestra [guía de Nostr para principiantes](https://nostrwot.com/es/guides/nostr-para-principiantes) explica cómo crear y guardar una copia de una identidad, conectar clientes compatibles, elegir relés, seguir a otras personas y publicar una primera nota. El tutorial enlazado de 2:08 muestra la misma identidad pasando entre aplicaciones mientras la extensión Nostr WoT mantiene la clave privada y las aprobaciones de permisos en el navegador.

El límite importa. Los clientes pueden comportarse de forma distinta y la cobertura de los relés no es idéntica. La extensión deja el control de las firmas en manos del usuario, pero no convierte a todos los clientes en confiables ni garantiza que todos los relés entreguen los mismos datos.

## Revisa qué mide una puntuación de confianza

La [guía para personalizar los ajustes de confianza](https://nostrwot.com/guides/customizing-trust) cubre consultas locales, remotas e híbridas del grafo, una profundidad de uno a tres saltos, los pesos de cada salto, las bonificaciones por rutas y las reglas de silencio. Después de cambiar un ajuste, puedes probar un npub y revisar el resultado en contexto.

Esta puntuación experimental describe relaciones en un grafo de seguidores. No demuestra identidad, verdad o seguridad. Las consultas remotas e híbridas pueden compartir con el oráculo configurado la clave pública que se está comprobando.

## Dale a Alby Hub una conexión NWC dedicada

La [guía de Alby Hub con NWC](https://nostrwot.com/guides/alby-hub-nwc) muestra cómo crear una conexión separada con sus propios permisos, presupuesto y vencimiento. Relaciona `get_info`, `get_balance`, `pay_invoice`, `make_invoice`, `lookup_invoice` y `list_transactions` con las funciones que habilitan en la extensión, y explica cómo comprobar el acceso sin enviar un pago.

El URI de NWC es una credencial y debe mantenerse privado. NWC controla el acceso de la aplicación, no la custodia ni la recuperación de fondos. Si el resultado de un pago es desconocido, comprueba el historial de Hub antes de intentarlo otra vez.
