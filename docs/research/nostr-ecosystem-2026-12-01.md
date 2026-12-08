# Nostr ecosystem review, 1 December 2026

## Scope

- Evidence window: 17 November 2026 at 09:00 UTC through 1 December 2026 at 09:00 UTC, end exclusive
- Local window: 17 November at 10:00 through 1 December at 10:00, Europe/Zurich
- Cadence: eligible fortnightly Tuesday anchored 8 September 2026
- Pause state: `content/news/PAUSE` absent; no dedicated ecosystem pause control found

## Selected update

Citrine v3.3.0 through v3.3.5 was selected as one coherent operator-focused story. The series moves the Android relay's built-in Tor client to Arti, adds authentication to its local SOCKS listener, preserves the relay onion address, repairs duplicated local database rows and reduces background work. The latest stable release in the window is v3.3.5, published 27 November.

Primary evidence:

- [Citrine v3.3.0](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.0)
- [Citrine v3.3.2](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.2)
- [Citrine v3.3.5](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.5)
- [Repository metadata](https://api.github.com/repos/greenart7c3/Citrine)

## Deduplication and alternatives

The 17 November LNbits issue and its durable Nostr receipt were preserved. No retry was attempted. Open pull requests #168, #67 and #61 are unrelated to this ecosystem slot.

Nostream v3.17.0 and v3.17.1, Flotilla v1.16.0, Jumble v26.11.2, YakiHonne v6.0.7, Amber v7.0.0 pre6, Zapstore v2.0.5, Mostro v0.20.3 and Obelisk v0.2.2 were evaluated. Amber remains a prerelease. The other releases were useful but did not displace the selected Citrine series.

## Publication state

- Publication PR [#176](https://github.com/nostr-wot/nostr-wot/pull/176) merged as `14e2eaf1eeb6d1df409a835873f6886ceca41eb8`
- Exact-head CI [46615499114](https://github.com/nostr-wot/nostr-wot/actions/runs/46615499114) passed typecheck, 388 tests, workshop tests, cache parity, social lint, production build and rendered-site audits
- The article deployed in main run [46617649862](https://github.com/nostr-wot/nostr-wot/actions/runs/46617649862)
- Snapshot correction PR [#177](https://github.com/nostr-wot/nostr-wot/pull/177) merged as `b8af134738356a1fbc4a60733fa5e92f312daa95`
- Correction CI [46623212177](https://github.com/nostr-wot/nostr-wot/actions/runs/46623212177) and production deployment [46625397318](https://github.com/nostr-wot/nostr-wot/actions/runs/46625397318) passed
- English and Spanish article routes are live
- English and Spanish directory routes show v3.3.5, the 28 November public push, the 1 December check date and the new milestone
- Seven localized article editions and seven synchronized directory records are present
- The deterministic 1200 by 630 SVG was rendered and visually inspected
- Nostr remains pending because the fresh durable ledger has no receipt for `citrine-3-3-tor-and-battery`
- LinkedIn is intentionally ineligible because this is a routine third-party relay update
- The hosted sender was not manually invoked or retried
- No newsletter, email, subscriber, credential or schedule operation was performed

Runtime limits remain explicit. No APK was installed, detached signature was verified, battery consumption was measured or live relay was tested.

Last reconciled: 2026-12-01T10:37:35.810Z

## Receipt reconciliation and alternate-week checkpoint (2026-12-08T09:00:06.858Z)

The durable social ledger confirms Nostr delivery at 2026-12-01T21:00:36.877Z with receipt [nevent1qy28…ftvxzra3z](https://njump.me/nevent1qy28wumn8ghj7un9d3shjtnyv9kh2uewd9hszrthwden5te0dehhxtnvdakqqgrpa5l7qn63sktn02d4772lztxz3lr6cvxuf8g2mjc4vdtzg04ftvxzra3z). Commit [a0267dac045425abf5a069d4b39d892d492a0c91](https://github.com/nostr-wot/nostr-wot/commit/a0267dac045425abf5a069d4b39d892d492a0c91) records the receipt. No sender retry or workflow dispatch was performed. LinkedIn remains intentionally ineligible because Citrine is a third-party relay project.

8 December is the expected alternate Tuesday in the fortnightly cadence anchored 8 September. No new ecosystem research issue, directory change, article, illustration, social copy or delivery attempt was created. The next eligible ecosystem slot is 15 December 2026. Newsletter preparation and delivery systems were untouched.
