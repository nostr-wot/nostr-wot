# LNbits wallet guide social recovery evidence

Verified 17 December 2026. This is a recovery of an existing first-party guide, not an announcement of new software functionality.

## Published resource

- The live guide at https://nostrwot.com/guides/lnbits-wallet-setup returned the expected article, title and body.
- Its canonical URL is `https://nostrwot.com/guides/lnbits-wallet-setup`.
- The page exposes Article and BreadcrumbList structured data and a working Open Graph image.
- The guide explains two existing connection paths: a dedicated NWC connection with its own methods, budget and expiry, or direct access with the LNbits wallet Admin API key.
- It states the practical limits: the invoice key cannot send payments, the connection method does not determine custody, and an unknown payment result should be checked in wallet history before another attempt.
- All seven repository locales are published with translation key `lnbits-wallet-setup` and share the existing story-specific illustration.

## Own-work review

- The official https://www.youtube.com/@nostr-wot/videos page showed 21 public videos.
- The newest visible upload was the 5:51 French lesson “Nostr expliqué : votre identité au-delà d’une seule appli” at https://www.youtube.com/watch?v=0A5F7Dx-yRQ. It repeats the already covered Nostr basics lane, so it was not used to seed another post for a ledgered guide.
- The guide-media registry contains verified public IDs and keeps the two unpublished passkey lessons at null. No local render, draft or placeholder was treated as publication evidence.
- The extension's latest non-draft GitHub release is v0.8.25, published 12 November 2026. The Chrome Web Store also lists 0.8.25, while Firefox Add-ons lists 0.8.17. No cross-store release claim is made.
- The SDK's latest non-draft GitHub release is `nostr-wot-sdk@3.0.1`, and npm lists `nostr-wot-sdk` 3.0.1. No new SDK functionality is claimed in this recovery.

## Deduplication and selection

- Before this change, the social directory and durable ledger each contained the same 63 slugs. There was no `social/lnbits-wallet-setup.json` file and no `lnbits-wallet-setup` receipt.
- The 15 December NIP-82 article has a durable Nostr receipt from 2026-12-15T23:02:13.240Z and must not be retried.
- The relay-authentication, create-nostr-account, alby-hub-nwc, customizing-trust and nostr-for-beginners recoveries all have durable LinkedIn and Nostr receipts.
- The import-account guide was not selected because its public backup tutorial has already been shared through the managing-identity recovery.
- The LNbits guide was selected because it solves a separate task not covered by the Alby Hub recovery: choosing between a scoped NWC connection and the wallet-level Admin API credential.

## Channel eligibility

This is substantive educational work published and maintained by the Nostr WoT team. LinkedIn is eligible as `team-update` with a specific reason. Nostr is eligible. The copy does not describe the existing guide, extension or SDK as newly released.
