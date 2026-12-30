import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { NextIntlClientProvider } from 'next-intl';
import matter from 'gray-matter';
import { Citation, Bibliography, BibEntry } from '../components/blog/CitationComponents';
import ui from '../messages/en/ui.json';

// Render with the site's MDX loader. It strips expression attributes such as id={1}.
for (const [slug, count] of [
  ['post-quantum-nostr-identities', 10],
  ['opt-in-quantum-resistant-direct-messages', 8],
] as const) {
  test(slug + ' has unique, reciprocal links between citations and references', async () => {
    const { compileMDX } = await import('next-mdx-remote/rsc');
    const { default: remarkGfm } = await import('remark-gfm');
    const { content: source } = matter(readFileSync('content/blog/en/' + slug + '.mdx', 'utf8'));
    const { content } = await compileMDX({
      source,
      components: { Citation, Bibliography, BibEntry },
      options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
    });
    const html = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" timeZone="UTC" messages={{ ui }}>
        {content}
      </NextIntlClientProvider>,
    );

    const expected = Array.from({ length: count }, (_, i) => String(i + 1)).sort();
    for (const prefix of ['cite-', 'ref-']) {
      for (const attr of ['id="', 'href="#']) {
        const pattern = new RegExp(attr + prefix + '([^"]*)"', 'g');
        const ids = Array.from(html.matchAll(pattern), match => match[1]).sort();
        assert.deepEqual(ids, expected, attr + prefix);
      }
    }
  });
}
