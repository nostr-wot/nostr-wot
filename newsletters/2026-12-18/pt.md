---
issue: "2026-12-18"
locale: "pt"
status: "prepared"
subject: "Amber 7, NIP-82 e um guia de carteira LNbits"
preheader: "Lançamentos verificados e mudanças práticas no Nostr de 11 a 18 de dezembro."
coverageStart: "2026-12-11T09:00:00Z"
coverageEnd: "2026-12-18T09:00:00Z"
timezone: "Europe/Zurich"
---
## As versões do Nostr WoT permanecem inalteradas

A janela exata de evidências desta edição vai de 11 de dezembro às 09:00 UTC até 18 de dezembro às 09:00 UTC. A [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) e o [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) mostram a Nostr WoT Extension 0.8.25, atualizada em 12 de novembro. O npm mostra [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publicado em 12 de novembro, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publicado em 15 de novembro. Nenhuma nova extensão ou pacote do SDK foi publicado nesta janela.

## Amber 7 leva a assinatura além do Android

A Amber publicou a [7.0.0](https://github.com/greenart7c3/Amber/releases/tag/v7.0.0) em 14 de dezembro e a [7.0.1](https://github.com/greenart7c3/Amber/releases/tag/v7.0.1) mais tarde no mesmo dia. A versão adiciona aplicativos de assinatura para Windows, macOS e Linux, além de um cliente de linha de comando. As solicitações no desktop podem usar relays públicos, um relay WebSocket local ou um socket NIP-5F local. O Android também recebe uma rota de proxy para um bunker e verificações mais rígidas das solicitações.

Os operadores devem preferir a 7.0.1 porque ela corrige um relatório falso de falha no Android quando o fabricante do telefone interrompe o serviço de conectividade. A revisão confirmou os registros públicos das versões e as tags do código fonte. Ela não instalou nem executou os pacotes, portanto uma nova instalação deve verificar o arquivo baixado e testar as aprovações primeiro com uma identidade descartável.

## NIP-82 define eventos para lançamentos de software

A [NIP-82](https://github.com/nostr-protocol/nips/blob/8efedb126340e6e04fe23f79ce733ad525e3e9dc/82.md) foi integrada em 13 de dezembro como uma especificação opcional em rascunho. Ela separa aplicativos, lançamentos, arquivos para download, conjuntos selecionados, provas de certificados e relays de catálogos em diferentes tipos de evento. Os arquivos podem incluir hash SHA-256, versão, tipo MIME e plataformas compatíveis, oferecendo dados estruturados para clientes compatíveis verificarem os downloads.

A especificação torna as evidências de lançamento consultáveis por relays. Ela não prova que um arquivo é seguro ou confiável, e sua integração não significa que lojas ou clientes já a implementaram.

## Conecte o LNbits com credenciais limitadas

O guia existente [Conecte o LNbits ao Nostr WoT](https://nostrwot.com/guides/lnbits-wallet-setup) foi compartilhado nesta semana. Ele compara uma conexão NWC dedicada com o acesso direto pela API Admin do LNbits. O NWC pode usar permissões separadas, limite de gastos e vencimento. O acesso direto precisa da chave Admin API da carteira, que pode gastar os fundos dessa carteira.

O guia explica como verificar saldo, faturas e histórico de pagamentos depois da configuração. URLs de pareamento e chaves de API são credenciais e devem permanecer privadas. Se o resultado de um pagamento for desconhecido, verifique o histórico do LNbits antes de tentar novamente.
