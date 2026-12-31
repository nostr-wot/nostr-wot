import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { generateAlternates, generateOpenGraph, generateTwitter } from "@/lib/metadata";
import { withMetadataPolicy } from "@/lib/metadata-policy";

type DocSection = "extension" | "getting-started" | "lnbits-proxy" | "oracle" | "sdk";
type DocCopy = { title: string; description: string };

export function docMetadata(path: string, locale: Locale, copy: DocCopy, keywords?: string[]): Metadata {
  return {
    ...copy,
    keywords,
    alternates: generateAlternates(path, locale),
    openGraph: generateOpenGraph({ ...copy, path, locale }),
    twitter: generateTwitter(copy),
  };
}

export function sectionMetadata(section: DocSection, keywords?: string[]) {
  return withMetadataPolicy(async ({ params }) => {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "docs.meta" });
    return docMetadata(`/docs/${section}`, locale as Locale, {
      title: t(`${section}.title`),
      description: t(`${section}.description`),
    }, keywords);
  });
}
