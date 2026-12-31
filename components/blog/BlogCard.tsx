import Image from 'next/image';
import { ArticleCard } from '@/components/layout/ArticleCard';
import type { BlogPostMeta } from '@/lib/blog';

export type { BlogPostMeta };

export function BlogCard({ post, featured = false }: { post: BlogPostMeta; featured?: boolean }) {
  return (
    <ArticleCard
      post={post}
      href={`/blog/${post.slug}`}
      date={post.date}
      variant={featured ? 'featured' : 'standard'}
      tags={post.tags.slice(0, featured ? 3 : 2).map(label => ({
        label,
        className: featured ? 'bg-primary/10 text-primary-dark dark:text-indigo-300' : undefined,
      }))}
      byline={featured && <>
        {post.author.avatar && <Image src={post.author.avatar} alt="" width={32} height={32} className="rounded-full" />}
        <span>{post.author.name}</span>
        <span aria-hidden="true">·</span>
      </>}
    />
  );
}
