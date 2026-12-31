import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { getAllNews } from '../lib/news';
import { newsArtwork } from '../lib/news-artwork';
import { generateSvg } from '../scripts/generate-news-illustration.mjs';

test('news covers are reproducible, text-free and distinct per story', () => {
  const covers = new Set<string>();
  for (const { translationKey, featuredImage } of getAllNews('en')) {
    const svg = generateSvg(translationKey);
    assert.equal(svg, readFileSync(`public${featuredImage}`, 'utf8'), translationKey);
    assert.match(svg, /viewBox="0 0 480 252"/);
    assert.doesNotMatch(svg, /<(?:text|image|script|foreignObject)\b/);
    assert.ok(!covers.has(svg), translationKey);
    covers.add(svg);
  }
});

test('only local News SVGs need the new cover cache key', () => {
  const src = '/images/news/cover.svg';
  const revised = newsArtwork(src);
  assert.ok(revised.startsWith(src + '?'));
  for (const image of [revised, '/images/news/photo.webp', '/images/blog/post.svg', 'https://example.org/logo.svg']) {
    assert.equal(newsArtwork(image), image);
  }
});
