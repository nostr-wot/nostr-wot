import type { GuidePostMeta } from '@/lib/guides';

/** Older posts also list their difficulty as an English or translated topic. */
export function guideTopics(guide: Pick<GuidePostMeta, 'difficulty' | 'tags'>, difficultyLabel?: string) {
  const excluded = new Set([guide.difficulty, difficultyLabel?.toLowerCase()]);
  return guide.tags.filter(tag => !excluded.has(tag.toLowerCase()));
}
