import {firstFit, SEO_LIMITS} from '@/lib/metadata-policy';
import {sdkInstall, sdkTopics} from '@/lib/sdk-docs.mjs';

export const nextTasks = ['data', 'setup', 'wot', 'signers'].map(id => {
  const topic = sdkTopics.find(item => item.id === id);
  if (!topic) throw new Error(`Missing SDK guide: ${id}`);
  return topic;
});

// Use the translated task first. Keep the full task visible even for long titles.
export function sdkTitle(task: string, owner: string) {
  return firstFit([
    `${task} | ${owner}`,
    `${task} | Nostr SDK`,
    `${task} | Nostr TypeScript SDK`,
    `${task} | ${owner} · TypeScript`,
    `${task} | ${owner} · Nostr SDK v4`,
    `${task} | ${owner} · TypeScript SDK`,
    task,
  ], ...SEO_LIMITS.title);
}

export function packageInstall(name: string) {
  if (name === '@nostr-wot/ui') return sdkInstall(name, 'nostr-wot-sdk', 'react', 'react-dom');
  return sdkInstall(name);
}
