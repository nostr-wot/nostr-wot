import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { SignerActions } from "@/components/features/SignerActions";
import { ArrowDownIcon, ArrowRightIcon, KeyIcon, LightningIcon, SettingsIcon } from "@/components/icons";
import { FeatureDemo } from "@/components/features/FeatureDemo";
import { NetworkHub } from "@/components/illustrations/NetworkHub";
import { NewsletterSection } from "@/components/layout/NewsletterSection";
import { AccordionList, focusRing, PageHero, Section, Tabs } from "@/components/ui";
import { type Locale } from "@/i18n/config";
import { Link } from "@/i18n/routing";
import { guideHref } from "@/lib/guides";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/jsonld";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { withMetadataPolicy } from "@/lib/metadata-policy";
import { getAllNews } from "@/lib/news";
import { socialLinks } from "@/lib/social-links";

type Props = { params: Promise<{ locale: Locale }> };

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("home.meta");
  const title = t("title");
  const description = t("description");
  return {
    title,
    description,
    keywords: ["nostr wot", "nostr signer", "android signer", "nostr extension", "nostr lightning wallet", "web of trust"],
    alternates: generateAlternates("/", locale),
    openGraph: generateOpenGraph({ title, description, path: "/", locale }),
    twitter: generateTwitter({ title, description }),
  };
}

const topics = [
  { id: "identity", Icon: KeyIcon, guide: "site-permissions" },
  { id: "wallet", Icon: LightningIcon, guide: "setting-up-wallet" },
  { id: "profile", Icon: SettingsIcon, guide: "managing-identity" },
] as const;

