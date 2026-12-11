---
issue: "2026-12-11"
locale: "en"
status: "prepared"
subject: "Current Nostr WoT releases and three practical guides"
preheader: "Verified release status from 4 to 11 December, plus identity, trust and NWC guidance."
coverageStart: "2026-12-04T09:00:00Z"
coverageEnd: "2026-12-11T09:00:00Z"
timezone: "Europe/Zurich"
---
## Published Nostr WoT versions remain unchanged

The exact evidence window for this issue runs from 4 December at 09:00 UTC to 11 December at 09:00 UTC. The [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) lists Nostr WoT Extension 0.8.25, updated on 11 November, and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) lists 0.8.25, updated on 12 November. Both store publications predate this window.

npm still lists [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), published on 12 November, and [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), published on 15 November. Their published changelogs match those versions. No new extension or SDK package was published during these seven days.

## Use one identity across compatible Nostr apps

Our existing [Nostr for Beginners guide](https://nostrwot.com/guides/nostr-for-beginners) explains how to create and back up an identity, connect compatible clients, choose relays, follow people and publish a first note. Its linked 2:08 tutorial shows the same identity moving between apps while the Nostr WoT extension keeps the private key and permission approvals in the browser.

The boundary matters. Clients can behave differently and relay coverage is not identical. The extension keeps signing control with the user, but it does not make every client trustworthy or guarantee that every relay will deliver the same data.

## Review what a trust score measures

The [Customizing Your Trust Settings guide](https://nostrwot.com/guides/customizing-trust) covers local, remote and hybrid graph queries, a depth of one to three hops, hop weights, path bonuses and mute rules. After changing a setting, you can test an npub and review the result in context.

This experimental score describes relationships in a follow graph. It does not prove identity, truth or safety. Remote and hybrid queries may share the public key being checked with the configured oracle.

## Give Alby Hub a dedicated NWC connection

The [Alby Hub NWC guide](https://nostrwot.com/guides/alby-hub-nwc) shows how to create a separate connection with its own permissions, budget and expiry. It maps `get_info`, `get_balance`, `pay_invoice`, `make_invoice`, `lookup_invoice` and `list_transactions` to the extension features they enable, then explains how to verify access without sending a payment.

The NWC URI is a credential and should stay private. NWC controls application access, not custody or fund recovery. If a payment result is unknown, check Hub history before trying again.
