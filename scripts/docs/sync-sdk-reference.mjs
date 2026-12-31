// Snapshot reviewed documentation at build time. Never fetch source code on a page request.
import {copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {sdkPackages} from '../../lib/sdk-docs.mjs';

const sdk = process.argv[2];
if (!sdk) throw new Error('Usage: node scripts/docs/sync-sdk-reference.mjs /path/to/sdk');
const revision = execFileSync('git', ['rev-parse', 'HEAD'], {cwd:sdk, encoding:'utf8'}).trim();
const read = path => readFileSync(resolve(sdk, path), 'utf8');
const leadership = readFileSync('public/llms.txt', 'utf8').match(/^## Project leadership\n\n.+$/m)?.[0];
if (!leadership) throw new Error('Missing project leadership section in public/llms.txt');
const manifest = JSON.parse(readFileSync('scripts/docs/sdk-reference-topics.json', 'utf8'));
const result = {revision, topics:{}};
for (const topic of manifest) {
  const guide = 'docs/modules/' + topic.source + '.md';
  const sourcePath = existsSync(resolve(sdk, guide)) ? guide : 'packages/' + topic.source + '/README.md';
  const sections = new Map();
  let current;
  let fenced = false;
  for (const line of read(sourcePath).split('\n')) {
    if (/^```/.test(line)) fenced = !fenced;
    if (!fenced && line.startsWith('## ')) {
      current = line.slice(3);
      sections.set(current, []);
    }
    if (current) sections.get(current).push(line);
  }
  const body = topic.sections.map(s => {
    if (!sections.has(s)) throw new Error(topic.id + ': missing ' + s);
    return sections.get(s).join('\n').trim();
  }).join('\n\n');
  const source = 'https://github.com/nostr-wot/nostr-wot-sdk/blob/' + revision + '/' + sourcePath;
  // A topic contains excerpts, so resolve even same-file fragments against its source.
  const content = body.replace(/\]\((?!https?:)([^)]+)\)/g, (_,path) => '](' + new URL(path, source).href + ')');
  result.topics[topic.id] = {content, source};
}

const catalog = JSON.parse(read('docs/generated/sdk.json'));
const registry = 'lib/sdk-docs.mjs';
let inventory = readFileSync(registry, 'utf8');
for (const pkg of sdkPackages) {
  const name = pkg.slug === 'core' ? 'sdk' : pkg.slug;
  const release = JSON.parse(read('packages/' + name + '/package.json'));
  if (release.name !== pkg.name || (name === 'sdk' && release.version !== catalog.version)) {
    throw new Error('Mismatched package or recipe version for ' + pkg.name);
  }
  const key = '"name": "' + pkg.name + '",\n    "version": "';
  if (!inventory.includes(key + pkg.version + '"')) throw new Error('Unknown inventory format');
  inventory = inventory.replace(key + pkg.version + '"', key + release.version + '"');
}
writeFileSync(registry, inventory);
writeFileSync('data/docs/sdk-reference.json', JSON.stringify(result, null, 2) + '\n');
writeFileSync('data/docs/sdk-v4.json', JSON.stringify(catalog, null, 2) + '\n');
mkdirSync('public/sdk', {recursive:true});
writeFileSync('public/sdk/llms.txt', read('docs/generated/llms.txt').trimEnd() + '\n\n' + leadership + '\n');
for (const file of ['sdk.json', 'exports.json', ...catalog.tasks.map(t => t.id + '.md')]) {
  copyFileSync(resolve(sdk, 'docs/generated', file), 'public/sdk/' + file);
}
const sourceUrl = 'https://github.com/nostr-wot/nostr-wot-sdk/blob/' + revision + '/docs/agents.md';
const guide = read('docs/agents.md').replace(/\]\((?!https?:|#)([^)]+)\)/g, (_,path) => '](' + new URL(path, sourceUrl).href + ')');
writeFileSync('public/sdk/agents.md', guide);
mkdirSync('public/sdk/playground', {recursive:true});
for (const file of ['index.html', 'style.css', 'app.js']) {
  copyFileSync(resolve(sdk, 'examples/trust-feed/dist', file), 'public/sdk/playground/' + file);
}
console.log('Synced ' + manifest.length + ' references and ' + catalog.tasks.length + ' recipes from ' + revision);
