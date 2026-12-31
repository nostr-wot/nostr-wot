import { withMetadataPolicy } from '@/lib/metadata-policy';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getAllBlogPosts, getAllTags } from '@/lib/blog';
import { generateAlternates, generateOpenGraph, generateTwitter } from '@/lib/metadata';
import { type Locale } from '@/i18n/config';
import { ArticleIndex } from '@/components/layout/ArticleIndex';
import type { ArticleSearchParams } from '@/lib/blog-filters';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<ArticleSearchParams>;
};

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations('blog.meta');
  const title = t('title');
  const description = t('description');

  return {
    title,
    description,
    keywords: ["nostr wot blog", "web of trust nostr"],
    alternates: generateAlternates('/blog', locale as Locale),
    openGraph: generateOpenGraph({
      title,
      description,
      path: '/blog',
      locale: locale as Locale,
    }),
    twitter: generateTwitter({ title, description }),
  };
}

export default async function BlogPage({ params, searchParams }: Props) {
  const locale = (await params).locale as Locale;
  return (
    <ArticleIndex
      section="blog"
      locale={locale}
      posts={getAllBlogPosts(locale)}
      tags={getAllTags(locale)}
      searchParams={await searchParams}
    />
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
