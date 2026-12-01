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

- Seven localized article editions prepared
- All seven localized Citrine directory records synchronized to preserve repository parity
- Deterministic 1200 by 630 SVG rendered and visually inspected
- Nostr copy prepared for the hosted sender after live verification
- LinkedIn intentionally omitted because this is a routine third-party relay update
- Hosted checks, merge, deployment and live verification pending
- No sender, newsletter, email, subscriber, credential or schedule operation performed

Runtime limits remain explicit. No APK was installed, detached signature was verified, battery consumption was measured or live relay was tested.
