import PolicyLayout from "@/components/layout/PolicyLayout";
import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { generateAlternates, generateOpenGraph, generateTwitter } from "@/lib/metadata";
import { type Locale } from "@/i18n/config";
import AppSection from "./AppSection";

type Props = {
  params: Promise<{ locale: string }>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("terms.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr wot terms"],
    alternates: generateAlternates("/terms", locale as Locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: "/terms",
      locale: locale as Locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("terms");

  return (
    <PolicyLayout
      locale={locale as Locale}
      path="/terms"
      title={t("hero.title")}
      description={t("meta.description")}
      updated={t("hero.lastUpdated")}
      introduction={[t("intro.description")]}
      contentsTitle={t("contents.title")}
      sections={[
        { id: "acceptance", label: t("contents.acceptance") },
        { id: "license", label: t("contents.license") },
        { id: "use-restrictions", label: t("contents.useRestrictions") },
        { id: "extension", label: t("contents.extension") },
        { id: "oracle", label: t("contents.oracle") },
        { id: "app", label: t("contents.app") },
        { id: "disclaimer", label: t("contents.disclaimer") },
        { id: "limitation", label: t("contents.limitation") },
        { id: "changes", label: t("contents.changes") },
        { id: "contact", label: t("contents.contact") },
      ]}
    >
      {/* Acceptance of Terms */}
      <section id="acceptance" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("acceptance.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("acceptance.description")}
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          {t("acceptance.agreement")}
        </p>
      </section>

      {/* License */}
      <section id="license" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("license.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("license.description")}
        </p>
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-3">{t("license.gplTitle")}</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
            {t("license.gplDescription")}
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 text-sm space-y-2">
            <li>{t("license.rights.use")}</li>
            <li>{t("license.rights.copy")}</li>
            <li>{t("license.rights.modify")}</li>
            <li>{t("license.rights.distribute")}</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-4">
            {t("license.conditions")}{" "}
            <a href="https://www.gnu.org/licenses/gpl-3.0.html" className="text-primary hover:underline">{t("license.fullText")}</a>
          </p>
        </div>
      </section>

      {/* Use Restrictions */}
      <section id="use-restrictions" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("useRestrictions.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("useRestrictions.description")}
        </p>
        <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 space-y-2">
          <li>{t("useRestrictions.items.illegal")}</li>
          <li>{t("useRestrictions.items.harm")}</li>
          <li>{t("useRestrictions.items.interfere")}</li>
          <li>{t("useRestrictions.items.reverseEngineer")}</li>
          <li>{t("useRestrictions.items.impersonate")}</li>
          <li>{t("useRestrictions.items.spam")}</li>
        </ul>
      </section>

      {/* Browser Extension */}
      <section id="extension" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("extension.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("extension.description")}
        </p>

        <h3 className="text-lg font-semibold mb-3">{t("extension.functionality.title")}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("extension.functionality.description")}
        </p>

        <h3 className="text-lg font-semibold mb-3">{t("extension.updates.title")}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("extension.updates.description")}
        </p>

        <h3 className="text-lg font-semibold mb-3">{t("extension.thirdParty.title")}</h3>
        <p className="text-gray-600 dark:text-gray-400">
          {t("extension.thirdParty.description")}
        </p>
      </section>

      {/* Oracle API */}
      <section id="oracle" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("oracle.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("oracle.description")}
        </p>

        <h3 className="text-lg font-semibold mb-3">{t("oracle.availability.title")}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("oracle.availability.description")}
        </p>

        <h3 className="text-lg font-semibold mb-3">{t("oracle.rateLimit.title")}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("oracle.rateLimit.description")}
        </p>

        <h3 className="text-lg font-semibold mb-3">{t("oracle.accuracy.title")}</h3>
        <p className="text-gray-600 dark:text-gray-400">
          {t("oracle.accuracy.description")}
        </p>
      </section>

      {/* Nostr WoT app (iOS) */}
      <AppSection />

      {/* Disclaimer */}
      <section id="disclaimer" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("disclaimer.title")}</h2>
        <div className="bg-trust-yellow/5 border border-trust-yellow/20 rounded-xl p-6">
          <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">
            {t("disclaimer.asIs")}
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {t("disclaimer.noWarranty")}
          </p>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-400 space-y-2 text-sm">
            <li>{t("disclaimer.items.merchantability")}</li>
            <li>{t("disclaimer.items.fitness")}</li>
            <li>{t("disclaimer.items.nonInfringement")}</li>
            <li>{t("disclaimer.items.accuracy")}</li>
          </ul>
        </div>
      </section>

      {/* Limitation of Liability */}
      <section id="limitation" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("limitation.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("limitation.description")}
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          {t("limitation.noLiability")}
        </p>
      </section>

      {/* Changes to Terms */}
      <section id="changes" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">{t("changes.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {t("changes.description")}
        </p>
        <p className="text-gray-600 dark:text-gray-400">
          {t("changes.notification")}
        </p>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2 className="text-2xl font-bold mb-4">{t("contact.title")}</h2>
        <p className="text-gray-600 dark:text-gray-400">
          {t("contact.description")}{" "}
          <Link href="/contact" className="text-primary hover:underline">
            {t("contact.link")}
          </Link>
          .
        </p>
      </section>
    </PolicyLayout>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
