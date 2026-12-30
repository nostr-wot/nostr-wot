import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {ChevronDownIcon} from '@/components/icons';
import {DocTopicCards} from '@/components/docs/DocTopicCards';
import {SdkExample} from '@/components/docs/SdkExample';
import {nextTasks} from '@/components/docs/sdk-guide';
import {Badge, ExternalLinkButton, focusRing} from '@/components/ui';
import {Link} from '@/i18n/routing';
import type {Locale} from '@/i18n/config';
import {breadcrumbJsonLd, JsonLd} from '@/lib/jsonld';
import {generateAlternates, generateOpenGraph, generateTwitter, getFullUrl} from '@/lib/metadata';
import {withMetadataPolicy} from '@/lib/metadata-policy';
import {sdkPackages, sdkTopics, sdkMoves} from '@/lib/sdk-docs.mjs';

type Props = {params: Promise<{locale: Locale}>};
const path = '/docs/sdk';

async function metadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations('docs.sdk');
  const title = t('metaTitle');
  const description = t('description');
  return {
    title, description, alternates: generateAlternates(path, locale),
    openGraph: generateOpenGraph({title, description, path, locale}),
    twitter: generateTwitter({title, description}),
  };
}
export const generateMetadata = withMetadataPolicy(metadata);

export default async function SDKDocsPage({params}: Props) {
  const {locale} = await params;
  const t = await getTranslations('docs');
  const url = getFullUrl(path, locale);
  return <article className="prose prose-gray dark:prose-invert max-w-none">
    <JsonLd data={[
      breadcrumbJsonLd([{name: t('meta.title'), url: getFullUrl('/docs', locale)}, {name: t('sidebar.sdkPackages'), url}]),
      {'@context': 'https://schema.org', '@type': 'TechArticle', headline: t('sdk.title'), description: t('sdk.description'), url, inLanguage: locale},
    ]} />
    <h1>{t('sdk.title')}</h1>
    <p className="lead">{t('sdk.start')}</p>
    <section id="quickstart" className="scroll-mt-24">
      <h2>{t('sdk.firstTask')}</h2>
      <SdkExample id="quickstart" />
      <p>{t.rich('sdk.result', {code: text => <code>{text}</code>})}</p>
      <div className="not-prose flex flex-wrap items-center gap-4">
        <a className={`btn btn-primary text-sm ${focusRing}`} href="/sdk/playground/index.html">{t('sdk.play')}</a>
        <ExternalLinkButton href="https://github.com/nostr-wot/nostr-wot-sdk/tree/main/examples/trust-feed" variant="outline" size="sm">
          {t('sdk.app')}
        </ExternalLinkButton>
      </div>
    </section>
    <section id="tasks" className="scroll-mt-24">
      <h2>{t('sdk.tasks')}</h2>
      <DocTopicCards topics={nextTasks} />
      <p>{t('sdk.agents')} <a href="/sdk/sdk.json">sdk.json</a> · <a href="/sdk/llms.txt">llms.txt</a> · <a href="/sdk/agents.md#read-only-mcp-server">CLI + MCP</a> · <a href="/sdk/exports.json">exports.json</a></p>
    </section>
    <section id="packages" className="scroll-mt-24">
      <h2>{t('packageDocs.title')}</h2>
      <p>{t('packageDocs.intro')}</p>
      <div className="not-prose divide-y divide-gray-200 dark:divide-gray-700">
        {sdkPackages.map(pkg => <Link key={pkg.slug} href={pkg.href}
          className={`group grid gap-1 py-4 sm:grid-cols-[minmax(13rem,2fr)_3fr] sm:gap-4 ${focusRing}`}>
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-semibold group-hover:text-primary">{pkg.name}</span>
            <Badge variant="neutral" size="sm">v{pkg.version}</Badge>
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">{t(`sdk.roles.${pkg.role}`)}</span>
        </Link>)}
      </div>
    </section>
    <details id="migration" className="group animated-disclosure mt-6 scroll-mt-24 rounded-xl border border-gray-200 dark:border-gray-700">
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-5 font-semibold ${focusRing}`}>
        {t('packageDocs.migration')}
        <ChevronDownIcon aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-3">
        <p>{t('packageDocs.migrationIntro')}</p>
        <div className="overflow-x-auto">
          <table>
            <thead><tr><th scope="col">{t('packageDocs.old')}</th><th scope="col">{t('packageDocs.new')}</th></tr></thead>
            <tbody>{sdkMoves.map(move => <tr key={move.from}><td><code>{move.from}</code></td><td><code>{move.to}</code></td></tr>)}</tbody>
          </table>
        </div>
        <p><a href="https://github.com/nostr-wot/nostr-wot-sdk/blob/main/docs/package-migration.md">{t('packageDocs.migrationTitle')}</a></p>
      </div>
    </details>
    <section id="topics" className="scroll-mt-24">
      <h2>{t('packageDocs.topics')}</h2>
      <ul className="sm:columns-2 sm:gap-8">{sdkTopics.map(topic =>
        <li key={topic.id} id={topic.id} className="scroll-mt-24 break-inside-avoid">
          <Link href={topic.href}>{t(topic.title)}</Link>
        </li>)}</ul>
    </section>
  </article>;
}
