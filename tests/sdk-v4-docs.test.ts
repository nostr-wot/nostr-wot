import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createTranslator} from 'next-intl';
import {locales} from '../i18n/config';
import {sdkPackages, sdkDocPaths} from '../lib/sdk-docs.mjs';
import {length, SEO_LIMITS} from '../lib/metadata-policy';
import {nextTasks, packageInstall, sdkTitle} from '../components/docs/sdk-guide';
import catalog from '../data/docs/sdk-v4.json';

test('SDK entry points lead to real guides with pinned, minimal installs', () => {
  assert.deepEqual(nextTasks.map(t => t.id), ['data', 'setup', 'wot', 'signers']);
  for (const task of nextTasks) assert.ok(sdkDocPaths.includes(task.href));
  assert.doesNotMatch(packageInstall('@nostr-wot/wot'), /nostr-wot-sdk/);
  assert.match(packageInstall('@nostr-wot/ui'), /nostr-wot-sdk@.* react react-dom$/);
  const install = packageInstall('nostr-wot-sdk');
  assert.equal(install, `npm install nostr-wot-sdk@${catalog.version}`);
  for (const id of ['quickstart', 'profile', 'react']) {
    const task = catalog.tasks.find(item => item.id === id);
    assert.ok(task?.code.includes('client.close()'), id);
    assert.ok(task?.install.startsWith(install), id);
  }
  for (const pkg of sdkPackages) assert.ok(packageInstall(pkg.name).includes(`${pkg.name}@${pkg.version}`));
});

test('SDK pages have distinct, complete localized titles and usable example instructions', () => {
  for (const locale of locales) {
    const messages = JSON.parse(readFileSync(`messages/${locale}/docs.json`, 'utf8'));
    const t = createTranslator({locale, messages, onError(error) {throw error;}});
    const titles = [t('sdk.metaTitle')];
    for (const pkg of sdkPackages) {
      titles.push(sdkTitle(t(`sdk.headings.${pkg.slug}`), pkg.name));
      for (const topic of pkg.topics) titles.push(sdkTitle(t(topic.title), pkg.name));
    }
    assert.equal(new Set(titles).size, titles.length, locale);
    for (const title of titles) {
      assert.ok(length(title) >= SEO_LIMITS.title[0] && length(title) <= SEO_LIMITS.title[1], `${locale} ${title}`);
    }
    for (const key of ['description', 'setupDescription', 'dataDescription', 'wotDescription', 'uiDescription']) {
      const size = length(t(`sdk.${key}`));
      assert.ok(size >= SEO_LIMITS.description[0] && size <= SEO_LIMITS.description[1], `${locale} ${key}`);
    }
    for (const key of ['title', 'start', 'firstTask', 'app', 'play', 'agents', 'tasks', 'reactResult', 'localDescription']) {
      assert.ok(t(`sdk.${key}`));
    }
    const code = (value: string) => value;
    assert.match(t.markup('sdk.run', {code, filename: 'demo.mts', run: 'node demo.mts'}), /node demo\.mts/);
    assert.match(t.markup('sdk.result', {code}), /2 hops.*maxHops.*unreached/);
    assert.match(t.markup('sdk.profileResult', {code}), /Bob.*null/);
    assert.match(t.markup('sdk.trustResult', {code}), /found.*unreached.*unavailable/);
  }
});
