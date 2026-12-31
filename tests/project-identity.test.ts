import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { locales } from '../i18n/config';
import { projectLeads, projectOrganizationJsonLd } from '../lib/jsonld';
import { seoText } from '../lib/metadata-policy';

test('the project and both LLM indexes credit the same people and their websites', () => {
  const project = projectOrganizationJsonLd('Nostr WoT');
  assert.equal(project.location.name, 'Argentina');
  assert.deepEqual(project.member.map(({ member }) => [member.name, member.url]), [
    ['Leon Acosta', 'https://leonacosta.com'],
    ['Fabricio Acosta', 'https://www.fabriok.ar'],
  ]);
  for (const path of ['public/llms.txt', 'public/sdk/llms.txt']) {
    const text = readFileSync(path, 'utf8');
    assert.match(text, /Argentina/, path);
    for (const { member, roleName } of project.member) {
      assert.equal(roleName, 'Project lead');
      assert.ok(text.includes(`[${member.name}](${member.url})`), path);
    }
  }
});

test('the homepage and About page retain both credits in every language after SEO formatting', () => {
  for (const locale of locales) {
    const home = JSON.parse(readFileSync(`messages/${locale}/home.json`, 'utf8'));
    const about = JSON.parse(readFileSync(`messages/${locale}/about.json`, 'utf8'));
    for (const { title, description } of [home.meta, about.meta]) {
      assert.equal(seoText(title, description, locale).description, description, locale);
      for (const { name } of Object.values(projectLeads)) {
        assert.ok(description.includes(name), locale);
      }
    }
    for (const [tag, { name }] of Object.entries(projectLeads)) {
      assert.ok(home.faq.items.project.answer.includes(name), locale);
      assert.ok(about.hero.subtitle.includes(`<${tag}>${name}</${tag}>`), locale);
    }
  }
});
