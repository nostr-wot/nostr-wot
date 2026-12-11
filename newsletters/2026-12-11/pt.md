---
issue: "2026-12-11"
locale: "pt"
status: "prepared"
subject: "Versões atuais do Nostr WoT e três guias práticos"
preheader: "Estado verificado de 4 a 11 de dezembro e guias sobre identidade, confiança e NWC."
coverageStart: "2026-12-04T09:00:00Z"
coverageEnd: "2026-12-11T09:00:00Z"
timezone: "Europe/Zurich"
---
## As versões publicadas do Nostr WoT permanecem inalteradas

A janela exata de evidências desta edição vai de 4 de dezembro às 09:00 UTC até 11 de dezembro às 09:00 UTC. A [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) mostra a Nostr WoT Extension 0.8.25, atualizada em 11 de novembro, e o [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) mostra a versão 0.8.25, atualizada em 12 de novembro. As duas publicações são anteriores a esta janela.

O npm continua mostrando [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), publicado em 12 de novembro, e [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), publicado em 15 de novembro. Os changelogs publicados correspondem a essas versões. Nenhuma nova extensão ou pacote do SDK foi publicado durante estes sete dias.

## Use uma identidade em aplicativos Nostr compatíveis

Nosso [guia de Nostr para iniciantes](https://nostrwot.com/guides/nostr-for-beginners) explica como criar e guardar uma cópia de uma identidade, conectar clientes compatíveis, escolher relays, seguir pessoas e publicar uma primeira nota. O tutorial vinculado de 2:08 mostra a mesma identidade passando entre aplicativos enquanto a extensão Nostr WoT mantém a chave privada e as aprovações de permissões no navegador.

O limite importa. Os clientes podem se comportar de maneiras diferentes e a cobertura dos relays não é idêntica. A extensão mantém o controle das assinaturas com o usuário, mas não torna todos os clientes confiáveis nem garante que todos os relays entreguem os mesmos dados.

## Revise o que uma pontuação de confiança mede

O [guia para personalizar as configurações de confiança](https://nostrwot.com/guides/customizing-trust) cobre consultas locais, remotas e híbridas do grafo, profundidade de um a três saltos, pesos de saltos, bônus de caminhos e regras de silenciamento. Depois de mudar uma configuração, você pode testar um npub e revisar o resultado em seu contexto.

Essa pontuação experimental descreve relações em um grafo de seguidores. Ela não comprova identidade, verdade ou segurança. Consultas remotas e híbridas podem compartilhar com o oráculo configurado a chave pública que está sendo verificada.

## Dê ao Alby Hub uma conexão NWC dedicada

O [guia do Alby Hub com NWC](https://nostrwot.com/guides/alby-hub-nwc) mostra como criar uma conexão separada com permissões, orçamento e validade próprios. Ele relaciona `get_info`, `get_balance`, `pay_invoice`, `make_invoice`, `lookup_invoice` e `list_transactions` aos recursos habilitados na extensão e explica como verificar o acesso sem enviar um pagamento.

O URI NWC é uma credencial e deve permanecer privado. O NWC controla o acesso do aplicativo, não a custódia ou a recuperação de fundos. Se o resultado de um pagamento for desconhecido, verifique o histórico do Hub antes de tentar novamente.
