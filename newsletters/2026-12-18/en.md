---
issue: "2026-12-18"
locale: "en"
status: "prepared"
subject: "Amber 7, NIP-82 and an LNbits wallet guide"
preheader: "Verified releases and practical Nostr changes from 11 to 18 December."
coverageStart: "2026-12-11T09:00:00Z"
coverageEnd: "2026-12-18T09:00:00Z"
timezone: "Europe/Zurich"
---
## Nostr WoT releases remain unchanged

The exact evidence window for this issue runs from 11 December at 09:00 UTC to 18 December at 09:00 UTC. The [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) both list Nostr WoT Extension 0.8.25, updated on 12 November. npm lists [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), published on 12 November, and [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), published on 15 November. No new extension or SDK package was published during this window.

## Amber 7 expands signing beyond Android

Amber published [7.0.0](https://github.com/greenart7c3/Amber/releases/tag/v7.0.0) on 14 December, followed by [7.0.1](https://github.com/greenart7c3/Amber/releases/tag/v7.0.1) later that day. The release adds signer applications for Windows, macOS and Linux, plus a command line client. Desktop requests can use public relays, a local WebSocket relay or a local NIP-5F socket. Android also gains a bunker proxy path and tighter request checks.

Operators should prefer 7.0.1 because it fixes a false Android crash report caused when a phone maker stops the connectivity service. The review confirmed public release records and source tags. It did not install or execute the packages, so a new deployment should verify the downloaded artifact and test approvals with a disposable identity first.

## NIP-82 defines software release events

[NIP-82](https://github.com/nostr-protocol/nips/blob/8efedb126340e6e04fe23f79ce733ad525e3e9dc/82.md) was merged on 13 December as a draft, optional specification. It separates applications, releases, downloadable assets, curated sets, certificate proofs and catalog relays into different event kinds. Assets can carry a SHA-256 hash, version, MIME type and supported platforms, which gives compatible clients structured data for checking downloads.

The specification makes release evidence queryable over relays. It does not prove that an artifact is safe or trusted, and its merge does not mean that stores or clients already support it.

## Connect LNbits with bounded credentials

The existing [Connect LNbits to Nostr WoT guide](https://nostrwot.com/guides/lnbits-wallet-setup) was shared this week. It compares a dedicated NWC connection with direct LNbits Admin API access. NWC can use separate permissions, a spending limit and an expiry. Direct API access needs the wallet's Admin API key, which can spend from that wallet.

The guide explains how to check balance, invoices and payment history after setup. Pairing URLs and API keys are credentials and must stay private. If a payment result is unknown, check LNbits history before trying again.