const textLink = `inline-flex items-center gap-2 rounded font-semibold text-primary-dark hover:underline underline-offset-4 dark:text-indigo-300 ${focusRing}`;
const titleStyle = "text-3xl font-bold tracking-tight text-balance md:text-4xl";
const copyStyle = "mt-3 leading-relaxed text-pretty text-gray-600 dark:text-gray-300";

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("home");
  const common = await getTranslations("common");
  const downloads = await getTranslations("download");
  const news = await getTranslations("news");
  const hasNews = getAllNews(locale).length > 0;
  const faqItems = [
    downloads.raw("faq.items.android"),
    t.raw("faq.items.whatIsExtension"),
    t.raw("faq.items.isItPrivate"),
    t.raw("faq.items.howDoesWalletWork"),
    t.raw("faq.items.whatAreTrustAssertions"),
  ];

  const url = getFullUrl("/", locale);
  const navigation = [
    ["/download", common("nav.download")],
    ["/features", common("nav.features")],
    ["/guides", common("nav.guides")],
    ["/docs", common("nav.docs")],
    ["/playground", t("playground.title")],
    ["/pqc", t("postQuantum.title")],
  ];

  return (
    <>
      <JsonLd data={[
        {
          "@context": "https://schema.org", "@type": "Organization",
          name: "Nostr Web of Trust", alternateName: "Nostr WoT", url,
          logo: "https://nostrwot.com/icon-512.png", description: t("meta.description"),
          sameAs: socialLinks.map(({ href }) => href),
        },
        {
          "@context": "https://schema.org", "@type": "WebSite",
          name: "Nostr Web of Trust", url, description: t("meta.description"),
          potentialAction: {
            "@type": "SearchAction",
            target: `${getFullUrl("/news", locale)}?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        },
        {
          "@context": "https://schema.org", "@type": "ItemList",
          itemListElement: navigation.map(([path, name], i) => ({
            "@type": "SiteNavigationElement", position: i + 1, name, url: getFullUrl(path, locale),
          })),
        },
        breadcrumbJsonLd([{ name: "Nostr WoT", url }]),
        faqJsonLd(faqItems),
      ]} />
      <main>
        <PageHero
          variant="showcase"
          network="home"
          title={<>{t("hero.title")} <span className="block text-primary-dark dark:text-indigo-300">{t("hero.accent")}</span></>}
          subtitle={t("hero.description")}
        >
          <SignerActions centered />
          <Link href={guideHref("connect-nostr-signer", locale)} className={`mt-5 text-sm ${textLink}`}>
            {t("hero.pair")} <ArrowRightIcon className="size-4 shrink-0" />
          </Link>
          <a href="#try" className={`network-scroll ${focusRing}`} aria-label={t("capabilities.title")}>
            <ArrowDownIcon className="size-5" />
          </a>
        </PageHero>

        <Section id="try" className="scroll-mt-12" padding="md">
          <Tabs
            variant="segmented"
            label={t("capabilities.title")}
            items={topics.map(({ id, Icon, guide }) => ({
              id,
              icon: <Icon className="size-5" />,
              label: t(`${id}.badge`),
              content: (
                <div className="grid items-center gap-7 md:grid-cols-2 lg:gap-16">
                  <div data-reveal className="md:order-last">
                    <h2 className={titleStyle}>{t(`${id}.title`)}</h2>
                    <p className={`${copyStyle} md:text-lg`}>{t(`${id}.description`)}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Link href={guideHref(guide, locale)} className={textLink}>{t(`${id}.guide`)} <ArrowRightIcon className="size-4 shrink-0" /></Link>
                      <Link href="/features" className={`rounded text-sm font-medium text-gray-600 hover:underline dark:text-gray-300 ${focusRing}`}>
                        {common("nav.features")}
                      </Link>
                    </div>
                  </div>
                  <div data-network="demo" className="min-w-0"><FeatureDemo topic={id} /></div>
                </div>
              ),
            }))}
          />
        </Section>

        <Section className="border-y border-indigo-100/70 bg-white/15 dark:border-gray-800 dark:bg-gray-950/10" padding="md">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className={titleStyle}>{t("developers.title")}</h2>
              <Link href="/docs" className={`mt-4 ${textLink}`}>{common("nav.docs")}</Link>
              <NetworkHub className="mt-5 hidden lg:grid" />
            </div>
            <div data-stagger className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xl font-bold">{t("developers.sdk.title")}</h3>
                <p className={copyStyle}>{t("developers.sdk.description")}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <Link href="/docs/sdk#setup" className={textLink}>{t("developers.sdk.viewDocsButton")}</Link>
                  <a href="https://www.npmjs.com/package/nostr-wot-sdk" className={textLink}>{t("developers.sdk.npmButton")}</a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold">{t("developers.oracle.title")}</h3>
                <p className={copyStyle}>{t("developers.oracle.description")}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <Link href="/oracle" className={textLink}>{common("buttons.exploreOracle")}</Link>
                  <Link href="/playground" className={textLink}>{t("playground.title")}</Link>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-7 sm:col-span-2 dark:border-gray-800">
                <h3 className="text-xl font-bold">{t("postQuantum.title")}</h3>
                <p className={copyStyle}>{t("postQuantum.description")}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                  <Link href="/pqc" className={textLink}>{t("postQuantum.exploreButton")}</Link>
                  <Link href="/pqc/chat" className={textLink}>{t("postQuantum.chatButton")}</Link>
                  <span className="flex flex-wrap items-center gap-2 text-gray-600 dark:text-gray-400">
                    {t("postQuantum.collab.eyebrow")}
                    <a href="https://quantakrypto.com" className={`rounded ${focusRing}`}>
                      {(["light", "dark"] as const).map(tone => (
                        <Image key={tone} src={`/brand/quantakrypto-logo-${tone}.svg`} alt="QuantaKrypto" width={135} height={24} className={tone === "light" ? "dark:hidden" : "hidden dark:block"} />
                      ))}
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section padding="md">
          <div data-stagger className="grid items-start gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className={titleStyle}>{t("faq.title")}</h2>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <Link href="/help" className={textLink}>{common("nav.help")}</Link>
                <Link href="/guides" className={textLink}>{common("nav.guides")}</Link>
              </div>
            </div>
            <AccordionList variant="rows" items={faqItems} />
          </div>
          <NewsletterSection variant="split">
            {hasNews && (
              <Link href="/news" className={`mt-4 ${textLink}`}>
                {news("home.cta")} <ArrowRightIcon className="size-4" />
              </Link>
            )}
          </NewsletterSection>
        </Section>
      </main>
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
