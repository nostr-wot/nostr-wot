import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {sdkPackages,sdkTopics,sdkDocPaths,sdkMoves} from '../lib/sdk-docs.mjs';
import {routes} from '../lib/sitemap-routes.mjs';
test('SDK docs cover eight owners and eleven compatibility imports',()=>{
  assert.equal(sdkPackages.length,8);assert.equal(sdkMoves.length,11);
  assert.equal(new Set(sdkDocPaths).size,sdkDocPaths.length);
  assert.equal(new Set(sdkTopics.map(t=>t.id)).size,sdkTopics.length);
  for(const path of sdkDocPaths){assert.ok(existsSync(`app/[locale]${path}/page.tsx`),path);assert.ok(routes.some(r=>r.path===path),path);}
});
test('every package and topic has copy in all supported locales',()=>{
  for(const locale of ['en','es','pt','fr','de','it','ru']){
    const copy=JSON.parse(readFileSync(`messages/${locale}/docs.json`,'utf8'));
    for(const key of [...sdkPackages.map(p=>`sdk.roles.${p.role}`),...sdkTopics.flatMap(t=>[t.title,t.intro]),...Object.keys(copy.packageDocs).map(k=>`packageDocs.${k}`)]){
      const value=key.split('.').reduce((o,k)=>o?.[k],copy);assert.equal(typeof value,'string',`${locale}:${key}`);assert.ok(value.length>0,`${locale}:${key}`);
    }
  }
});
test('focused API references render as Markdown and cover every configured topic',async()=>{
  const {compile}=await import('@mdx-js/mdx');
  const {default:remarkGfm}=await import('remark-gfm');
  const manifest=JSON.parse(readFileSync('scripts/docs/sdk-reference-topics.json','utf8'));
  const reference=JSON.parse(readFileSync('data/docs/sdk-reference.json','utf8'));
  for(const topic of manifest){
    const entry=reference.topics[topic.id];
    assert.ok(entry.content.length>200,topic.id);
    assert.ok(sdkTopics.some(t=>t.id===topic.id),topic.id);
    assert.ok(entry.source.includes(reference.revision),topic.id);
    assert.ok(!/^# /m.test(entry.content),`${topic.id}: duplicate H1`);
    await compile(entry.content,{format:'md',remarkPlugins:[remarkGfm]});
  }
});

test('install examples use the same package versions as the SDK overview', async () => {
  const { sdkInstallCommand } = await import('../lib/sdk-docs.mjs');
  const { integrationExamples } = await import('../components/docs/integration-examples');
  const pins = sdkPackages.map(pkg => `${pkg.name}@${pkg.version}`);
  for (const pkg of sdkPackages) {
    const command = sdkInstallCommand(pkg.slug);
    assert.ok(command.split(' ').includes(`${pkg.name}@${pkg.version}`));
    assert.ok(command.includes('nostr-tools'));
  }
  for (const { install } of integrationExamples.sdk) {
    if (!install) continue;
    for (const name of install.split(' ').slice(2)) {
      assert.ok(name === 'nostr-tools' || pins.includes(name), name);
    }
  }
  assert.match(sdkInstallCommand('ui', { core: true }), /nostr-wot-sdk@.* nostr-tools react react-dom$/);
  assert.throws(() => sdkInstallCommand('unknown'));
});

test('localized developer docs fit search previews without truncation or site filler', async () => {
  const { createTranslator } = await import('next-intl');
  const { locales } = await import('../i18n/config');
  const { sdkDocCopy } = await import('../components/docs/sdkDocCopy');
  const { seoText } = await import('../lib/metadata-policy');

  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`messages/${locale}/docs.json`, 'utf8'));
    const t = createTranslator({ locale, messages });
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    function check(path: string, { title, description }: { title: string; description: string }) {
      const page = `${locale} ${path}`;
      assert.deepEqual(seoText(title, description, locale), { title, description }, page);
      assert.ok(!titles.has(title), `${page} repeats a title`);
      assert.ok(!descriptions.has(description), `${page} repeats a description`);
      titles.add(title);
      descriptions.add(description);
    }

    check('/docs', { title: t('meta.pageTitle'), description: t('meta.description') });
    for (const section of ['extension', 'getting-started', 'lnbits-proxy', 'oracle', 'sdk']) {
      check(`/docs/${section}`, messages.meta[section]);
    }
    for (const pkg of sdkPackages) {
      check(pkg.href, sdkDocCopy(t, pkg));
      for (const topic of pkg.topics) check(topic.href, sdkDocCopy(t, pkg, topic));
    }
  }
});
