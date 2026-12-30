import type { ReactNode } from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/Badge';
import ReadingTime from '@/components/ui/ReadingTime';
import { ArticleDate } from './ArticleCard';
import type { ContentMeta } from '@/lib/content/types';

type Article = Pick<ContentMeta, 'title' | 'excerpt' | 'tags'>;

export function ArticleHeading({ post, leadingTag, artwork, children }: {
  post: Article;
  leadingTag?: ReactNode;
  artwork?: ReactNode;
  children: ReactNode;
}) {
  const heading = (
    <div className="min-w-0 wrap-anywhere">
      {(leadingTag || post.tags.length > 0) && (
        <div className="mb-6 flex flex-wrap gap-2">
          {leadingTag}
          {post.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
        </div>
      )}
      <h1 className={`mb-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl dark:text-white ${artwork ? 'text-balance tracking-tight' : 'hyphens-auto'}`}>
        {post.title}
      </h1>
      <p className="mb-8 text-xl text-gray-600 dark:text-gray-400">{post.excerpt}</p>
    </div>
  );
  return (
    <div className="min-w-0 wrap-anywhere">
      {artwork ? (
        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          {artwork}
          {heading}
        </div>
      ) : heading}
      <div className="border-b border-gray-200 pb-8 dark:border-gray-700">{children}</div>
    </div>
  );
}

export function ArticleByline({ date, readingTime, author }: Pick<ContentMeta, 'date' | 'readingTime'> & {
  author?: ContentMeta['author'];
}) {
  return (
    <div className="flex items-center gap-4">
      {author?.avatar && <Image src={author.avatar} alt="" width={48} height={48} className="rounded-full" />}
      <div>
        {author && <p className="font-medium text-gray-900 dark:text-white">{author.name}</p>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-600 dark:text-gray-400">
          <ArticleDate date={date} />
          <span aria-hidden="true">·</span>
          <ReadingTime value={readingTime} />
        </div>
      </div>
    </div>
  );
}
