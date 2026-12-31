import type { sdkPackages, sdkTopics } from "@/lib/sdk-docs.mjs";
import { firstFit, SEO_LIMITS } from "@/lib/metadata-policy";

type Translate = {
  (key: string): string;
  raw(key: string): unknown;
  has(key: string): boolean;
};

export function sdkDocCopy(
  t: Translate,
  pkg: (typeof sdkPackages)[number],
  topic?: (typeof sdkTopics)[number],
) {
  if (!topic) {
    return {
      title: `${pkg.name} | ${t(`meta.packages.${pkg.slug}.title`)}`,
      description: t(`meta.packages.${pkg.slug}.description`),
    };
  }

  const heading = t(topic.title);
  const labels = [
    pkg.name,
    `${pkg.name} API`,
    `${pkg.name} | ${t("packageDocs.reference")}`,
    `${pkg.name} | Nostr WoT`,
    `${pkg.name} | Nostr WoT SDK`,
    "Nostr WoT SDK",
    "Nostr SDK",
    "Nostr",
  ];
  const title = firstFit([...labels.map(label => `${heading} | ${label}`), heading], ...SEO_LIMITS.title);

  const summary = `meta.topicDescriptions.${topic.id}`;
  if (t.has(summary)) return { title, description: t(summary) };

  // These guides wrap the English SDK reference with a localized introduction.
  const intro = t(topic.intro);
  const notes = topic.intro.startsWith("apiGuides.") ? t.raw("meta.referenceNotes") as string[] : [];
  const description = firstFit([intro, ...notes.map(note => `${intro} ${note}`)], ...SEO_LIMITS.description);
  return { title, description };
}
