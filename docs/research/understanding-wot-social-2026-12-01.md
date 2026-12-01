# Understanding Web of Trust guide recovery, 2026-12-01

Run at 2026-12-01T09:06:26Z.

## Outcome

Pending on scoped branch `newsroom/understanding-wot-guide-2026-12-01`. This run prepares missing social delivery for the Nostr WoT team's existing Understanding the Web of Trust guide. It does not describe the guide or feature as newly released.

## Deduplication and delivery check

- `content/news/PAUSE` is absent.
- The current `data/social-posted.json` contains durable receipts for all 53 existing social entries and no `understanding-wot` entry.
- No `social/understanding-wot.json` existed before this run.
- The prior `watch-only-nostr-account` reservation is resolved by durable LinkedIn and Nostr receipts recorded at 2026-11-29T11:55:00.475Z. It was not retried.
- Open PR #168 is a conflicted duplicate of the already merged and published `how-nostr-posts-travel` guide. PRs #61 and #67 are unrelated historical work. None was merged or changed.

## Verified first-party resource

- Live guide: https://nostrwot.com/guides/understanding-wot
- Repository locales: English, Spanish, Brazilian Portuguese, Russian, Italian, French and German.
- Locale source paths:
  - `content/guides/en/understanding-wot.mdx`
  - `content/guides/es/entendiendo-web-of-trust.mdx`
  - `content/guides/pt/entendendo-web-of-trust.mdx`
  - `content/guides/ru/ponimanie-web-of-trust.mdx`
  - `content/guides/it/comprendere-web-of-trust.mdx`
  - `content/guides/fr/comprendre-web-of-trust.mdx`
  - `content/guides/de/web-of-trust-verstehen.mdx`
- The live English page rendered its title, date, hop explanation, path-count explanation, screenshot and related-guide links.
- Current extension source describes Web of Trust as optional, experimental and disabled by default:
  - https://github.com/nostr-wot/nostr-wot-extension
- Practical problem: the guide helps a reader interpret how an unfamiliar public key is connected to their own follow graph without treating a hop count or score as universal reputation, verified identity, truth or safety.

## Own-work and channel review

- The official https://www.youtube.com/@nostr-wot channel and exact public video https://www.youtube.com/watch?v=2-oTsMLWEd8 were inspected. The video loaded under the title `How to Export and Re-Import Your Nostr Keys`, on the official Nostr WoT channel, with duration 1:19 and a public description.
- That export and re-import tutorial was rejected as a duplicate recovery candidate because `managing-identity` already used it and has durable LinkedIn and Nostr receipts.
- The Import a Nostr Account guide was also rejected for this run because its registered video is the same already shared export and re-import tutorial.
- Extension GitHub release v0.8.25 is public at https://github.com/nostr-wot/nostr-wot-extension/releases/tag/v0.8.25, but store-channel availability was not independently established. No release or new-functionality claim is made.
- The stable SDK update previously covered by the newsroom was not republished.

## Channel classification

LinkedIn is eligible as `team-update` because this is Nostr WoT's own substantive guide to its optional Web of Trust feature. Nostr is eligible. The captions state the experimental limitation and avoid treating scores as proof. The hosted sender remains responsible for delivery and durable ledger updates.
