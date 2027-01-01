---
issue: "2027-01-01"
locale: "en"
status: "prepared"
subject: "Nostr WoT SDK 4 is on npm"
preheader: "Try a local trust graph, check your v3 imports, and review new defaults in Amber."
coverageStart: "2026-12-25T09:00:00Z"
coverageEnd: "2027-01-01T09:00:00Z"
timezone: "Europe/Zurich"
---
## Try SDK 4 with a local trust graph

[nostr-wot-sdk 4.0.2](https://www.npmjs.com/package/nostr-wot-sdk/v/4.0.2) and [@nostr-wot/ui 3.1.0](https://www.npmjs.com/package/@nostr-wot/ui/v/3.1.0) shipped on December 30. With Node.js 24, run `npx -y nostr-wot-sdk@4.0.2 demo --json`. After the package downloads, the example uses a synthetic graph and needs no relay or signer. Alice follows Bob, Bob follows Carol, and the result is two hops.

If you use v3, start with the [migration guide](https://github.com/nostr-wot/nostr-wot-sdk/blob/8def1e7aa2683f6e29c79575ddc3bacfe893b698/docs/package-migration.md). The v4 app client starts at `createClient`. To keep the standalone `WoT` class, import it from `@nostr-wot/wot` and add that package as a direct dependency. Choose your local graph or hosted Oracle explicitly and handle an unavailable lookup separately from a search that found no path within your limit.

The [release notes](https://github.com/nostr-wot/nostr-wot-sdk/releases/tag/nostr-wot-sdk%404.0.2) also cover a read-only MCP server for SDK recipes, profiles and trust distances. UI 3.1.0 adds optional guided sign-in with a temporary signer, backup confirmation and profile setup.

## Browser extension

The [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) still list extension 0.8.25, published in November. The SDK releases do not change the browser extension.

## Amber and Citrine

[Amber 7.3.0](https://github.com/greenart7c3/Amber/releases/tag/v7.3.0), released December 28, makes manual approval the Android default for newly set-up accounts. Requested permissions start unchecked on bunker connection and login screens. If you are connecting an app, review each requested permission before approving.

[Citrine 3.4.2](https://github.com/greenart7c3/Citrine/releases/tag/v3.4.2), released December 29, lets Android users enter several npubs at once or import a follow or curation list in Access Control. Check the imported entries before relying on that list to decide who can use the relay.
