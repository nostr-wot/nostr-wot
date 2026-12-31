#!/usr/bin/env node
// Preserve the newsroom's plain Node CLI while reusing the site's SVG components.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { require as requireTsx } from 'tsx/cjs/api';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'images', 'news');
const EN_NEWS_DIR = path.join(ROOT, 'content', 'news', 'en');

const { NewsCover } = requireTsx('../components/illustrations/news/NewsCover.tsx', import.meta.url);

// Seed the palette, angle and background network from the shared English slug.
function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function generateSvg(slug) {
  const cover = createElement(NewsCover, { slug, seed: fnv1a(slug) });
  return renderToStaticMarkup(cover) + '\n';
}

function writeIllustration(slug) {
  const svg = generateSvg(slug);
  const outPath = path.join(OUT_DIR, `${slug}.svg`);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(outPath, svg, 'utf8');
  return outPath;
}

function slugsFromEnNews() {
  return fs
    .readdirSync(EN_NEWS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.slice(0, -'.mdx'.length))
    .sort();
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--all')) {
    const slugs = [...slugsFromEnNews(), 'default-featured', 'default-preview'];
    for (const slug of slugs) {
      const outPath = writeIllustration(slug);
      console.log(`wrote ${path.relative(ROOT, outPath)}`);
    }
    return;
  }
  const slug = args[0];
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    console.error('Usage: node scripts/generate-news-illustration.mjs <slug>');
    console.error('       node scripts/generate-news-illustration.mjs --all');
    process.exit(1);
  }
  const outPath = writeIllustration(slug);
  console.log(`wrote ${path.relative(ROOT, outPath)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
