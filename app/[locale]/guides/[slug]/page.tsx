import { serializeJsonLd } from '@/lib/serialize-jsonld';
import { articleTitle, withMetadataPolicy } from '@/lib/metadata-policy';
import { ArticleHeading, ArticleByline } from '@/components/layout/ArticleHeading';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getGuide, getGuideSlugs, getRelatedGuides, getAllGuideTags, getAllGuides } from '@/lib/guides';
import { generateBlogAlternates, getFullUrl, ogLocaleMap } from '@/lib/metadata';
import { type Locale, locales } from '@/i18n/config';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://nostrwot.com';


import { BlogContent } from '@/components/blog';
import { GuideSidebar, GuidePostWrapper } from '@/components/guides';
import { GuideMedia } from '@/components/guides/GuideMedia';
import { GuideCard } from '@/components/guides';
import { guideTopics } from '@/components/guides/guideTags';
import { Badge, ScrollReveal, Section } from '@/components/ui';
import { ArticleLayout } from '@/components/layout/ArticleLayout';
import {breadcrumbJsonLd as makeBreadcrumbJsonLd} from '@/lib/jsonld';
import { NewsletterSection } from '@/components/layout/NewsletterSection';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const slugs = getGuideSlugs(locale);
    for (const slug of slugs) {
      params.push({ locale, slug });
    }
  }

  return params;
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuide(slug, locale as Locale);

  if (!guide?.published) notFound();

  const t = await getTranslations('guides');
  const title = articleTitle(guide.seoTitle || guide.title, t('meta.section'), t('title'));
  const description = guide.seoDescription || guide.excerpt;

  return {
    title,
    description,
    keywords: guide.tags,
    alternates: generateBlogAlternates('/guides', guide.translations, locale as Locale),
    openGraph: {
      title,
      description,
      url: getFullUrl(`/guides/${slug}`, locale as Locale),
      siteName: 'Nostr WoT',
      locale: ogLocaleMap[locale as Locale],
      type: 'article',
      publishedTime: guide.date,
      authors: [guide.author.name],
      tags: guide.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function GuidePostPage({ params }: Props) {
  const { locale, slug } = await params;
  const t = await getTranslations('guides');
  const guide = getGuide(slug, locale as Locale);

  if (!guide || !guide.published) {
    notFound();
  }

  const relatedGuides = getRelatedGuides(slug, 3, locale as Locale);
  const allTags = getAllGuideTags(locale as Locale);
  const allGuides = getAllGuides(locale as Locale);

  const difficulty = guide.difficulty;
  const difficultyLabel = difficulty && t(`difficulty.${difficulty}`);
  const difficultyVariants = { beginner: 'success', intermediate: 'warning', advanced: 'error' } as const;

  // Guides include conceptual articles, not only step-by-step procedures.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': guide.title,
    'description': guide.excerpt,
    'image': guide.featuredImage.startsWith('http') ? guide.featuredImage : `${BASE_URL}${guide.featuredImage}`,
    'datePublished': guide.date,
    'dateModified': guide.date,
    'author': {
      '@type': 'Person',
      'name': guide.author.name,
      'url': guide.author.npub ? `https://nostrwot.com/profile/${guide.author.npub}` : undefined,
      'affiliation': {
        '@type': 'Organization',
        'name': 'Nostr Web of Trust',
        'url': 'https://nostrwot.com',
      },
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Nostr Web of Trust',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://nostrwot.com/icon-512.png',
      },
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': getFullUrl(`/guides/${slug}`, locale as Locale),
    },
    'keywords': guide.tags.join(', '),
  };

  const blogLabels = await getTranslations('blog');
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const crumbs = [
    {name: blogLabels('home'), path: prefix || '/'},
    {name: t('title'), path: `${prefix}/guides`},
    {name: guide.title, path: `${prefix}/guides/${slug}`},
  ];
  const breadcrumbJsonLd = makeBreadcrumbJsonLd(crumbs.map(crumb=>({name:crumb.name,url:new URL(crumb.path, BASE_URL).href})));

  return (
    <GuidePostWrapper translations={guide.translations}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <main className="py-4 mb-14">
        <ArticleLayout crumbs={crumbs} breadcrumbLabel={blogLabels('breadcrumb')} image={guide.featuredImage} title={guide.title} sidebar={
                  <GuideSidebar
                    tags={allTags}
                    relatedGuides={relatedGuides.map((g) => ({
                      slug: g.slug,
                      title: g.title,
                      date: g.date,
                    }))}
                    currentLocale={locale as Locale}
                    translations={guide.translations}
                    allGuides={allGuides.map((g) => ({
                      slug: g.slug,
                      title: g.title,
                      excerpt: g.excerpt,
                      tags: g.tags,
                    }))}
                  />
        }>
          <header className="relative pb-8">
            <ArticleHeading
              post={{ title: guide.title, excerpt: guide.excerpt, tags: guideTopics(guide, difficultyLabel) }}
              leadingTag={difficulty && <Badge variant={difficultyVariants[difficulty]}>{difficultyLabel}</Badge>}
            >
              <ArticleByline date={guide.date} readingTime={guide.readingTime} />
            </ArticleHeading>
          </header>
          <BlogContent content={guide.content} />
          <GuideMedia guideKey={guide.translationKey} />
        </ArticleLayout>

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <Section padding="lg">
            <ScrollReveal animation="fade-up">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                {t('relatedGuides')}
              </h2>
            </ScrollReveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedGuides.map((relatedGuide, index) => (
                <ScrollReveal key={relatedGuide.slug} animation="fade-up" delay={100 + index * 50}>
                  <GuideCard guide={relatedGuide} />
                </ScrollReveal>
              ))}
            </div>
          </Section>
        )}

        {/* Newsletter */}
        <ScrollReveal animation="fade-left" delay={200}>
          <NewsletterSection />
        </ScrollReveal>
      </main>
    </GuidePostWrapper>
  );
}

export const generateMetadata = withMetadataPolicy(pageMetadata);
