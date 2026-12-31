import { serializeJsonLd } from '@/lib/serialize-jsonld';
import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PlaygroundContent from "./PlaygroundContent";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { type Locale } from "@/i18n/config";

type Props = {
  params: Promise<{ locale: string }>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("playground.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr wot playground", "nostr trust explorer"],
    alternates: generateAlternates("/playground", locale as Locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: "/playground",
      locale: locale as Locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

export default async function PlaygroundPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("playground");

  // JSON-LD structured data for the playground page
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": t("meta.title"),
    "description": t("meta.description"),
    "url": getFullUrl("/playground", locale as Locale),
    "inLanguage": locale,
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Web Browser",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    "featureList": [t("hero.subtitle"), t("graph.viewGraph"), t("graph.viewList"), t("graph.viewTimeline")],
    "provider": {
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
      <PlaygroundContent />
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
