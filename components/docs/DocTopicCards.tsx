import { getTranslations } from "next-intl/server";
import { DocLinkCard } from "./DocLinkCard";

type Topic = { id: string; href: string; title: string; intro: string };

export async function DocTopicCards({ topics }: { topics: Topic[] }) {
  const t = await getTranslations("docs");
  return (
    <div className="not-prose grid gap-3 sm:grid-cols-2">
      {topics.map(topic => (
        <DocLinkCard key={topic.id} href={topic.href} title={t(topic.title)}>
          {t(topic.intro)}
        </DocLinkCard>
      ))}
    </div>
  );
}
