---
issue: "2026-12-04"
locale: "en"
status: "prepared"
subject: "Citrine 3.3.5 and the current Nostr WoT release status"
preheader: "Verified releases from 27 November to 4 December, plus a practical passkey migration guide."
coverageStart: "2026-11-27T09:00:00Z"
coverageEnd: "2026-12-04T09:00:00Z"
timezone: "Europe/Zurich"
---

## Published Nostr WoT versions are unchanged this week

The exact evidence window for this issue runs from 27 November at 09:00 UTC to 4 December at 09:00 UTC. The [Chrome Web Store](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) lists Nostr WoT Extension 0.8.25, updated on 11 November, and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) lists 0.8.25, updated on 12 November. Both store publications predate this window.

The npm registry lists [nostr-wot-sdk 3.0.2](https://www.npmjs.com/package/nostr-wot-sdk), published on 12 November, and [@nostr-wot/identity 1.2.0](https://www.npmjs.com/package/@nostr-wot/identity), published on 15 November. The published changelogs match those versions. No new extension or SDK package was published during this issue's seven-day window.

## Citrine 3.3.5 reduces background work

[Citrine 3.3.5](https://github.com/greenart7c3/Citrine/releases/tag/v3.3.5) was published on 27 November at 10:04 UTC. The release reduces background frequency and worker activity, keeps the Tor service running only when it is needed, and disables some background behavior when the device is in low-power mode.

The broader 3.3 series moved Citrine's embedded Tor support to Arti, added authenticated local SOCKS access and preserved existing onion addresses during migration. It also included database cleanup for duplicated events. Our [sourced Citrine review](https://nostrwot.com/news/2026-12-01/citrine-3-3-tor-and-battery) explains the sequence and its limits.

These are release-note and source findings. We did not install the APK, verify its detached signature, run a live relay migration or reproduce a battery benchmark. Users should back up Citrine data before updating and confirm that their expected relays and onion address still work afterward.

## Guide spotlight: migrate a compatible passkey account

Our existing [passkey migration guide](https://nostrwot.com/guides/migrate-passkey-account-to-nostr-wot) shows how to keep the same Nostr public identity while adding a new Nostr WoT passkey credential. Start recovery from the original passkey domain, confirm that the recovered npub matches the expected account, add the new credential, and test it before relying on it.

This process depends on a compatible PRF passkey and the original provider's recovery format. It is not a universal passkey transfer. Keep the original recovery route until the new credential has been tested successfully.
