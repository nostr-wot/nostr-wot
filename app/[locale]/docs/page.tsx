import { DeveloperScene } from "@/components/illustrations/chapters/DeveloperScene";
import { docTasks } from "@/components/docs/tasks";
import { ArrowRightIcon, CodeOutlineIcon, GlobeIcon, NetworkIcon, PuzzleIcon, ServerIcon } from "@/components/icons";
import { DocLinkCard } from "@/components/docs/DocLinkCard";
import { serializeJsonLd } from '@/lib/serialize-jsonld';
import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { CodeBlock, LinkButton, PageHero, focusRing } from "@/components/ui";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { type Locale } from "@/i18n/config";

type Props = {
  params: Promise<{ locale: string }>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("docs.meta");
  const title = t("pageTitle");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr wot docs", "nostr wot api"],
    alternates: generateAlternates("/docs", locale as Locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: "/docs",
      locale: locale as Locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

export default async function DocsOverviewPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("docs");
  const integrations = await getTranslations("passkeyIntegrations");

  const tools = [
    { id: "extension", href: "/docs/extension", Icon: PuzzleIcon, title: t("overview.extension.title") },
    { id: "sdk", href: "/docs/sdk", Icon: CodeOutlineIcon, title: t("integration.sdkTitle") },
    { id: "oracle", href: "/docs/oracle", Icon: NetworkIcon, title: t("overview.oracle.title") },
    { id: "proxy", href: "/docs/lnbits-proxy", Icon: ServerIcon, title: t("overview.lnbitsProxy.title") },
    { id: "passkeys", href: "/passkey-integrations", Icon: GlobeIcon, title: integrations("cardTitle") },
  ];

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "name": t("labels.structuredTitle"),
    "description": t("labels.structuredDescription"),
    "url": getFullUrl("/docs", locale as Locale),
    "inLanguage": locale,
    "author": {
      "@type": "Organization",
      "name": "Nostr Web of Trust",
      "url": "https://nostrwot.com",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <article>
        <div className="not-prose">
          <PageHero variant="inset" align="left" title={t("hero.title")} subtitle={t("hero.subtitle")} artwork={<DeveloperScene />}>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <LinkButton href="/docs/getting-started">{t("landing.start")} <ArrowRightIcon className="size-5" /></LinkButton>
              <Link href="/help" className={`rounded font-medium text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`}>{t("landing.help")}</Link>
            </div>
          </PageHero>
          <h2 className="mb-4 text-2xl tracking-tight">{t("landing.tasks")}</h2>
          <div data-stagger className="grid gap-3 sm:grid-cols-2">
            {docTasks.map(({ id, href, Icon, tone }) => (
              <DocLinkCard key={id} variant="action" href={href} title={t(`landing.${id}`)}
                icon={<span className={`grid size-10 place-items-center rounded-xl ${tone}`}><Icon className="size-5" /></span>} />
            ))}
          </div>
          <h2 className="mt-9 mb-2 text-2xl tracking-tight">{t("landing.reference")}</h2>
          <ul data-stagger className="divide-y divide-gray-200 dark:divide-gray-800">
            {tools.map(({ id, href, Icon, title }) => (
              <li key={id}>
                <DocLinkCard variant="row" href={href} title={title} icon={<Icon className="size-7" />}>
                  {t(`landing.${id}`)}
                </DocLinkCard>
              </li>
            ))}
          </ul>
        </div>
        <h2>{t("landing.example")}</h2>
        <p>{t("integration.exampleDescription")}</p>

        <CodeBlock
          language="typescript"
          code={`const from = "a".repeat(64); // Replace with your public key
const to = "b".repeat(64); // Replace with the target public key
const query = new URLSearchParams({ from, to, max_hops: "2" });
const response = await fetch(
  "https://wot-oracle.mappingbitcoin.com/distance?" + query
);
if (!response.ok) throw new Error("Oracle HTTP " + response.status);
const { hops } = await response.json();
console.log(hops === null ? "No indexed path within 2 hops" : hops);
// Follow distance is evidence of a connection, not a trust score.
// Use /trust for separate public mute evidence.`}
        />
        <p>{t.rich("integration.sdkCompatibilityLink", { link0: chunks => <Link href="/docs/sdk/wot">{chunks}</Link> })}</p>
      </article>
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
