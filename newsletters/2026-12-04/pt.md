---
issue: "2026-12-04"
locale: "pt"
status: "prepared"
subject: "Citrine 3.3.5 e o estado atual das versões do Nostr WoT"
preheader: "Versões verificadas de 27 de novembro a 4 de dezembro e um guia prático de migração com passkey."
coverageStart: "2026-11-27T09:00:00Z"
coverageEnd: "2026-12-04T09:00:00Z"
timezone: "Europe/Zurich"
---

## As versões publicadas do Nostr WoT não mudaram nesta semana

A janela exata de evidências desta edição vai de 27 de novembro às 09:00 UTC até 4 de dezembro às 09:00 UTC. A [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) mostra a Nostr WoT Extension 0.8.25, atualizada em 11 de novembro, e o [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) mostra a versão 0.8.25, atualizada em 12 de novembro. As duas publicações são anteriores a esta janela.

O registro npm mostra [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publicado em 12 de novembro, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publicado em 15 de novembro. Os changelogs publicados correspondem a essas versões. Nenhuma nova extensão ou pacote do SDK foi publicado durante os sete dias desta edição.

## Citrine 3.3.5 reduz o trabalho em segundo plano

[Citrine 3.3.5](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.5) foi publicada em 27 de novembro às 10:04 UTC. A versão reduz a frequência e a atividade dos workers em segundo plano, mantém o serviço Tor ativo apenas quando necessário e desativa parte do comportamento em segundo plano quando o dispositivo está no modo de baixo consumo.

A série 3.3 migrou o suporte Tor integrado do Citrine para o Arti, adicionou acesso SOCKS local autenticado e preservou os endereços onion existentes durante a migração. Ela também incluiu limpeza de eventos duplicados no banco de dados. Nossa [análise documentada do Citrine](https://nostrwot.com/news/2026-12-01/citrine-3-3-tor-and-battery) explica a sequência e seus limites.

Essas conclusões vêm das notas de versão e do código-fonte. Não instalamos o APK, não verificamos sua assinatura separada, não executamos uma migração real de relés nem reproduzimos um teste de bateria. Faça backup dos dados do Citrine antes da atualização e depois confirme que os relés esperados e o endereço onion continuam funcionando.

## Guia em destaque: migrar uma conta compatível com passkey

Nosso [guia de migração com passkey](https://nostrwot.com/guides/migrate-passkey-account-to-nostr-wot) mostra como manter a mesma identidade pública Nostr ao adicionar uma nova credencial passkey do Nostr WoT. Inicie a recuperação no domínio original da passkey, confirme que o npub recuperado corresponde à conta esperada, adicione a nova credencial e teste-a antes de depender dela.

O processo depende de uma passkey PRF compatível e do formato de recuperação do provedor original. Não é uma transferência universal de passkeys. Mantenha a rota de recuperação original até testar a nova credencial com sucesso.
