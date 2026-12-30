import {getTranslations} from 'next-intl/server';
import {CodeBlock, TerminalBlock} from '@/components/ui';
import {Link} from '@/i18n/routing';
import {packageInstall} from './sdk-guide';

export default async function Content() {
  const t = await getTranslations('docs.sdk');
  return <section id="ui" className="scroll-mt-24">
    <p>{t('uiDescription')}</p>
    <TerminalBlock commands={[packageInstall('@nostr-wot/ui')]} />
    <CodeBlock language="tsx" code={`"use client";
import type { NostrClient } from 'nostr-wot-sdk';
import { NostrProvider, useSession } from 'nostr-wot-sdk/react';
import { LoginButton } from '@nostr-wot/ui';
import '@nostr-wot/ui/styles.css';

function Account() {
  const { pubkey } = useSession();
  return <><LoginButton /><output>{pubkey}</output></>;
}

export function App({ client }: { client: NostrClient }) {
  return <NostrProvider client={client}><Account /></NostrProvider>;
}`} />
    <p><Link href="/docs/sdk/core/setup">{t('setupTitle')}</Link></p>
  </section>;
}
