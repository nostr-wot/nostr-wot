---
issue: "2027-01-01"
locale: "pt"
status: "prepared"
subject: "Nostr WoT SDK 4 já está no npm"
preheader: "Experimente um grafo de confiança local, revise os imports da v3 e veja os novos padrões do Amber."
coverageStart: "2026-12-25T09:00:00Z"
coverageEnd: "2027-01-01T09:00:00Z"
timezone: "Europe/Zurich"
---
## Experimente o SDK 4 com um grafo de confiança local

[nostr-wot-sdk 4.0.2](https://www.npmjs.com/package/nostr-wot-sdk/v/4.0.2) e [@nostr-wot/ui 3.1.0](https://www.npmjs.com/package/@nostr-wot/ui/v/3.1.0) foram publicados em 30 de dezembro. Com Node.js 24, execute `npx -y nostr-wot-sdk@4.0.2 demo --json`. Após baixar o pacote, o exemplo usa um grafo sintético e dispensa relay e assinador. Alice segue Bob, Bob segue Carol e o resultado é de dois saltos.

Se você usa a v3, comece pelo [guia de migração](https://github.com/nostr-wot/nostr-wot-sdk/blob/8def1e7aa2683f6e29c79575ddc3bacfe893b698/docs/package-migration.md). O cliente de aplicativos da v4 começa com `createClient`. Para manter a classe independente `WoT`, importe-a de `@nostr-wot/wot` e adicione esse pacote como dependência direta. Escolha explicitamente um grafo local ou um Oracle hospedado e trate uma consulta indisponível separadamente de uma busca que não encontrou um caminho dentro do limite.

As [notas da versão](https://github.com/nostr-wot/nostr-wot-sdk/releases/tag/nostr-wot-sdk%404.0.2) também descrevem um servidor MCP de leitura para consultar exemplos do SDK, perfis e distâncias de confiança. A UI 3.1.0 adiciona login guiado opcional com assinador temporário, confirmação de backup e configuração do perfil.

## Extensão para navegador

A [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) e o [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) ainda mostram a extensão 0.8.25, publicada em novembro. As versões do SDK não alteram a extensão para navegador.

## Amber e Citrine

[Amber 7.3.0](https://github.com/greenart7c3/Amber/releases/tag/v7.3.0), lançado em 28 de dezembro, define a aprovação manual como padrão para contas recém-configuradas no Android. As permissões solicitadas vêm desmarcadas nas telas de conexão bunker e login. Ao conectar um aplicativo, revise cada permissão antes de aprová-la.

[Citrine 3.4.2](https://github.com/greenart7c3/Citrine/releases/tag/v3.4.2), lançado em 29 de dezembro, permite inserir vários npubs de uma vez no Android ou importar uma lista de perfis seguidos ou de curadoria em Access Control. Revise as entradas importadas antes de usar a lista para decidir quem pode usar o relay.
