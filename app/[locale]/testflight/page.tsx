import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { withMetadataPolicy } from "@/lib/metadata-policy";
import { generateAlternates, generateOpenGraph, generateTwitter } from "@/lib/metadata";
import type { Locale } from "@/i18n/config";
import RequestForm from "./RequestForm";

type Props = { params: Promise<{ locale: string }> };

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("testflight");
  const title = t("title");
  const description = t("description");
  const path = "/testflight";
  return {
    title,
    description,
    alternates: generateAlternates(path, locale as Locale),
    openGraph: generateOpenGraph({ title, description, path, locale: locale as Locale }),
    twitter: generateTwitter({ title, description }),
  };
}

export const generateMetadata = withMetadataPolicy(pageMetadata);

export default async function TestFlightPage() {
  const t = await getTranslations("testflight");
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
      <p className="text-sm font-medium uppercase tracking-widest text-primary-dark dark:text-indigo-300">
        Nostr WoT · iPhone
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{t("heading")}</h1>
      <p className="mb-8 mt-5 text-lg text-gray-600 dark:text-gray-400">{t("intro")}</p>
      <RequestForm />
      <ol className="mt-10 list-inside list-decimal space-y-3 text-gray-700 dark:text-gray-300">
        <li>{t("stepRequest")}</li>
        <li>{t("stepInstall")}</li>
        <li>{t("stepInvitation")}</li>
      </ol>
      <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">{t("notice")}</p>
    </main>
  );
}
