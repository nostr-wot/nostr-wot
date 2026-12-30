import { DeveloperScene } from "@/components/illustrations/chapters/DeveloperScene";
import { DocLinkCard } from "@/components/docs/DocLinkCard";
import { serializeJsonLd } from '@/lib/serialize-jsonld';
import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { CodeBlock, InlineCode, LinkButton, PageHero, focusRing } from "@/components/ui";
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
  const help = await getTranslations("help");
  const integrations = await getTranslations("passkeyIntegrations");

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
              <LinkButton href="/docs/getting-started">{t("sidebar.quickStart")}</LinkButton>
              <Link href="/help" className={`rounded font-medium text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`}>{help("title")}</Link>
            </div>
          </PageHero>
          <h2 className="mb-5 text-2xl tracking-tight">{t("integration.choose")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <DocLinkCard href="/docs/extension" title={t("overview.extension.title")}>
              {t("overview.extension.description")} <InlineCode>{t("overview.extension.api")}</InlineCode> {t("overview.extension.forClientSide")}
            </DocLinkCard>
            <DocLinkCard href="/docs/sdk" title={t("integration.sdkTitle")}>{t("integration.sdkDescription")}</DocLinkCard>
            <DocLinkCard href="/docs/oracle" title={t("overview.oracle.title")}>{t("overview.oracle.description")}</DocLinkCard>
            <DocLinkCard href="/docs/lnbits-proxy" title={t("overview.lnbitsProxy.title")}>{t("overview.lnbitsProxy.description")}</DocLinkCard>
            <div className="sm:col-span-2">
              <DocLinkCard href="/passkey-integrations" title={integrations("cardTitle")}>{integrations("cardBody")}</DocLinkCard>
            </div>
          </div>
        </div>
        <h2>{t("integration.exampleTitle")}</h2>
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
