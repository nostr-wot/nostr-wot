import type { ReactNode } from "react";
import { Card, PageHero } from "@/components/ui";
import { getFullUrl } from "@/lib/metadata";
import { serializeJsonLd } from "@/lib/serialize-jsonld";
import type { Locale } from "@/i18n/config";

interface PolicyLayoutProps {
  locale: Locale;
  path: "/privacy" | "/terms";
  title: string;
  description: string;
  updated: string;
  introduction: string[];
  contentsTitle: string;
  sections: { id: string; label: string }[];
  children: ReactNode;
}

export default function PolicyLayout({
  locale, path, title, description, updated, introduction, contentsTitle, sections, children,
}: PolicyLayoutProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: getFullUrl(path, locale),
    inLanguage: locale,
    publisher: { "@type": "Organization", name: "Nostr Web of Trust", url: getFullUrl("/", "en") },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <PageHero variant="compact" title={title} subtitle={updated} />
      <div className="max-w-3xl mx-auto px-6 py-12 prose wrap-anywhere prose-gray dark:prose-invert [&_section]:scroll-mt-20">
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 mb-12 space-y-4">
          {introduction.map(text => <p key={text} className="text-gray-600 dark:text-gray-400">{text}</p>)}
        </div>
        <Card className="mb-12">
          <nav aria-labelledby="policy-contents">
            <h2 id="policy-contents" className="text-xl font-semibold mb-4">{contentsTitle}</h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              {sections.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} className="hover:text-primary">{label}</a></li>
              ))}
            </ul>
          </nav>
        </Card>
        {children}
      </div>
    </main>
  );
}
