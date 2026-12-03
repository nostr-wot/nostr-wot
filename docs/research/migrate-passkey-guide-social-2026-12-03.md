# Passkey account migration guide recovery, 2026-12-03

Run at 2026-12-03T08:59:30Z.

## Outcome

Pending on scoped branch `newsroom/migrate-passkey-guide-2026-12-03`. This run prepares missing social delivery for the Nostr WoT team's existing passkey account migration guide. It does not describe the guide, extension release or SDK packages as newly released.

## Deduplication and delivery check

- `content/news/PAUSE` is absent.
- The current `data/social-posted.json` has no receipt for `migrate-passkey-account-to-nostr-wot`.
- No `social/migrate-passkey-account-to-nostr-wot.json` existed before this run.
- The most recent durable guide receipt is `understanding-wot`, with LinkedIn and Nostr URLs recorded on 2026-12-02. It is not retried.
- The latest hosted social run, 47017892725 on 2026-12-03, reported `Nothing due. No entries pending` and left the ledger unchanged. That green no-op is not counted as publication.
- Open PR #168 is a conflicted duplicate of the already merged and delivered `how-nostr-posts-travel` guide. PRs #61 and #67 are unrelated historical work. None was merged or changed.

## Verified first-party resource

- Live guide: https://nostrwot.com/guides/migrate-passkey-account-to-nostr-wot
- The live page rendered the title, 15 October 2026 publication date, four migration steps, story-specific illustration, compatibility warning and related guides on 2026-12-03.
- Repository locales: English, Spanish, Brazilian Portuguese, Russian, Italian, French and German.
- Locale source paths:
  - `content/guides/en/migrate-passkey-account-to-nostr-wot.mdx`
  - `content/guides/es/migrate-passkey-account-to-nostr-wot.mdx`
  - `content/guides/pt/migrate-passkey-account-to-nostr-wot.mdx`
  - `content/guides/ru/migrate-passkey-account-to-nostr-wot.mdx`
  - `content/guides/it/migrate-passkey-account-to-nostr-wot.mdx`
  - `content/guides/fr/migrate-passkey-account-to-nostr-wot.mdx`
  - `content/guides/de/migrate-passkey-account-to-nostr-wot.mdx`
- Featured guide illustration: `public/images/guides/passkeys/migrate-passkey-account-to-nostr-wot.svg`.
- Practical problem: a user with compatible recovery data can preserve the same Nostr public identity while adding a Nostr WoT passkey credential, instead of creating a replacement account. The guide explicitly requires checking the recovered npub and keeping original recovery access until the new route is verified.

## Own-work review

- Official channel inspected: https://www.youtube.com/@nostr-wot/videos
- The channel visibly listed 21 public videos on 2026-12-03.
- Exact public examples verified:
  - https://www.youtube.com/watch?v=0A5F7Dx-yRQ, `Nostr expliqué : votre identité au-delà d’une seule appli`, 5:51.
  - https://www.youtube.com/watch?v=N0Kg5gZs5Ak, `Create Your Nostr Seed Phrase with Real Dice`, 1:25.
  - https://www.youtube.com/watch?v=q1RiU-VqM_k, `Create a Nostr Account with a Passkey`, 1:05.
  - https://www.youtube.com/watch?v=O1rwlVWadqI, `Nostr WoT: One Identity, Wherever You Go`, 2:08.
- Videos already tied to delivered guides were rejected as duplicate recovery candidates. The identity overview video is public but is not registered to this migration lesson in `lib/guide-media.ts`, so it is not presented as migration evidence.
- Extension GitHub release v0.8.25 is public at https://github.com/nostr-wot/nostr-wot-extension/releases/tag/v0.8.25.
- Chrome Web Store listed version 0.8.25 on 2026-12-03: https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo
- Firefox Add-ons listed version 0.8.17: https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/
- Because browser channels differ, no new or universal feature-availability claim is made.
- SDK release `nostr-wot-sdk@3.0.1` and identity package `@nostr-wot/identity@1.1.0` are public. npm search metadata also returned those exact versions. Both were previously covered and are not republished as new work.

## Channel classification

LinkedIn is eligible as `team-update` because the guide documents Nostr WoT's own passkey recovery and credential-enrollment flow. Nostr is eligible. The captions state the compatibility limitation and do not imply that the October guide or prior releases are new. The hosted sender remains responsible for delivery and durable ledger updates.
