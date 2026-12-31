import assert from 'node:assert/strict';
import { test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup as render } from 'react-dom/server';
import { NextIntlClientProvider } from 'next-intl';
import { Button } from '../components/ui/Button';
import { ExternalLinkButton } from '../components/ui/ExternalLinkButton';
import { Input } from '../components/ui/Input';
import { TextArea } from '../components/ui/TextArea';
import ScrollReveal, { AnimatedCounter, StaggerContainer } from '../components/ui/ScrollReveal';
import { PageHero } from '../components/ui/PageHero';
import { Slide } from '../app/[locale]/pitch/components/Slide';
import NodeMetrics from '../components/playground/details/NodeMetrics';
import { locales } from '../i18n/config';
import { readFileSync } from 'node:fs';

test('button and link variants share the size scale and preserve native behavior', () => {
  for (const variant of ['primary', 'secondary', 'outline', 'white', 'white-outline', 'ghost'] as const) {
    for (const size of ['sm', 'md', 'lg'] as const) {
      const button = render(<Button type="submit" disabled variant={variant} size={size}>Send</Button>);
      const link = render(<ExternalLinkButton href="https://example.org" variant={variant} size={size}>Open</ExternalLinkButton>);
      assert.equal(link.match(/class="([^"]+)"/)?.[1], button.match(/class="([^"]+)"/)?.[1]);
      if (size !== 'md') assert.ok(button.includes('btn-' + size));
      assert.match(button, /type="submit"/);
      assert.match(button, /disabled=""/);
      assert.match(link, /target="_blank"/);
      assert.match(link, /rel="noopener noreferrer"/);
      assert.doesNotMatch(link, /(?:external|variant|size|as)="/);
    }
  }
});

test('fields link labels to controls and preserve external descriptions alongside feedback', () => {
  const invalid = render(<TextArea label="Message" name="message" required aria-describedby="limits" hint="A hint" error="Try again" />);
  assert.match(invalid, /for="message"/);
  assert.match(invalid, /aria-describedby="limits message-error"/);
  assert.match(invalid, /aria-invalid="true"/);
  assert.match(invalid, /id="message-error" role="alert"/);
  assert.doesNotMatch(invalid, /A hint/);
  const valid = render(<Input label="Account" hint="Your address" type="email" />);
  const id = valid.match(/for="([^"]+)"/)?.[1];
  assert.ok(id && valid.includes(`id="${id}"`) && valid.includes(`id="${id}-hint"`));
  assert.ok(valid.includes(`aria-describedby="${id}-hint"`));
  assert.doesNotMatch(valid, /aria-invalid/);
});

test('server HTML for both hero sizes and staggered content is visible without JavaScript', () => {
  const html = render(<>
    <PageHero title="Projects" subtitle="Directory" />
    <PageHero variant="compact" title="Help" subtitle="Get support" />
    <ScrollReveal immediate><AnimatedCounter end={87} /></ScrollReveal>
    <StaggerContainer><p>First</p><p>Last</p></StaggerContainer>
  </>);
  assert.doesNotMatch(html, /opacity:0|visibility:hidden|aria-hidden/);
  assert.match(html, /87/);
  assert.match(html, /First.*Last/);
  assert.match(html, /py-16/);
  assert.match(html, /py-20/);
});

test('inactive slides are removed from keyboard navigation', () => {
  assert.match(render(<Slide variant="solution" num="02" active={false}><button type="button">Demo</button></Slide>), /inert=""/);
  assert.doesNotMatch(render(<Slide active>Intro</Slide>), /inert/);
});

test('graph badges and inline metrics translate the same counts and identify the graph root', () => {
  for (const locale of locales) {
    const read = (file: string) => JSON.parse(readFileSync(`messages/${locale}/${file}.json`, 'utf8'));
    const messages = { ui: read('ui'), playground: read('playground') };
    const metrics = (isRoot: boolean, variant: 'inline' | 'badges') => render(
      <NextIntlClientProvider locale={locale} timeZone="UTC" messages={messages}>
        <NodeMetrics variant={variant} node={{ id: 'root', isRoot, pathCount: 3, distance: 1, trustScore: 0.78 }} />
      </NextIntlClientProvider>
    );
    for (const variant of ['inline', 'badges'] as const) {
      assert.ok(metrics(true, variant).includes(messages.playground.graph.you));
      assert.doesNotMatch(metrics(true, variant), /78|100%/);
      assert.match(metrics(false, variant), /78\/100/);
      if (locale !== 'en') assert.doesNotMatch(metrics(false, variant), />1 hop<|>3 paths</);
    }
  }
});
