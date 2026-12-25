---
issue: "2026-12-25"
locale: "pt"
status: "prepared"
subject: "Backups criptografados no Amber e verificações de CI no Hashtree"
preheader: "Versões do Nostr WoT, Amber 7.2.0, Hashtree 0.5.36 e dois guias para revisitar."
coverageStart: "2026-12-18T09:00:00Z"
coverageEnd: "2026-12-25T09:00:00Z"
timezone: "Europe/Zurich"
---
## Versões do Nostr WoT

A [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) e o [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) continuam a listar a extensão Nostr WoT 0.8.25, publicada em novembro. No npm, estão disponíveis [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), de 12 de novembro, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), de 15 de novembro. Não encontramos novas versões da extensão ou do SDK das 09:00 UTC de 18 de dezembro às 09:00 UTC de 25 de dezembro.

## Amber 7.2.0 adiciona backups criptografados para migração

O [Amber 7.2.0](https://github.com/greenart7c3/Amber/releases/tag/v7.2.0) foi lançado em 21 de dezembro. No Android e no desktop, um backup criptografado agora pode incluir os apps conectados e suas permissões junto com as contas. No Android, dá para selecionar o que restaurar. As duas plataformas passam a oferecer notificações opcionais de assinatura automática, desativadas por padrão. Antes de deixar o dispositivo antigo de lado, revise as permissões restauradas e teste uma solicitação de um dos apps conectados.

## Hashtree adiciona verificações opcionais de CI antes do merge

O [Hashtree 0.5.36](https://github.com/mmalmi/hashtree/releases/tag/v0.5.36), lançado em 21 de dezembro, adiciona comandos para consultar execuções de CI no Nostr e permite exigir verificações de CI confiáveis antes de fazer o merge de um pull request. Se você mantém um repositório dessa forma, decida primeiro em quais resultados de CI confia. A equipe de manutenção pode ativar essa opção.

## Dois guias para revisitar

Nesta semana, compartilhamos dois guias já publicados do Nostr WoT. No [guia do WoT Playground](https://nostrwot.com/guides/wot-playground), comece pelos perfis que você segue diretamente, expanda um nó e veja os caminhos até aquele perfil. Para receber sats, o [guia de endereço Lightning](https://nostrwot.com/guides/lightning-address) mostra como reivindicar um endereço com o Quick Setup e adicioná-lo ao perfil. Vale atualizar o perfil se alguém ainda usa um endereço antigo.
