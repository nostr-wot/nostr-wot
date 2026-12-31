import {getTranslations} from 'next-intl/server';
import {CodeBlock, TerminalBlock} from '@/components/ui';
import {Link} from '@/i18n/routing';
import {sdkInstall} from '@/lib/sdk-docs.mjs';

export default async function Content() {
  const t = await getTranslations('docs.sdk');
  return <section id="wot" className="scroll-mt-24">
    <p>{t('wotDescription')}</p>
    <h2>{t('localTitle')}</h2>
    <p>{t('localDescription')}</p>
    <TerminalBlock commands={[sdkInstall('@nostr-wot/wot', 'nostr-wot-sdk')]} />
    <CodeBlock language="typescript" code={`import { WotGraph } from '@nostr-wot/wot/graph';
import { createClient } from 'nostr-wot-sdk';

export async function distance(myPubkey: string, targetPubkey: string) {
  const graph = new WotGraph({
    namespace: myPubkey,
    relays: ['wss://relay.damus.io', 'wss://nos.lol'],
  });
  try {
    await graph.load();
    const crawl = await graph.crawl(myPubkey, { maxHops: 2 });
    if (crawl.stoppedEarly) throw new Error('Incomplete graph');

    const client = createClient({
      trust: { local: graph.asWoTSource(), root: myPubkey },
    });
    try {
      return await client.trust.distance({
        from: myPubkey, to: targetPubkey, maxHops: 2,
      });
    } finally {
      client.close();
    }
  } finally {
    graph.destroy();
  }
}`} />
    <p>{t.rich('trustResult', {code: text => <code>{text}</code>})}</p>
    <p><Link href="/docs/sdk/core/setup">{t('setupTitle')}</Link></p>
  </section>;
}
