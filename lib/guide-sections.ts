import { articleFilters, matchesArticle, type ArticleSearchParams } from './blog-filters';
import type { GuidePostMeta } from './guides';

export const guideSections = ['basics', 'accounts', 'signing', 'wallet', 'trust', 'advanced'] as const;
export type GuideSection = (typeof guideSections)[number];

// Slugs and tags vary by language. The translation key is shared, and
// getAllGuides supplies the reading order within each section.
export const sectionByGuide: Readonly<Record<string, GuideSection>> = {
  'what-is-nostr': 'basics',
  'what-is-a-nostr-event': 'basics',
  'why-nostr-is-resilient': 'basics',
  'how-nostr-posts-travel': 'basics',
  'nostr-for-beginners': 'basics',
  'change-language': 'basics',

  'getting-started': 'accounts',
  'create-nostr-account': 'accounts',
  'create-recovery-phrase-with-dice': 'accounts',
  'import-nostr-account': 'accounts',
  'watch-only-nostr-account': 'accounts',
  'managing-identity': 'accounts',
  'create-nostr-account-with-passkey': 'accounts',
  'recover-nostr-account-with-passkey': 'accounts',
  'protect-existing-nostr-account-with-passkey': 'accounts',
  'migrate-passkey-account-to-nostr-wot': 'accounts',
  'removing-accounts': 'accounts',
  'account-archive': 'accounts',

  'connect-nostr-signer': 'signing',
  'site-permissions': 'signing',
  'backend-authentication': 'signing',
  'relay-authentication': 'signing',

  'setting-up-wallet': 'wallet',
  'zapping-auto-approve': 'wallet',
  'lightning-address': 'wallet',
  'alby-hub-nwc': 'wallet',
  'lnbits-wallet-setup': 'wallet',
  'nwc-app-connections': 'wallet',

  'understanding-wot': 'trust',
  'customizing-trust': 'trust',
  'wot-playground': 'trust',

  'custom-identity-paths': 'advanced',
  'create-extension-theme': 'advanced',
  'post-quantum-key': 'advanced',
  'turn-on-post-quantum-keys': 'advanced',
};

/** Keep new guides discoverable until their section is assigned. */
export function guideSection(key: string): GuideSection {
  return Object.hasOwn(sectionByGuide, key) ? sectionByGuide[key] : 'advanced';
}

export const guideLevels = ['beginner', 'intermediate', 'advanced'] as const;

export type GuideParams = ArticleSearchParams & {
  topic?: string | string[];
  level?: string | string[];
};

export function guideFilters(params: GuideParams) {
  const { query, selectedTags } = articleFilters(params);
  return {
    query, selectedTags,
    topic: guideSections.find(section => section === params.topic),
    level: guideLevels.find(level => level === params.level),
  };
}

export type GuideFilters = ReturnType<typeof guideFilters>;
export type GuideSummary = Pick<GuidePostMeta, 'slug' | 'translationKey' | 'title' | 'excerpt' | 'tags' | 'difficulty' | 'readingTime'>;

export function filterGuides<T extends GuideSummary>(guides: T[], { topic, level, query, selectedTags }: GuideFilters) {
  return guides.filter(guide => (!topic || guideSection(guide.translationKey) === topic)
    && (!level || guide.difficulty === level)
    && matchesArticle(guide, query, selectedTags));
}
