import { guideTopics } from './guideTags';
import { useTranslations } from 'next-intl';
import { ArticleCard } from '@/components/layout/ArticleCard';
import type { GuidePostMeta } from '@/lib/guides';

export type { GuidePostMeta };

interface GuideCardProps {
  guide: GuidePostMeta;
  variant?: 'standard' | 'featured' | 'row';
}

const difficultyColors = {
  beginner: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  intermediate: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  advanced: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
};

const tagColors: Record<string, string> = {
  'Nostr':            'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  'Identity':         'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  'Keys':             'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  'NIP-07':           'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  'Extension':        'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
  'Setup':            'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
  'Getting Started':  'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
  'Web of Trust':     'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300',
  'Trust Graph':      'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300',
  'Trust Settings':   'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300',
  'Concepts':         'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300',
  'Playground':       'bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300',
  'Visualization':    'bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300',
  'Lightning':        'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  'Zaps':             'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  'NWC':              'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  'Wallet':           'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  'Lightning Address':'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  'WebLN':            'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
  'Security':         'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
  'Privacy':          'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
  'Permissions':      'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
  'Decentralization': 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300',
  'Resilience':       'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300',
  'Formula':          'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300',
  'Advanced':         'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300',
};

export function GuideCard({ guide, variant = 'standard' }: GuideCardProps) {
  const t = useTranslations('guides.difficulty');
  const difficultyLabel = guide.difficulty && t(guide.difficulty);
  const tags = guideTopics(guide, difficultyLabel)
    .slice(0, variant === 'row' ? 1 : 2)
    .map(label => ({ label, className: tagColors[label] }));

  if (guide.difficulty && difficultyLabel) {
    tags.unshift({ label: difficultyLabel, className: difficultyColors[guide.difficulty] });
  }

  return (
    <ArticleCard
      post={guide}
      href={`/guides/${guide.slug}`}
      date={guide.date}
      variant={variant}
      tags={tags}
    />
  );
}
