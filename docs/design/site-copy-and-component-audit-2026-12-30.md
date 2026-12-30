# Nostr WoT website review

30 December 2026 · Base revision `ee7792e`

## What changed for readers

| Finding | Correction |
| --- | --- |
| Account creation, import and recovery instructions described earlier versions of the extension. | Updated the help center, product pages and guides to distinguish creating a new identity, restoring one, adding a derived account and connecting a signer. Matched the interface labels to the [v0.8.25 source](https://github.com/nostr-wot/nostr-wot-extension/tree/v0.8.25). |
| Some pages treated a follow path or score as a recommendation and gave conflicting answers about graph queries. | Separated public follow distance, mute evidence and the extension’s optional graph API. Updated examples and linked current material from older posts. The [extension API](https://github.com/nostr-wot/nostr-wot-extension/blob/v0.8.25/docs/wot.md) and [Oracle release](https://github.com/nostr-wot/nostr-wot-oracle/releases/tag/v0.3.1) describe separate interfaces. |
| Lightning guidance omitted who holds hosted funds and how automatic payment limits accumulate. | Explained the difference between wallet connection and custody, covered the rolling limit and added an editorial note to the wallet launch article. The scoring article now explicitly cautions against using a score to authorize a payment. |
| The directory showed conflicting project counts and blurred the difference between a listing and an integration. | The count comes from the dataset used to render the directory. Confirmed integrations have a separate section. |
| The privacy page omitted analytics and several submission paths. | Described [Ahrefs Web Analytics](https://ahrefs.com/web-analytics), optional Google Analytics and reCAPTCHA, email processing, subscriptions, TestFlight, uninstall feedback and the data visible to relays and the Oracle. |
| Contact success feedback disappeared when the form reset. Some errors and form prompts remained in English. | Success and failure messages remain available to keyboard and screen reader users. Errors preserve the entered values. Contact, newsletter and TestFlight controls use localized copy. |
| Generic search titles, repeated prompts, stale SDK examples and a wrong first-note link obscured the destination. | Added page-specific search descriptions, localized structured URLs, versioned SDK install examples and direct deck links. Guide and help previews distinguish the task from the longer explanation. |
| Large headings, code samples and tooltips caused mobile scrolling. Hidden content depended on hydration. | Allowed text and grid items to shrink, kept code scrolling local and constrained tooltips. Page content is present in server HTML. Reduced motion and keyboard focus cancel optional entrances. |

## Where to make future changes

- Use the [component guide](../../public/brand-guidelines.md) for buttons, linked field errors, page introductions, status colors and motion. The internal and external link components delegate to the same button variant and size map.
- `components/layout` holds the shared article cards, heading, byline, index and policy layout. Blog, guides and news keep their distinct tags, publication details, filters and pagination. Archive content and dates stay with each collection.
- `components/docs` owns reference sections, navigation cards and preview composition. `lib/sdk-docs.mjs` supplies package versions. Link corrections to generated reference Markdown also live in the sync script so the next import preserves them.
- Both graph canvases use `GraphOverlay`. `NodeMetrics` renders the same localized distances, paths and scores as inline text or badges. The pitch uses one slide component and keeps keyboard focus out of inactive slides.
- The newsletter archive is read from its configured runtime directory. The build no longer traces the entire working tree for that directory. The archive validation, send history and mailing workflow are unchanged.

## Coverage and limits

The review covered all seven interface languages, 78 static route definitions, 26 help tasks per language, 350 localized documentation pages and the indexed editorial and directory pages. The content set included 233 guide files, 86 blog files and 364 news files. Edits touched 96 guide files and 16 blog files across languages, including two English articles with broken citations. Historical news and sent newsletter editions were preserved. Automated checks covered the full sitemap. This review did not independently re-report each historical story or verify every external project claim.

The long-form SDK reference remains in English under translated introductions. Two guides and two blog articles currently have only English editions. The archived LABITCONF exercises and slides remain in Spanish and are labeled accordingly. Russian instructions retain English controls when that is the label shown by the audited extension release.

Before publication, the site owner should confirm the stated Google Analytics retention and sharing settings against the production account and review the privacy wording. The repository cannot establish those settings. The extension’s [source license](https://github.com/nostr-wot/nostr-wot-extension/tree/v0.8.25) and the license labels in the [Chrome listing](https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo) and [Firefox listing](https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/) should be reconciled by the store publisher. No store records were modified.

## Verification

The production build, type check, fixture parity and 408 automated tests passed. The sitemap audit checked 2,090 URLs and 2,191 images without a failure. Titles and descriptions were unique within each language. At 360 pixels, every page had a single main landmark, a single main heading and no horizontal document overflow or duplicate IDs. The crawl examined 45,494 same-origin links inside the main content. All fragment links to indexed pages resolved. The remaining destinations were 31 local assets and 133 locale-specific routes for live Nostr profiles. Live relay content was outside the crawl.

Use `npm test`, `npm run test:parity`, `npm run lint`, `npx tsc --noEmit` and `npm run build`. Against a running production build, `npm run audit:seo -- --origin http://localhost:3288 --output /tmp/nostr-wot-seo.json` checks the sitemap, canonical links, social metadata, structured data and image responses.

The local Chromium review checked every sitemap URL at 360 pixels with scripts disabled. A second pass exercised 31 routes at 375 and 1366 pixels, including manual themes opposite to the system preference, reduced motion, keyboard navigation, disclosures, pitch slides and visible keyboard feedback. Contact and TestFlight submissions used simulated responses. The review sent no email, published no events and initiated no payments. Live private data, external identity sessions and production delivery are outside this verification.

ESLint still flags 35 native image elements. Several display remote profile art, SVG logos or generated previews. Review their origins and rendering constraints individually before replacing them with optimized images.

## Product overview and Android signer follow-up

The home, Features and About pages now offer both the browser extension and the [Android signer on Zapstore](https://zapstore.dev/apps/com.nostrwot.wallet). The download page shows both options, the supported browser stores and a scannable Android link on larger screens. The signer guide covers requests on the same phone and pairing with a browser on another device. The Android overview describes identity and signing. The Lightning walkthrough covers the browser extension.

The home page presents signing, zaps and profiles as three illustrated tabs. The English main content dropped from about 1,040 initially visible words to 204. Features went from 1,088 to 175. Setup instructions, permission controls, wallet limits and API usage have direct links to the corresponding localized guides and documentation.

Use `SignerActions` and the platform destinations in `lib/downloads.ts` for installation choices. `GuideLink` supports standard rows and a compact strip. `PageHero` accepts artwork. `Tabs`, `AccordionList` and `NewsletterSection` have variants for the new layouts. The shared header provides the download action and a keyboard-accessible menu on small screens.

The follow-up production build and 412 tests passed. The browser check covered all seven locales for the eight product and information pages and the pairing guide at 320 pixels. It found no document overflow, broken internal destinations or broken fragments among 2,142 links. Interactive checks included the theme override, keyboard tab changes, mobile navigation, language selection, contact form focus and FAQ disclosures. The Zapstore QR code decoded to the supplied listing. Installation and signing on a physical Android device were outside this website review. ESLint reported 33 native image warnings.

## Animated navigation and section introductions

The home page, Features, Guides, Developers, News, About, Oracle and wide download layouts share a network through `SiteFrame`. People and connections move toward the next section as visitors scroll on larger screens. The four main introductions use distinct SVG scenes for signing a note, following a guide, building a profile view and broadcasting a news item. The common control pauses the drawings and the background together. It remembers the visitor’s choice when browser storage is available. The illustrations remain readable with reduced motion. Article and reference pages have no continuous network.

The browser and Android actions share `SignerActions`. The home page uses a fictional post to demonstrate signing, sending a zap and editing a profile. No example signs, publishes, edits a real account or spends funds. The header places the language code and theme control after Download. The guide index uses searchable topics and compact reading rows. The documentation overview links each integration once, with deeper entries available through navigation search. News shows each headline once in the initial list and preserves the archive and newsletter.

The local production build generated 2,089 pages. All 415 tests passed. Chromium checks covered the shared animation and pause preference, reduced motion, keyboard focus, example resets, guide filters, developer navigation search and news expansion. At 320 pixels with JavaScript disabled, 84 localized page checks covered 3,180 internal link occurrences and 584 distinct destinations. No broken destinations, missing fragments or horizontal overflow were found. The review used browser emulation and did not test physical devices.
