'use client';

import { newsArtwork } from '@/lib/news-artwork';
import { newsPath } from '@/lib/news-path.mjs';

import ReadingTime from '@/components/ui/ReadingTime';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ArticleCard, ArticleDate } from '@/components/layout/ArticleCard';
import type { NewsPostMeta } from '@/lib/news';

export type NewsCardMeta = Pick<NewsPostMeta,
  'slug' | 'title' | 'excerpt' | 'publishedAt' | 'featuredImage' | 'previewImage' | 'tags' | 'readingTime' | 'type'
>;

const typeBadgeStyles: Record<NewsCardMeta['type'], string> = {
  digest: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
  story: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200',
};

interface NewsCardProps {
  post: NewsCardMeta;
  featured?: boolean;
  variant?: 'card' | 'lead' | 'compact';
}

export function NewsCard({ post, featured = false, variant = 'card' }: NewsCardProps) {
  const t = useTranslations('news');
  const typeLabel = t(`types.${post.type}`);

  if (variant === 'compact') {
    return (
      <Link href={newsPath(post)} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
        <article className="flex items-start gap-4 py-4">
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-xs font-medium text-primary-dark dark:text-indigo-300">{post.tags[0] || typeLabel}</p>
            <h3 className="text-base font-semibold leading-snug text-gray-900 transition-colors group-hover:text-primary-dark dark:text-white dark:group-hover:text-indigo-300">{post.title}</h3>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-400">
              <ArticleDate date={post.publishedAt} />
              <ReadingTime value={post.readingTime} />
            </div>
          </div>
          <div className="relative aspect-[4/3] w-20 shrink-0 xl:w-24 overflow-hidden rounded-lg">
            <Image src={newsArtwork(post.previewImage)} alt="" fill sizes="(min-width: 1280px) 96px, 80px" className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
          </div>
        </article>
      </Link>
    );
  }

  if (variant === 'lead') {
    return (
      <Link href={newsPath(post)} className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
        <article>
          <div className="relative mb-5 aspect-[1200/630] overflow-hidden rounded-xl">
            <Image src={newsArtwork(post.featuredImage)} alt="" fill priority sizes="(min-width: 1280px) 32vw, (min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${typeBadgeStyles[post.type]}`}>{typeLabel}</span>
            <span className="text-sm text-gray-600 dark:text-gray-300">{post.tags[0]}</span>
          </div>
          <h3 className="mb-3 text-2xl font-bold leading-tight text-gray-900 transition-colors group-hover:text-primary-dark dark:text-white dark:group-hover:text-indigo-300">{post.title}</h3>
          <p className="mb-4 line-clamp-3 text-base leading-relaxed text-gray-600 dark:text-gray-400">{post.excerpt}</p>
          <div className="flex flex-wrap gap-3 text-xs text-gray-600 dark:text-gray-400">
            <ArticleDate date={post.publishedAt} />
            <ReadingTime value={post.readingTime} />
          </div>
        </article>
      </Link>
    );
  }

  const tags: { label: string; className?: string }[] = post.tags.slice(0, 2).map(label => ({ label }));
  if (featured) {
    tags.unshift({ label: typeLabel, className: `uppercase tracking-wider ${typeBadgeStyles[post.type]}` });
  }

  return (
    <ArticleCard
      post={{ ...post, previewImage: newsArtwork(post.previewImage), featuredImage: newsArtwork(post.featuredImage) }}
      href={newsPath(post)}
      date={post.publishedAt}
      variant={featured ? 'featured' : 'standard'}
      tags={tags}
      imageBadge={!featured && (
        <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm ${typeBadgeStyles[post.type]}`}>
          {typeLabel}
        </span>
      )}
    />
  );
}
