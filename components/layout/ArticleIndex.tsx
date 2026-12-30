import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import type { Locale } from '@/i18n/config';
import { articleFilters, matchesArticle, type ArticleSearchParams } from '@/lib/blog-filters';
import type { BlogPostMeta } from '@/lib/blog';
import type { GuidePostMeta } from '@/lib/guides';
import { getFullUrl } from '@/lib/metadata';
import { JsonLd } from '@/lib/jsonld';
import { BlogCard, BlogSidebar } from '@/components/blog';
import { GuideCard } from '@/components/guides';
import { GuideScene } from '@/components/illustrations/chapters/GuideScene';
import { ArticleSidebar } from './ArticleSidebar';
import { PageHero, ScrollReveal, Section } from '@/components/ui';
import { NewsletterSection } from './NewsletterSection';

type ArticleIndexProps = {
  locale: Locale;
  tags: string[];
  searchParams: ArticleSearchParams;
} & (
  | { section: 'blog'; posts: BlogPostMeta[] }
  | { section: 'guides'; posts: GuidePostMeta[] }
);

export async function ArticleIndex({ section, locale, posts, tags, searchParams }: ArticleIndexProps) {
  const t = await getTranslations(section);
  const { query, selectedTags, isFiltered } = articleFilters(searchParams);
  const results = posts.filter(post => matchesArticle(post, query, selectedTags));
  const isBlog = section === 'blog';
  const featured = isBlog && !isFiltered ? results[0] : undefined;
  const grid = featured ? results.slice(1) : results;
  const path = `/${section}`;
  const searchable = posts.map(({ slug, title, excerpt, tags }) => ({ slug, title, excerpt, tags }));
  const sidebarProps = { currentTags: selectedTags, currentQuery: query, currentLocale: locale, tags };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': isBlog ? 'Blog' : 'CollectionPage',
    name: t('meta.title'),
    description: t('meta.description'),
    inLanguage: locale,
    url: getFullUrl(path, locale),
    publisher: {
      '@type': 'Organization',
      name: 'Nostr Web of Trust',
      logo: { '@type': 'ImageObject', url: getFullUrl('/icon-512.png', 'en') },
    },
    [isBlog ? 'blogPost' : 'hasPart']: results.map(post => ({
      '@type': isBlog ? 'BlogPosting' : 'Article',
      headline: post.title,
      description: post.excerpt,
      image: new URL(post.featuredImage, getFullUrl('/', 'en')).href,
      datePublished: post.date,
      author: {
        '@type': post.author.name === 'Nostr WoT Team' ? 'Organization' : 'Person',
        name: post.author.name,
      },
      url: getFullUrl(`${path}/${post.slug}`, locale),
    })),
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      {isBlog ? (
        <Section padding="lg" className="pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-3xl font-bold md:text-4xl">{t('title')}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">{t('subtitle')}</p>
          </div>
        </Section>
      ) : (
        <PageHero variant="chapter" align="left" title={t('indexTitle')} subtitle={t('subtitle')} artwork={<GuideScene />}>
          <ArticleSidebar key={JSON.stringify([selectedTags, query])} variant="toolbar" section="guides" {...sidebarProps} allPosts={searchable} />
        </PageHero>
      )}

      <div className={`mx-auto px-6 pb-16 ${isBlog ? "max-w-7xl" : "max-w-6xl pt-6"}`}>
        <div className="lg:flex lg:gap-8">
          <div className="min-w-0 flex-1">
            {featured && (
              <section className="mb-12">
                <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-primary-dark dark:text-indigo-300">
                  {t('featured')}
                </h2>
                <BlogCard post={featured} featured />
              </section>
            )}

            {grid.length > 0 && (
              <section>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {isFiltered ? t('searchResults', { count: results.length }) : t(isBlog ? 'latestPosts' : 'allGuides')}
                  </h2>
                  {isFiltered && <Link href={path} className="text-sm text-primary hover:underline">{t('clearFilters')}</Link>}
                </div>
                <div className={`grid md:grid-cols-2 ${isBlog ? 'gap-8' : 'gap-x-12 border-t border-gray-200 dark:border-gray-800'}`}>
                  {grid.map((post, index) => (
                    <ScrollReveal key={post.slug} animation="fade-up" delay={100 + (index % 3) * 50}>
                      {isBlog ? <BlogCard post={post} /> : <GuideCard guide={post} variant="row" />}
                    </ScrollReveal>
                  ))}
                </div>
              </section>
            )}

            {results.length === 0 && (
              <div className="py-20 text-center">
                <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
                  {t(isFiltered ? 'noResults.title' : 'emptyState.title')}
                </h2>
                <p className="mb-4 text-gray-600 dark:text-gray-400">
                  {t(isFiltered ? 'noResults.description' : 'emptyState.description')}
                </p>
                {isFiltered && <Link href={path} className="text-primary hover:underline">{t('clearFilters')}</Link>}
              </div>
            )}
          </div>

          {isBlog && (
            <aside className="mt-8 w-full shrink-0 lg:mt-0 lg:w-80">
              <div key={JSON.stringify([selectedTags, query])} className="lg:sticky lg:top-24">
                <BlogSidebar {...sidebarProps} allPosts={searchable} />
              </div>
            </aside>
          )}
        </div>

        <ScrollReveal animation="fade-left" delay={200}>
          <NewsletterSection />
        </ScrollReveal>
      </div>
    </main>
  );
}
