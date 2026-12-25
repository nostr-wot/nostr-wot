---
issue: "2026-12-25"
locale: "en"
status: "prepared"
subject: "Encrypted Amber backups and CI checks in Hashtree"
preheader: "Nostr WoT versions, Amber 7.2.0, Hashtree 0.5.36 and two guides to revisit."
coverageStart: "2026-12-18T09:00:00Z"
coverageEnd: "2026-12-25T09:00:00Z"
timezone: "Europe/Zurich"
---
## Nostr WoT release check

The [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) still list Nostr WoT Extension 0.8.25, published in November. npm lists [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk) from 12 November and [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity) from 15 November. We found no new extension or SDK release from 09:00 UTC on 18 December to 09:00 UTC on 25 December.

## Amber 7.2.0 adds encrypted migration backups

[Amber 7.2.0](https://github.com/greenart7c3/Amber/releases/tag/v7.2.0) was released on 21 December. On Android and desktop, an encrypted backup can now carry connected apps and their permissions along with accounts. Android offers selective restore. Both platforms add optional notifications for automatic signing, disabled by default. Before leaving the old device behind, check the restored permissions and try a request from one connected app.

## Hashtree adds optional CI checks for merges

[Hashtree 0.5.36](https://github.com/mmalmi/hashtree/releases/tag/v0.5.36), released on 21 December, adds CLI commands for inspecting Nostr CI runs and lets maintainers require trusted CI checks before merging a pull request. If you maintain a repository this way, decide which CI results you trust before relying on the gate. It is an option maintainers can enable.

## Two guides to revisit

We shared two existing Nostr WoT guides this week. In the [WoT Playground guide](https://nostrwot.com/guides/wot-playground), start with direct follows, expand a node and inspect the paths connecting you to that profile. For receiving sats, the [Lightning Address guide](https://nostrwot.com/guides/lightning-address) walks through claiming an address with Quick Setup and adding it to your profile. Updating that profile matters if people still use an older address.
