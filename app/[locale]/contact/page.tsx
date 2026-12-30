import { serializeJsonLd } from '@/lib/serialize-jsonld';
import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ContactContent from "./ContactContent";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { type Locale } from "@/i18n/config";

type Props = {
  params: Promise<{ locale: string }>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("contact.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr wot contact", "nostr web of trust"],
    alternates: generateAlternates("/contact", locale as Locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: "/contact",
      locale: locale as Locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const url = getFullUrl("/contact", locale as Locale);
  const t = await getTranslations("contact.meta");

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": t("title"),
    "description": t("description"),
    url,
    "mainEntity": {
      "@type": "Organization",
      "name": "Nostr Web of Trust",
      "url": "https://nostrwot.com",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "technical support",
          url,
        },
        {
          "@type": "ContactPoint",
          "contactType": "press",
          url,
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ContactContent />
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
