import { faqJsonLd, JsonLd } from "@/lib/jsonld";
import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ExternalLinkIcon, LockOutlineIcon } from "@/components/icons";
import { PageHero, LinkButton, Section, focusRing, AccordionList } from "@/components/ui";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { type Locale } from "@/i18n/config";

type Props = {
  params: Promise<{ locale: Locale }>;
};

/**
 * The app's feedback forms, the same ones its Settings screen opens
 * (nostr-wot-wallet `src/constants/about.ts`): the extension's public tracker,
 * with the title marked as coming from the mobile app.
 */
const ISSUE_FORMS = "https://github.com/nostr-wot/nostr-wot-extension/issues/new";
const BUG_REPORT_URL = `${ISSUE_FORMS}?template=bug_report.yml&title=${encodeURIComponent("[Mobile app] ")}`;
const FEATURE_REQUEST_URL = `${ISSUE_FORMS}?template=feature_request.yml&title=${encodeURIComponent("[Mobile app] ")}`;

const feedbackLinks = [
  { id: "bug", href: BUG_REPORT_URL },
  { id: "feature", href: FEATURE_REQUEST_URL },
] as const;

const policyLinks = [
  { id: "privacy", href: "/privacy#app" },
  { id: "terms", href: "/terms#app" },
  { id: "extensionHelp", href: "/help" },
] as const;

const textLink = `rounded font-medium text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`;

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("support.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr wot support", "nostr wot app", "nostr signer android", "nostr signer ios"],
    alternates: generateAlternates("/support", locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: "/support",
      locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("support");

  const privacy = await getTranslations("privacy.app.topics");
  const faqItems = [
    { question: t("faq.createAccount.question"), answer: t("faq.createAccount.answer") },
    { question: t("faq.backup"), answer: privacy("recovery.description") },
    { question: t("faq.pairRemote.question"), answer: t("faq.pairRemote.answer") },
    { question: t("faq.wallet"), answer: privacy("hostedWallet.description") },
    { question: t("faq.network.question"), answer: t("faq.network.answer") },
    { question: t("faq.copies"), answer: privacy("copies.description") },
    { question: t("faq.report.question"), answer: t("faq.report.answer") },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": t("meta.title"),
    "description": t("meta.description"),
    "url": getFullUrl("/support", locale),
    "inLanguage": locale,
    "publisher": {
      "@type": "Organization",
      "name": "Nostr Web of Trust",
      "url": "https://nostrwot.com",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "url": getFullUrl("/contact", locale),
      },
    },
  };

  return (
    <>
      <JsonLd data={[jsonLd, faqJsonLd(faqItems)]} />
      <main>
        <PageHero variant="compact" title={t("hero.title")} subtitle={t("hero.subtitle")} align="left" />

        <Section padding="sm">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2 className="mb-4 text-2xl font-bold tracking-tight">{t("channels.title")}</h2>
              <LinkButton href="/contact">{t("channels.contact")}</LinkButton>
              <nav aria-label={t("channels.title")} className="mt-5">
                {feedbackLinks.map(({ id, href }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-11 items-center justify-between gap-2 border-b border-gray-200 py-3 dark:border-gray-800 ${textLink}`}
                  >
                    {t(`channels.${id}`)}
                    <span aria-hidden="true"><ExternalLinkIcon className="size-4" /></span>
                  </a>
                ))}
              </nav>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{t("channels.public")}</p>
              <p className="mt-5 flex items-start gap-3 rounded-xl bg-indigo-50 p-4 text-sm leading-relaxed text-gray-800 dark:bg-indigo-950/50 dark:text-gray-200">
                <span aria-hidden="true" className="mt-0.5 shrink-0 text-primary-dark dark:text-indigo-300"><LockOutlineIcon className="size-5" /></span>
                {t("channels.never")}
              </p>
            </div>

            <div className="min-w-0">
              <h2 className="mb-5 text-2xl font-bold tracking-tight">{t("faq.title")}</h2>
              <AccordionList variant="rows" items={faqItems} />

              <section id="delete-data" className="mt-10 scroll-mt-24 space-y-4 leading-relaxed text-gray-600 dark:text-gray-300">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{t("deleteData.title")}</h2>
                <p>{t("deleteData.local")}</p>
                <p>{t("deleteData.hosted")}</p>
                <p>
                  {t.rich("deleteData.contact", {
                    form: chunks => <Link href="/contact" className={textLink}>{chunks}</Link>,
                  })}
                </p>
              </section>
            </div>
          </div>
          <nav aria-label={t("policies.title")} className="mt-10 border-t border-gray-200 pt-5 dark:border-gray-800">
            <ul className="flex flex-wrap gap-x-7 gap-y-1">
              {policyLinks.map(({ id, href }) => (
                <li key={id}>
                  <Link href={href} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{t(`policies.${id}`)}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </Section>
      </main>
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
