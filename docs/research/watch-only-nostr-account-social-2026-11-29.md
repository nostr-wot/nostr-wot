# Watch-Only guide recovery, 2026-11-29

Run at 2026-11-29T08:59:24Z.

## Outcome

Pending on scoped branch `newsroom/watch-only-guide-2026-11-29`. This run prepares missing social delivery for the Nostr WoT team's existing Watch-Only guide. It does not describe the capability as newly released.

## Deduplication and delivery check

- `content/news/PAUSE` is absent.
- The fresh `data/social-posted.json` ledger at blob `90fb467907e1b756bb22dc88859f286a75c57588` contains no `watch-only-nostr-account` receipt.
- No `social/watch-only-nostr-account.json` existed before this run.
- The earlier LABITCONF, deck, change-language, create-extension-theme, backend-authentication, how-nostr-posts-travel, removing-accounts, managing-identity and zapping-auto-approve reservations now have durable receipts. None was retried.
- Open PR #168 is a conflicted duplicate of the already published `how-nostr-posts-travel` guide. PRs #61 and #67 are unrelated historical product work. None was merged.

## Verified first-party resource

- Live guide: https://nostrwot.com/guides/watch-only-nostr-account
- All seven repository locales exist: English, Spanish, Brazilian Portuguese, Russian, Italian, French and German.
- The live page rendered the English title, setup steps, limitations, canonical route, illustration and related guides.
- The current extension repository documents Watch-Only as a supported account method and defines it as a public-key account with no signing access:
  - https://github.com/nostr-wot/nostr-wot-extension/blob/main/README.md
  - https://github.com/nostr-wot/nostr-wot-extension/blob/main/src/domain/accounts/creation.ts
  - https://github.com/nostr-wot/nostr-wot-extension/blob/main/src/public/locales/en.json
- Practical problem: a reader can inspect a public profile and trust network without importing an nsec, recovery phrase or other signing material. The guide states that Watch-Only cannot sign events, publish posts or approve signing requests.

## Candidates evaluated

1. **Watch-Only guide, selected.** Live in seven locales, source-aligned, useful, unshared and eligible for LinkedIn as the team's own educational work.
2. **How to Create a Nostr Account tutorial, rejected as duplicate.** The exact public video at https://www.youtube.com/watch?v=pUBd2rgmhNc was verified on the official Nostr WoT channel with title `How to Create a Nostr Account with Nostr WoT` and duration 1:59, but the `getting-started` social entry already used this tutorial and has durable LinkedIn and Nostr receipts.
3. **Extension 0.8.25, rejected for this run.** The source manifest and changelog show 0.8.25, but channel-specific public store availability was not independently established. Its two maintenance changes do not justify calling it a new platform release here.
4. **Post-quantum key guides, rejected for recovery.** They have no social receipt, but current extension navigation has changed since the guides were written. Sharing them without a content update would risk giving stale instructions.

## Channel classification

LinkedIn is eligible as `team-update` because this is Nostr WoT's own substantive seven-language guide. Nostr is eligible. No external ecosystem item is being labeled as platform work. The hosted sender remains responsible for delivery and ledger updates.
