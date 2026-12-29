# Nostr ecosystem review, 29 December 2026

The evidence window is 2026-12-15T09:00:00Z through 2026-12-29T09:00:00Z, end exclusive. Reviewed 8b69596f62c8cbf4ed1deef797254ab746adf3a7 and the current editorial handoff. There was no applicable pause or unfinished issue. The prior Amber receipt is in the existing ledger.

## Discovery

Airhop is newly indexed. Its mobile project began before this review window. [CLI v1.0.1](https://github.com/areebahmeddd/airhop-cli/releases/tag/v1.0.1) was published at 2026-12-21T11:27:38Z from [59b5a78](https://github.com/areebahmeddd/airhop-cli/commit/59b5a785fe86ce0714519d13aae1176987f621a2). GitHub lists Linux x64 and arm64 executables and Debian packages with checksums. Its tagged README and architecture document the Bluetooth mesh, BlueZ requirements and the distinct gateway and bridge roles. [Airhop app v1.0.12](https://github.com/areebahmeddd/airhop/releases/tag/v1.0.12) is a separate release with an Android APK. Areeb Ahmed is credited as creator on the strength of his first-person account and personal site.

## Other evidence

- Nostream 3.19.0. Structured stable release verifies additional NIP-86 moderation methods. Recent coverage already explains NIP-86 and earlier Nostream moderation; retain this as a separate release key. https://github.com/cameri/nostream/releases/tag/nostream%403.19.0
- Amber v7.2.0 and v7.3.0. Stable assets verified. Kept the issue focused on a distinct discovery after the prior Amber 7 issue. https://github.com/greenart7c3/Amber/releases/tag/v7.3.0 https://github.com/greenart7c3/Amber/releases/tag/v7.2.0
- Citrine v3.4.2. Published APKs and release notes document static-client and expiry fixes. The mesh-node release was the clearer discovery story. https://github.com/greenart7c3/Citrine/releases/tag/v3.4.2
- Nostrcheck Server v0.7.1. Maintainer reports a potential disclosure of server secrets in 0.7.0. Release guidance advises operators of public 0.7.0 servers to upgrade and rotate affected secrets. Evidence documents vulnerability and mitigation, not a confirmed incident. No exploit testing or probing performed. https://github.com/quentintaranpino/nostrcheck-server/releases/tag/v0.7.1
- Amethyst v1.23.0-personal2. The structured GitHub release is explicitly a prerelease. https://github.com/vitorpamplona/amethyst/releases/tag/v1.23.0-personal2
- Obelisk v0.4.0, nak v0.23.0 and Mostro v0.20.5. GitHub release records reviewed. Airhop was selected for concrete Linux distribution and distinct reader utility. https://github.com/obelisk-app/obelisk/releases/tag/v0.4.0 https://github.com/fiatjaf/nak/releases/tag/v0.23.0 https://github.com/MostroP2P/mostro/releases/tag/v0.20.5

The accompanying JSON records source URLs, release timestamps, checked distribution channels and deduplication keys. The original SVG was rendered to a 1200 × 630 PNG for visual inspection. Product hardware operation was not tested. Hosted checks and deployment are tracked for the exact committed tree. The article supplies Nostr copy only; LinkedIn is intentionally ineligible.