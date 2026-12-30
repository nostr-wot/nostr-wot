import { sectionMetadata } from "@/components/docs/metadata";
import { DocLinkCard } from "@/components/docs/DocLinkCard";
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/routing';
import {sdkPackages,sdkTopics,sdkMoves} from '@/lib/sdk-docs.mjs';

export const generateMetadata = sectionMetadata("sdk");

export default async function SDKDocsPage(){
  const t=await getTranslations('docs');
  return <article className="prose prose-gray dark:prose-invert max-w-none">
    <h1>{t('sdk.title')}</h1><p className="lead">{t('packageDocs.intro')}</p>
    <section id="packages"><h2>{t('packageDocs.title')}</h2>
      <div className="not-prose grid gap-4 sm:grid-cols-2">
        {sdkPackages.map(pkg => (
          <DocLinkCard key={pkg.slug} href={pkg.href} variant="package" title={pkg.name} version={pkg.version}>
            {t(`sdk.roles.${pkg.role}`)}
          </DocLinkCard>
        ))}
      </div>
    </section>
    <section id="migration" className="scroll-mt-24"><h2>{t('packageDocs.migration')}</h2><p>{t('packageDocs.migrationIntro')}</p>
      <div className="overflow-x-auto"><table><thead><tr><th>{t('packageDocs.old')}</th><th>{t('packageDocs.new')}</th></tr></thead><tbody>{sdkMoves.map(move=><tr key={move.from}><td><code>{move.from}</code></td><td><code>{move.to}</code></td></tr>)}</tbody></table></div>
      <p><a href="https://github.com/nostr-wot/nostr-wot-sdk/blob/main/docs/package-migration.md">{t('packageDocs.migrationTitle')}</a></p>
    </section>
    <h2>{t('packageDocs.topics')}</h2>
    <ul>{sdkTopics.map(topic=><li key={topic.id} id={topic.id} className="scroll-mt-24"><Link href={topic.href}>{t(topic.title)}</Link></li>)}</ul>
  </article>;
}
