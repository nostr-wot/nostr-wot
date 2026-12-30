import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getDeckMessages } from "@/messages/deck";
import { resolveContentLink } from "@/lib/content-links";
import {
  generateAlternates,
  generateOpenGraph,
  generateTwitter,
  localePrefix,
} from "@/lib/metadata";
import { withMetadataPolicy } from "@/lib/metadata-policy";
import Deck from "@/components/deck/Deck";
import manifest from "@/components/deck/slides.json";
import "./deck.css";
type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = withMetadataPolicy(
  async ({ params }: Props) => {
    const { locale } = await params;
    if (!locales.includes(locale as Locale)) notFound();
    const { meta } = await getDeckMessages(locale as Locale);
    const { title, description } = meta;
    return {
      title,
      description,
      alternates: generateAlternates("/deck", locale as Locale),
      openGraph: generateOpenGraph({
        title,
        description,
        path: "/deck",
        locale: locale as Locale,
      }),
      twitter: generateTwitter({ title, description }),
    };
  },
);
export default async function DeckPage({ params }: Props) {
  const { locale: lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  setRequestLocale(locale);
  const messages = await getDeckMessages(locale);
  function localize(path: string) {
    if (!path.startsWith("/")) return path;
    if (path === "/") return localePrefix(locale) || "/";
    return resolveContentLink(path, locale) ?? localePrefix(locale) + path;
  }
  const resources = [
    "/download",
    "/guides",
    "/playground",
    "/labs",
    "/guides/what-is-nostr",
    "/guides/understanding-wot",
    "https://github.com/nostr-protocol/nips",
    "https://nwc.dev",
    "/contact",
    "https://github.com/nostr-wot",
  ].map((url, i) => ({
    title: messages.ui.resources[i][0],
    description: messages.ui.resources[i][1],
    href: localize(url),
  }));
  return (
    <Deck
      locale={locale}
      ui={messages.ui}
      slides={messages.slides.map((slide, i) => ({
        ...slide,
        ...manifest[i],
        link: localize(manifest[i].link),
      }))}
      resources={resources}
    />
  );
}
