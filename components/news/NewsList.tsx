'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { NewsCard, type NewsCardMeta } from './NewsCard';
import { Button } from '@/components/ui/Button';
import { PAGE_SIZE } from '@/lib/news-pagination';

export function NewsList({ posts, featured }: { posts: NewsCardMeta[]; featured: boolean }) {
  const t = useTranslations('news');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visible = posts.slice(0, visibleCount);
  const lead = featured ? visible[0] : undefined;
  const remaining = lead ? visible.slice(4) : visible;

  return <>
    {lead && <section aria-labelledby="featured-news-heading" className="mb-10">
      <h2 id="featured-news-heading" className="mb-6 text-2xl font-bold tracking-tight">{t('latest')}</h2>
      <div className="grid gap-7 md:grid-cols-[1.2fr_1fr]">
        <NewsCard post={lead} variant="lead" />
        <div data-stagger className="divide-y divide-gray-200 dark:divide-gray-800">
          {visible.slice(1, 4).map(post => <NewsCard key={post.slug} post={post} variant="compact" />)}
        </div>
      </div>
    </section>}
    {remaining.length > 0 && <section aria-labelledby="more-news-heading">
      <h2 id="more-news-heading" className="mb-3 border-b border-gray-300 pb-3 text-lg font-bold dark:border-gray-700">{t('layout.more')}</h2>
      <div data-stagger className="grid gap-x-6 sm:grid-cols-2">
        {remaining.map((post, index) => (
          <div key={post.slug} className={`border-b border-gray-200 dark:border-gray-800 ${index >= PAGE_SIZE - (lead ? 4 : 0) ? 'reveal-in' : ''}`}>
            <NewsCard post={post} variant="compact" />
          </div>
        ))}
      </div>
    </section>}
    {visibleCount < posts.length && <div className="mt-8 text-center">
      <Button type="button" onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>{t('showMore')}</Button>
    </div>}
  </>;
}
