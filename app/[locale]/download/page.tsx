import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { QRCodeSVG } from "qrcode.react";
import { ExtensionBuildInstructions } from "@/components/features/ExtensionBuildInstructions";
import {
  ChevronDownIcon,
  ChromeIcon,
  CodeOutlineIcon,
  ExternalLinkIcon,
  FirefoxIcon,
  GlobeIcon,
  PhoneIcon,
} from "@/components/icons";
import { AccordionList, Card, ExternalLinkButton, PageHero, Section, focusRing } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/routing";
import { ANDROID_SIGNER_URL, BROWSER_STORES, signerApplications } from "@/lib/downloads";
import { guideHref } from "@/lib/guides";
import { faqJsonLd, JsonLd } from "@/lib/jsonld";
import { generateAlternates, generateOpenGraph, generateTwitter } from "@/lib/metadata";
import { withMetadataPolicy } from "@/lib/metadata-policy";

type Props = {
  params: Promise<{ locale: Locale }>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("download.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr wot extension", "nostr wot download", "nostr wot android signer"],
    alternates: generateAlternates("/download", locale),
    openGraph: generateOpenGraph({ title, description, path: "/download", locale }),
    twitter: generateTwitter({ title, description }),
  };
}

const browserIcons = { chrome: ChromeIcon, firefox: FirefoxIcon };
const browserStores = BROWSER_STORES.map((store) => ({ ...store, Icon: browserIcons[store.key] }));

const textLink = `rounded font-medium text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`;
const platformHeading = "flex items-center gap-3 text-xl font-bold tracking-tight sm:text-2xl";
const platformIcon = "text-primary-dark dark:text-indigo-300";

export default async function DownloadPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("download");
  const home = await getTranslations("home");
  const common = await getTranslations("common");
  const browserList = new Intl.ListFormat(locale, { type: "disjunction" });

  const android = t.raw("faq.items.android");
  const extension = home.raw("faq.items.whatIsExtension");
  const faqItems = [
    android,
    extension,
    home.raw("faq.items.whichBrowsers"),
    t.raw("faq.items.nostrAccount"),
    t.raw("faq.items.howExtensionWorks"),
    home.raw("faq.items.isItPrivate"),
    home.raw("faq.items.howDoesWalletWork"),
    home.raw("faq.items.isFree"),
  ];

  const [extensionApp, androidApp] = signerApplications(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { ...androidApp, description: android.answer },
      { ...extensionApp, description: extension.answer },
      faqJsonLd(faqItems),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <PageHero network="sides" variant="compact" align="left" title={t("hero.title")} subtitle={t("hero.subtitle")}>
          <Card padding="none" className="mt-8 grid md:grid-cols-2">
            <section id="android" className="scroll-mt-24 rounded-t-xl bg-indigo-50 p-5 sm:p-7 md:rounded-l-xl md:rounded-tr-none dark:bg-indigo-950/50">
              <h2 className={platformHeading}>
                <span aria-hidden="true" className={platformIcon}><PhoneIcon className="size-6" /></span>
                {common("badge.android")}
              </h2>
              <div className="mt-5 flex items-center gap-4 lg:gap-6">
                <QRCodeSVG
                  value={ANDROID_SIGNER_URL}
                  size={148}
                  marginSize={4}
                  fgColor="#111827"
                  aria-hidden="true"
                  className="hidden shrink-0 rounded-lg ring-1 ring-indigo-100 sm:block sm:size-28 lg:size-36"
                />
                <div>
                  <p className="mb-4 hidden text-sm leading-relaxed text-gray-700 sm:block dark:text-gray-300">{t("android.scan")}</p>
                  <ExternalLinkButton href={ANDROID_SIGNER_URL}>
                    {t("android.open")}
                    <span aria-hidden="true"><ExternalLinkIcon className="size-4" /></span>
                  </ExternalLinkButton>
                </div>
              </div>
            </section>

            <section id="browser" className="scroll-mt-24 p-5 sm:p-7">
              <h2 className={platformHeading}>
                <span aria-hidden="true" className={platformIcon}><GlobeIcon className="size-6" /></span>
                {common("badge.browserExtension")}
              </h2>
              <div className="mt-3 divide-y divide-gray-200 dark:divide-gray-700">
                {browserStores.map(({ key, Icon, url, browsers }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-3 rounded py-3 ${focusRing}`}
                  >
                    <span aria-hidden="true"><Icon className="size-7 text-gray-600 dark:text-gray-300" /></span>
                    <span className="flex-1">
                      <span className="block font-semibold">{browserList.format(browsers)}</span>
                      <span className="block text-sm text-primary-dark group-hover:underline dark:text-indigo-300">{t(`browser.${key}`)}</span>
                    </span>
                    <span aria-hidden="true"><ExternalLinkIcon className="size-4 text-gray-500 dark:text-gray-400" /></span>
                  </a>
                ))}
              </div>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{t("browser.safari")}</p>
            </section>
          </Card>
        </PageHero>

        <Section padding="sm">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">{home("faq.title")}</h2>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                <Link className={textLink} href={guideHref("getting-started", locale)}>{t("extensionGuide")}</Link>
                <Link className={textLink} href={guideHref("connect-nostr-signer", locale)}>{home("hero.pair")}</Link>
                <Link className={textLink} href="/docs">{common("nav.docs")}</Link>
              </div>
            </div>
            <div className="min-w-0">
              <AccordionList variant="rows" items={faqItems} />
              <details id="build-from-source" className="animated-disclosure group scroll-mt-24">
                <summary className={`flex cursor-pointer list-none items-center gap-3 rounded py-5 font-semibold hover:text-primary-dark dark:hover:text-indigo-300 ${focusRing}`}>
                  <span aria-hidden="true"><CodeOutlineIcon className="size-5" /></span>
                  {t("buildFromSource.title")}
                  <span className="ml-auto" aria-hidden="true"><ChevronDownIcon className="size-5 group-open:rotate-180" /></span>
                </summary>
                <p className="mb-4 text-gray-600 dark:text-gray-400">{t("buildFromSource.description")}</p>
                <ExtensionBuildInstructions />
                <a href="https://github.com/nostr-wot/nostr-wot-extension" target="_blank" rel="noopener noreferrer" className={textLink}>
                  {t("buildFromSource.viewOnGitHub")}
                  <span aria-hidden="true"><ExternalLinkIcon className="ml-2 inline-block size-4" /></span>
                </a>
              </details>
            </div>
          </div>
        </Section>
      </main>
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
