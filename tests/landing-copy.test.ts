import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getAllGuides } from '../lib/guides';
import { getAllNews } from '../lib/news';
import { guideTopics } from '../components/guides/guideTags';
import { locales } from '../i18n/config';
import { ecosystemDataFor } from '../lib/ecosystem-data';
import { articleTitle, seoText } from '../lib/metadata-policy';
import { newsletterCopy } from '../lib/newsletter-copy';

const sections = [
  'about', 'blog', 'contact', 'docs', 'download', 'features', 'guides', 'help',
  'home', 'labs', 'mediaKit', 'news', 'oracle', 'passkeyIntegrations', 'people',
  'pitch', 'playground', 'pqc', 'pqcChat', 'privacy', 'projects', 'support',
  'terms', 'testflight', 'uninstall', 'widgets',
];

test('localized landing copy fits search and social cards without padding or clipping', () => {
  for (const locale of locales) {
    const check = (page: string, title: string, description: string) => {
      assert.deepEqual(seoText(title, description, locale), { title, description }, `${locale}/${page}`);
    };
    const newsletter = newsletterCopy[locale].meta;
    check('newsletters', newsletter.title, newsletter.description);
    for (const section of sections) {
      const copy = JSON.parse(readFileSync(`messages/${locale}/${section}.json`, 'utf8'));
      const meta = copy.meta ?? copy.index ?? copy;
      const title = meta.pageTitle ?? meta.metaTitle ?? meta.title;
      const count = ecosystemDataFor(locale).projects.length;
      check(section, title.replace('{count}', String(count)), meta.metaDescription ?? meta.description);
      if (section === 'labs') check('labs/labitconf', copy.workshopMeta.title, copy.workshopMeta.description);
    }
  }
});

test('article titles use collection labels without repeating the brand', () => {
  for (const locale of locales) {
    for (const [collection, posts] of [['guides', getAllGuides(locale)], ['news', getAllNews(locale)]] as const) {
      const copy = JSON.parse(readFileSync(`messages/${locale}/${collection}.json`, 'utf8'));
      for (const post of posts) {
        const title = articleTitle(post.seoTitle || post.title, copy.meta.section, copy.title);
        assert.doesNotMatch(title, /Nostr WoT.*Nostr WoT/);
        assert.ok(Array.from(title).length >= 45, `${locale}/${post.slug}: ${title}`);
      }
    }
  }
});

test('the archive preview fits every month name in each language', () => {
  for (const locale of locales) {
    const { archive } = JSON.parse(readFileSync(`messages/${locale}/news.json`, 'utf8'));
    const month = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' });
    for (let index = 0; index < 12; index++) {
      const name = month.format(new Date(Date.UTC(2026, index, 1)));
      const date = archive.monthTitle.replace('{month}', name).replace('{year}', '2026');
      const title = archive.metaTitle.replace('{date}', date);
      const description = archive.metaDescription.replace('{date}', date);
      assert.deepEqual(seoText(title, description, locale), { title, description }, `${locale}/${date}`);
    }
  }
});

test('guide topics exclude both forms of the difficulty badge', () => {
  const guide = { difficulty: 'beginner' as const, tags: ['Principiante', 'Beginner', 'Nostr'] };
  assert.deepEqual(guideTopics(guide, 'Principiante'), ['Nostr']);
});
