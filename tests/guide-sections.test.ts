import assert from 'node:assert/strict';
import { test } from 'node:test';
import { locales } from '../i18n/config';
import { getAllGuides } from '../lib/guides';
import { filterGuides, guideFilters, guideSection, guideSections, sectionByGuide } from '../lib/guide-sections';

test('every published guide has an explicit section and appears once per available language', () => {
  const published = new Set<string>();
  for (const locale of locales) {
    const keys = getAllGuides(locale).map(guide => guide.translationKey);
    const sections = guideSections.map(section => keys.filter(key => guideSection(key) === section));
    const listed = sections.flat();

    assert.equal(new Set(listed).size, listed.length, `${locale}: repeated guide`);
    assert.deepEqual(listed.sort(), keys.sort(), `${locale}: missing or extra guides`);
    assert.deepEqual(sections.map(keys => keys[0]), [
      'what-is-nostr', 'getting-started', 'connect-nostr-signer',
      'setting-up-wallet', 'understanding-wot', 'custom-identity-paths',
    ], `${locale}: section order and entry points`);

    for (const key of keys) published.add(key);
  }
  // Some guides are only published in English. Compare against the union.
  assert.deepEqual(new Set(Object.keys(sectionByGuide)), published);
});

test('new keys stay visible without matching inherited object properties', () => {
  for (const key of ['new-guide', 'constructor', '__proto__']) {
    assert.equal(guideSection(key), 'advanced');
  }
});

test('guide search combines topics and reading level with existing repeated tag links', () => {
  const params = { topic: 'accounts', level: 'advanced', tag: ['Passkeys', 'Other'], q: ' PASSKEY ' };
  const guides = getAllGuides('en');
  const results = filterGuides(guides, guideFilters(params));
  assert.deepEqual(results.map(guide => guide.translationKey), ['migrate-passkey-account-to-nostr-wot']);
  assert.equal(filterGuides(guides, guideFilters({ ...params, topic: 'wallet' })).length, 0);
  assert.equal(filterGuides(guides, guideFilters({ topic: 'unknown', level: 'unknown' })).length, guides.length);
});
