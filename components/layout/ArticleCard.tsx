import type { ReactNode } from 'react';
import Image from 'next/image';
import { useFormatter } from 'next-intl';
import { Link } from '@/i18n/routing';
import { focusRing } from '@/components/ui/focus-ring';
import { ChevronRightIcon } from '@/components/icons';
import ReadingTime from '@/components/ui/ReadingTime';
import type { ContentMeta } from '@/lib/content/types';

type CardPost = Pick<ContentMeta, 'title' | 'excerpt' | 'featuredImage' | 'previewImage' | 'readingTime'>;

interface ArticleCardProps {
  post: CardPost;
  href: string;
  /** News uses its first publication date. Blog posts and guides use their article date. */
  date: string;
  variant: 'standard' | 'featured';
  tags: { label: string; className?: string }[];
  imageBadge?: ReactNode;
  byline?: ReactNode;
}

export function ArticleDate({ date, month = 'long' }: { date: string; month?: 'long' | 'short' }) {
  const format = useFormatter();
  return (
    <time dateTime={date}>
      {format.dateTime(new Date(date), { year: 'numeric', month, day: 'numeric', timeZone: 'UTC' })}
    </time>
  );
}

/** Shared reading cards. Collection-specific labels and links stay in their adapters. */
export function ArticleCard({ post, href, date, variant, tags, imageBadge, byline }: ArticleCardProps) {
  const featured = variant === 'featured';
  const Heading = featured ? 'h2' : 'h3';

  return (
    <Link href={href} className={`group block ${focusRing} ${featured ? 'rounded-2xl' : 'h-full rounded-xl'}`}>
      <article className={`overflow-hidden border border-gray-200 bg-white shadow-sm transition-shadow duration-300 dark:border-gray-700/50 dark:bg-gray-800/50 ${featured ? 'grid rounded-2xl hover:shadow-lg md:grid-cols-2' : 'flex h-full flex-col rounded-xl hover:shadow-md'}`}>
        <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] md:aspect-auto' : 'aspect-video'}`}>
          <Image
            src={featured ? post.featuredImage : post.previewImage}
            alt=""
            fill
            sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
          {featured && <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />}
          {imageBadge}
        </div>
        <div className={`flex min-w-0 flex-col ${featured ? 'justify-center p-8' : 'flex-1 p-6'}`}>
          <div className={`flex flex-wrap items-center gap-2 ${featured ? 'mb-4' : 'mb-3'}`}>
            {tags.map(({ label, className }) => (
              <span key={label} className={`max-w-full wrap-anywhere text-xs font-medium ${featured ? 'rounded-full px-3 py-1' : 'rounded px-2 py-0.5'} ${className ?? 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}>
                {label}
              </span>
            ))}
          </div>
          <Heading className={`wrap-anywhere text-gray-900 transition-colors group-hover:text-primary dark:text-white ${featured ? 'mb-4 text-2xl font-bold md:text-3xl' : 'mb-2 line-clamp-2 text-lg font-semibold'}`}>
            {post.title}
          </Heading>
          <p className={`text-gray-600 dark:text-gray-400 ${featured ? 'mb-6 line-clamp-3' : 'mb-4 line-clamp-2 flex-1 text-sm'}`}>
            {post.excerpt}
          </p>
          <div className={`flex flex-wrap items-center gap-y-1 text-gray-500 dark:text-gray-400 ${featured ? 'gap-x-3 text-sm' : 'justify-between gap-x-2 border-t border-gray-100 pt-4 text-xs dark:border-gray-700/50'}`}>
            {byline}
            <ArticleDate date={date} />
            {featured && <span aria-hidden="true">·</span>}
            <ReadingTime value={post.readingTime} />
          </div>
        </div>
      </article>
    </Link>
  );
}

/** Title-first links for grouped reading lists with no cover or excerpt. */
export function ArticleRow({ href, title, readingTime, label }: {
  href: string;
  title: string;
  readingTime: string;
  label?: string;
}) {
  return (
    <Link href={href} className={`group -mx-2 flex items-center gap-3 rounded-lg px-2 py-4 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/50 ${focusRing}`}>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
        <h3 className="flex-1 font-medium leading-snug text-pretty wrap-anywhere group-hover:text-primary-dark dark:group-hover:text-indigo-300">{title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          {label && <><span>{label}</span><span aria-hidden="true">·</span></>}
          <ReadingTime value={readingTime} />
        </div>
      </div>
      <span aria-hidden="true" className="shrink-0 text-gray-500 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 group-hover:text-primary-dark dark:text-gray-400 dark:group-hover:text-indigo-300">
        <ChevronRightIcon className="size-4" />
      </span>
    </Link>
  );
}
