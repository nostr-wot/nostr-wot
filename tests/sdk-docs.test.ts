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

test('human and machine examples share the release snapshot', () => {
  const catalog = JSON.parse(readFileSync('data/docs/sdk-v4.json','utf8'));
  assert.deepEqual(catalog, JSON.parse(readFileSync('public/sdk/sdk.json','utf8')));
  assert.equal(catalog.version, sdkPackages.find(p=>p.slug==='core')?.version);
  const index = readFileSync('public/sdk/llms.txt','utf8');
  for (const task of catalog.tasks) {
    const markdown = readFileSync('public/sdk/' + task.id + '.md','utf8');
    assert.ok(index.includes(task.url));
    assert.ok(markdown.includes(task.code));
    assert.ok(markdown.includes(task.install));
    assert.ok(task.install.includes(catalog.package + '@' + catalog.version));
  }
});

test('published package versions match the imports captured from npm tarballs', () => {
  const inventory = JSON.parse(readFileSync('public/sdk/exports.json','utf8'));
  for (const pkg of sdkPackages) assert.equal(inventory[pkg.name].version, pkg.version, pkg.name);
  assert.ok(inventory['nostr-wot-sdk'].imports['nostr-wot-sdk'].includes('createClient'));
  for (const file of ['agents.md','playground/index.html','playground/app.js','playground/style.css']) {
    assert.ok(existsSync('public/sdk/' + file), file);
  }
});
