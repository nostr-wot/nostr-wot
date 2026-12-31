import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { withMetadataPolicy } from "@/lib/metadata-policy";
import { generateAlternates, generateOpenGraph, generateTwitter } from "@/lib/metadata";
import type { Locale } from "@/i18n/config";
import WorkshopCard from "@/components/labs/LabitconfSection";
import { LinkButton } from "@/components/ui";
import AnimatedWotLogo from "@/components/icons/AnimatedWotLogo";
import HeroAnimation from "@/components/HeroAnimation";
import "@/components/labs/labs.css";

const topics = [
  ["identity", "PitchIdentityIcon"],
  ["community", "PitchNetworkGraph"],
  ["choices", "PitchShieldIcon"],
] as const;

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = withMetadataPolicy(async ({ params }: Props) => {
  const { locale } = await params;
  const t = await getTranslations("labs");
  const meta = { title: t("metaTitle"), description: t("metaDescription") };
  return {
    ...meta,
    alternates: generateAlternates("/labs", locale as Locale),
    openGraph: generateOpenGraph({ ...meta, path: "/labs", locale: locale as Locale }),
    twitter: generateTwitter(meta),
  };
});

export default async function Labs({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("labs");
  return (
    <main>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none"><HeroAnimation /></div>
        <div className="relative max-w-6xl mx-auto px-6 py-12">
          <section className="text-center max-w-3xl mx-auto py-8">
            <div className="flex justify-center mb-6"><AnimatedWotLogo size={96} /></div>
            <p className="text-primary-dark dark:text-indigo-300 font-medium">{t("eyebrow")}</p>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight my-6">
              {t.rich("heading", { accent: text => <span className="block text-primary-dark dark:text-indigo-300">{text}</span> })}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">{t("intro")}</p>
            <LinkButton href="/labs#talleres">{t("explore")} ↓</LinkButton>
          </section>
          <div className="grid sm:grid-cols-3 gap-6 py-12">
            {topics.map(([key, image]) => (
              <div key={key} className="text-center">
                <Image width={64} height={64} src={`/labs/assets/official/${image}.svg`} alt="" className="w-16 h-16 mx-auto mb-3 lab-illustration" />
                <h2 className="font-semibold text-xl">{t(key)}</h2>
                <p className="text-gray-600 dark:text-gray-300 mt-2">{t(`${key}Body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <section id="talleres" className="relative scroll-mt-20 border-t border-primary/25 bg-white dark:bg-gray-900 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm font-semibold text-primary-dark dark:text-indigo-300 mb-3">{t("materials")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">{t("past")}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">{t("access")}</p>
          <WorkshopCard workshop={{
            id: "labitconf-2026", date: "2026-10-31", time: "13:50–14:15",
            event: "LABITCONF", logo: "/labs/assets/labitconf/wordmark.png",
            title: t("labitconf"), description: t("labitconfBody"),
            location: "Buenos Aires · Escenario Workshop", facilitator: "León Acosta",
            practice: "/labs/labitconf", presentation: "/labs/downloads/LABITCONF-2026-Nostr-WoT.pdf",
            agenda: "https://www.labitconf.com/agenda",
          }} />
        </div>
      </section>
    </main>
  );
}
