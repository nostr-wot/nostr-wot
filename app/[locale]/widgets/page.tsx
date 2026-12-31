import { JsonLd } from "@/lib/jsonld";
import { ChevronDownIcon } from "@/components/icons";
import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from "next";
import { resolveContentLink } from "@/lib/content-links";
import { getTranslations } from "next-intl/server";
import { Card, PageHero, ExternalLinkButton, Section, CodeBlock, focusRing } from "@/components/ui";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { type Locale } from "@/i18n/config";

type Props = {
  params: Promise<{ locale: string }>;
};

const REPO_URL = "https://github.com/nostr-wot/nostr-widgets";
const DEMO_NPUB = "npub1gxdhmu9swqduwhr6zptjy4ya693zp3ql28nemy4hd97kuufyrqdqwe5zfk";
const SITE_URL = "https://nostrwot.com";

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("widgets.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: [
      "nostr widgets",
      "embed nostr profile",
      "nostr follow button",
      "nostr feed widget",
      "server-rendered svg",
      "nostr web of trust",
    ],
    alternates: generateAlternates("/widgets", locale as Locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: "/widgets",
      locale: locale as Locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

const KINDS = [
  {
    key: "profile",
    width: 320,
    height: 220,
    src: `${SITE_URL}/widgets/profile/${DEMO_NPUB}`,
  },
  {
    key: "follow",
    width: 220,
    height: 44,
    src: `${SITE_URL}/widgets/follow/${DEMO_NPUB}`,
  },
  {
    key: "feed",
    width: 320,
    height: 280,
    src: `${SITE_URL}/widgets/feed/${DEMO_NPUB}?limit=3`,
  },
] as const;

const HTML_SNIPPET = `<a href="${SITE_URL}/profile/${DEMO_NPUB}"
   target="_blank" rel="noopener">
  <img
    src="${SITE_URL}/widgets/profile/${DEMO_NPUB}"
    alt="Profile on Nostr"
    width="320"
    height="220"
  />
</a>`;

export default async function WidgetsPage({ params }: Props) {
  const { locale } = await params;
  const articleHref = resolveContentLink("/blog/introducing-widgets", locale as Locale) ?? "/blog";
  const t = await getTranslations("widgets");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "name": "Nostr Widgets",
    "description": t("meta.description"),
    "codeRepository": REPO_URL,
    "programmingLanguage": "TypeScript",
    "license": "https://spdx.org/licenses/GPL-3.0-only.html",
    "url": getFullUrl("/widgets", locale as Locale),
    "inLanguage": locale,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <PageHero variant="compact" title={t("hero.title")} subtitle={t("hero.subtitle")} />
        <Section padding="sm">
          <div className="grid gap-5 md:grid-cols-3">
            {KINDS.map(kind => (
              <Card key={kind.key} className="flex min-w-0 flex-col">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xl font-bold">{t(`kinds.${kind.key}.name`)}</h2>
                  <span className="text-xs font-mono text-gray-600 dark:text-gray-400">{t(`kinds.${kind.key}.size`)}</span>
                </div>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{t(`kinds.${kind.key}.description`)}</p>
                <div className="flex flex-1 items-center justify-center py-5">
                  <a
                    className={`min-w-0 rounded-lg ${focusRing}`}
                    href={getFullUrl(`/profile/${DEMO_NPUB}`, locale as Locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={kind.src}
                      alt={t(`kinds.${kind.key}.name`)}
                      width={kind.width}
                      height={kind.height}
                      loading="lazy"
                      className="h-auto max-w-full"
                    />
                  </a>
                </div>
                <code className="break-all text-xs text-gray-600 dark:text-gray-400">{t(`kinds.${kind.key}.path`)}</code>
              </Card>
            ))}
          </div>
        </Section>

        <Section padding="sm" className="bg-white dark:bg-gray-900">
          <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{t("snippet.title")}</h2>
              <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">{t("snippet.description")}</p>
              <a href={articleHref} className={`mt-4 inline-block rounded font-medium text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`}>{t("hero.blog")}</a>
            </div>
            <div className="min-w-0">
              <CodeBlock code={HTML_SNIPPET} language="html" />
              <div className="mt-5 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {(["noJs", "noIframe", "noTracking"] as const).map(key => (
                  <p key={key}>{t(`highlights.${key}.description`)}</p>
                ))}
              </div>
            </div>
          </div>
        </Section>
        <Section padding="sm">
          <details className="group animated-disclosure">
            <summary className={`flex list-none items-center justify-between rounded-lg py-3 ${focusRing}`}>
              <h2 className="text-xl font-bold">{t("openSource.title")}</h2>
              <ChevronDownIcon className="size-5 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mb-5 max-w-2xl leading-relaxed text-gray-600 dark:text-gray-300">{t("openSource.description")}</p>
            <div className="flex flex-wrap gap-3">
              <ExternalLinkButton href={REPO_URL}>{t("openSource.github")}</ExternalLinkButton>
              <ExternalLinkButton href={`${REPO_URL}#self-hosting`} variant="secondary">{t("openSource.selfHost")}</ExternalLinkButton>
            </div>
          </details>
        </Section>
      </main>
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
