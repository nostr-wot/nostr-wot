import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { GuideLink } from "@/components/features/GuideLink";
import { SignerActions } from "@/components/features/SignerActions";
import { NetworkHub } from "@/components/illustrations/NetworkHub";
import { ChevronRightIcon, KeyIcon, LightningIcon, LockOutlineIcon } from "@/components/icons";
import { focusRing, LinkButton, PageHero, Section, WotGraphIllustration } from "@/components/ui";
import { type Locale } from "@/i18n/config";
import { Link } from "@/i18n/routing";
import { guideHref } from "@/lib/guides";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { withMetadataPolicy } from "@/lib/metadata-policy";
import { JsonLd, projectLeads, projectOrganizationJsonLd } from "@/lib/jsonld";

type Props = {
  params: Promise<{ locale: Locale }>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("about.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr signer", "lightning wallet", "nostr identity", "nostr interoperability", "web of trust"],
    alternates: generateAlternates("/about", locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: "/about",
      locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

const topics = [
  { id: "identity", guide: "managing-identity", Icon: KeyIcon },
  { id: "signing", guide: "site-permissions", Icon: LockOutlineIcon },
  { id: "wallet", guide: "setting-up-wallet", Icon: LightningIcon },
] as const;

const resources = [
  { id: "sdk", href: "/docs/sdk/wot" },
  { id: "oracle", href: "/docs/oracle" },
  { id: "build", href: "/download#build-from-source" },
] as const;

const textLink = `rounded font-medium text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`;
const leadLink = {
  className: `${textLink} underline decoration-current/40 underline-offset-4 hover:decoration-current`,
  target: "_blank",
  rel: "noopener noreferrer",
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("about");
  const nav = await getTranslations("common.nav");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": t("meta.title"),
    "description": t("meta.description"),
    "url": getFullUrl("/about", locale),
    "inLanguage": locale,
    "mainEntity": projectOrganizationJsonLd(t("meta.description")),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <PageHero
          title={t("hero.title")}
          subtitle={t.rich("hero.subtitle", {
            leon: name => <a href={projectLeads.leon.url} {...leadLink}>{name}</a>,
            fabricio: name => <a href={projectLeads.fabricio.url} {...leadLink}>{name}</a>,
          })}
          align="left"
          network="hub"
          artwork={<NetworkHub />}
        >
          <SignerActions />
        </PageHero>

        <nav aria-label={nav("guides")} className="border-y border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <ul className="mx-auto grid max-w-6xl divide-y divide-gray-200 px-6 py-3 md:grid-cols-3 md:divide-x md:divide-y-0 md:py-6 dark:divide-gray-800">
            {topics.map(({ id, Icon, guide }) => (
              <li key={id} className="py-3 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0">
                <GuideLink
                  locale={locale}
                  guide={guide}
                  Icon={Icon}
                  title={t(`product.${id}.title`)}
                  description={t(`product.${id}.description`)}
                  variant="compact"
                />
              </li>
            ))}
          </ul>
        </nav>

        <Section padding="sm">
          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold text-balance md:text-4xl tracking-tight">{t("network.title")}</h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-300">{t("network.description")}</p>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">{t("network.example")}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <LinkButton href="/playground">{t("network.tryButton")}</LinkButton>
                <Link href={guideHref("understanding-wot", locale)} className={textLink}>{t("network.guide")}</Link>
              </div>
            </div>
            <div aria-hidden="true" className="md:order-first">
              <WotGraphIllustration className="mx-auto max-w-sm" />
            </div>
          </div>
        </Section>

        <Section padding="sm" className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="grid gap-6 md:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl tracking-tight">{t("developers.title")}</h2>
              <p className="mt-3 mb-5 max-w-md leading-relaxed text-gray-600 dark:text-gray-400">{t("developers.description")}</p>
              <Link href="/docs" className={textLink}>{nav("docs")}</Link>
            </div>
            <ul className="divide-y divide-gray-200 dark:divide-gray-800">
              {resources.map(({ id, href }) => (
                <li key={id}>
                  <Link href={href} className={`flex items-center justify-between gap-4 rounded py-4 font-medium hover:text-primary-dark dark:hover:text-indigo-300 ${focusRing}`}>
                    {t(`developers.${id}`)}
                    <span aria-hidden="true" className="shrink-0 text-primary-dark dark:text-indigo-300">
                      <ChevronRightIcon className="size-5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
