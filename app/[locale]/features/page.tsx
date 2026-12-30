import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { GuideLink } from "@/components/features/GuideLink";
import { SignerActions } from "@/components/features/SignerActions";
import {
  ChevronDownIcon,
  KeyIcon,
  LightningIcon,
  LockOutlineIcon,
  PhoneIcon,
  SettingsIcon,
  UserAddIcon,
} from "@/components/icons";
import { SignerScene } from "@/components/illustrations/chapters/SignerScene";
import { CodeBlock, ExternalLinkButton, focusRing, LinkButton, PageHero, Section } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/routing";
import { signerApplications } from "@/lib/downloads";
import { JsonLd } from "@/lib/jsonld";
import { generateAlternates, generateOpenGraph, generateTwitter, getFullUrl } from "@/lib/metadata";
import { withMetadataPolicy } from "@/lib/metadata-policy";

type Props = {
  params: Promise<{ locale: Locale }>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("features.meta");
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: ["nostr nip-07 signer", "nostr identity extension", "nostr android signer"],
    alternates: generateAlternates("/features", locale),
    openGraph: generateOpenGraph({ title, description, path: "/features", locale }),
    twitter: generateTwitter({ title, description }),
  };
}

const TOPICS = [
  { key: "accounts", Icon: KeyIcon, guide: "getting-started" },
  { key: "android", Icon: PhoneIcon, guide: "connect-nostr-signer" },
  { key: "profiles", Icon: UserAddIcon, guide: "managing-identity" },
  { key: "permissions", Icon: LockOutlineIcon, guide: "site-permissions" },
  { key: "wallet", Icon: LightningIcon, guide: "setting-up-wallet" },
  { key: "limits", Icon: SettingsIcon, guide: "zapping-auto-approve" },
] as const;

const SIGN_NOTE = `async function signNote(content) {
  if (!window.nostr?.signEvent) return null;

  return window.nostr.signEvent({
    kind: 1,
    created_at: Math.floor(Date.now() / 1000),
    tags: [],
    content,
  });
}`;

export default async function FeaturesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("features");
  const c = await getTranslations("common");
  const topics = TOPICS.map(topic => ({
    ...topic,
    title: t(`topics.${topic.key}.title`),
    description: t(`topics.${topic.key}.description`),
  }));

  const [extension, android] = signerApplications(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("meta.title"),
    description: t("meta.description"),
    url: getFullUrl("/features", locale),
    inLanguage: locale,
    mainEntity: [
      { ...extension, featureList: topics.filter(topic => topic.key !== "android").map(topic => topic.description) },
      { ...android, description: t("topics.android.description") },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <PageHero
          align="left"
          title={t("hero.title")}
          subtitle={t("hero.description")}
          variant="chapter"
          artwork={<SignerScene />}
        >
          <SignerActions />
        </PageHero>

        <Section padding="sm">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{t("topics.title")}</h2>
            <Link href="/guides" className={`rounded font-semibold text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`}>
              {c("nav.guides")}
            </Link>
          </div>
          <ul data-stagger className="grid gap-x-14 md:grid-cols-2">
            {topics.map(({ key, guide, title, description, Icon }) => (
              <li key={key} className="min-w-0 border-t border-gray-200 dark:border-gray-800">
                <GuideLink locale={locale} guide={guide} Icon={Icon} title={title} description={description} />
              </li>
            ))}
          </ul>
        </Section>

        <Section padding="sm" className="border-t border-gray-200 bg-white/75 dark:border-gray-800 dark:bg-gray-900/60">
          <div data-stagger className="grid items-start gap-6 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{t("api.title")}</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-gray-600 dark:text-gray-400">{t("api.description")}</p>
            </div>
            <div className="min-w-0">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <LinkButton href="/docs/extension">{t("api.viewDocs")}</LinkButton>
                <ExternalLinkButton href="https://github.com/nostr-wot/nostr-wot-extension" variant="secondary">
                  {c("buttons.viewOnGitHub")}
                </ExternalLinkButton>
              </div>
              <details className="animated-disclosure group mt-3">
                <summary className={`flex w-fit cursor-pointer list-none items-center gap-2 rounded py-2 font-medium text-primary-dark dark:text-indigo-300 ${focusRing}`}>
                  {t("api.example")}
                  <span aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-open:rotate-180"><ChevronDownIcon /></span>
                </summary>
                <CodeBlock code={SIGN_NOTE} language="javascript" className="mt-2 [&_pre]:whitespace-pre-wrap [&_pre]:wrap-anywhere" />
              </details>
            </div>
          </div>
        </Section>
      </main>
    </>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
