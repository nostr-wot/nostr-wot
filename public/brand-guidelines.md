# Nostr WoT: brand and interface guidelines for agents

Use this guide when writing copy, changing website UI, creating illustrations or producing branded assets. It describes the website's existing implementation and the product focus set by its owner: signer and wallet interoperability, easy onboarding, and user control across compatible apps and devices. It does not approve a redesign or certify product availability.

## Start here

1. Read `AGENTS.md` and the nearest instructions for the files you will change.
2. Search the existing components and the closest page before adding markup or behavior. Use `rg --files components` and `rg -n 'ComponentName' app components`.
3. Reuse the existing component, token, translation key, asset and route helper where they fit. Extend a shared component when there is a real gap; do not create a parallel design system.
4. Keep product facts separate from positioning. Verify platform, release channel and compatibility before claiming a capability is available.
5. Inspect the final light/dark, mobile/desktop, keyboard and expanded/collapsed states. Preserve existing content and working interactions.

The implementation map below uses repository-relative paths in [nostr-wot/nostr-wot](https://github.com/nostr-wot/nostr-wot). Source code defines current behavior; an inconsistency is not permission to copy it into new work. The dated audit in `docs/design/brand-audit-2026-11-02.md` records findings and correction status separately from these durable guidelines.

## Brand, audience and language

- Public name: **Nostr WoT**, preserving capitalization. Use **Nostr Web of Trust** when expanding the name. Nostr is the ecosystem; Nostr WoT is this project.
- Present the browser extension and the Android signer together. Reuse `SignerActions` for direct installation choices, `/download` for the platform overview and `ANDROID_SIGNER_URL` in `lib/downloads.ts` for Zapstore. Describe Lightning features in the context of the wallet and version that supports them.
- Give each overview topic a short outcome and a next step. Link to the appropriate translated guide with `guideHref` or `GuideLink`. Keep protocol details, setup steps and worked examples in the documentation or guides.
- People using Nostr need understandable onboarding, identity management, signing and payments. Developers need reusable integration tools and clear compatibility boundaries. Oracle operators need accurate deployment and query documentation.
- Use direct action labels: “Create account”, “Connect wallet”, “Review request”, “Manage permissions”. Localize UI strings through `messages/<locale>/*.json` rather than pasting these English examples into JSX.
- Distinguish identity, signer, wallet and app. A signature is not a payment; a connection is not unlimited permission; a remote signer connection is not a copy of the private key.
- Describe supported clients as **compatible apps**. Check platform and pairing requirements before describing a phone-to-device flow. Do not reuse generated concept art as evidence of shipped UI, iOS support or background operation.
- Describe experimental cryptography as experimental and specify its scope. Avoid promises of permanent security or compatibility with every client.
- Social distance is a graph measurement. Do not introduce new claims that a distant account is malicious or that proximity certifies a person. The owner approved descriptive integration and social-distance wording. Use “Nostr WoT integration” and explicit hop counts; do not reintroduce verification labels.
- Use plain language, preserve technical accuracy, and avoid em dashes and invented personal experience in new editorial copy.

**Copy pattern:** “Connect a compatible wallet to send Lightning payments.” Explain a protocol name in developer documentation or a relevant technical detail, rather than making it the first thing a new user must understand.

**Sources:** `messages/en/home.json`, `messages/en/features.json`, `messages/en/about.json`, `public/llms.txt`, the sibling extension/SDK documentation, and the owner's product direction. These sources have known copy drift; they are not interchangeable release guarantees.

## Logo and identity assets

| Use | Existing source | Rule |
| --- | --- | --- |
| Website logo | `components/icons/Logo.tsx` → `LogoIcon` | Reuse the connected-node SVG. Default size is 26×26, viewBox 48×48, default class is `text-primary dark:text-indigo-300 shrink-0`. |
| Header/footer lockup | `components/layout/Header.tsx`, `components/layout/Footer.tsx` | `BrandLockup` in `components/icons/BrandLockup.tsx`, 26px high, theme-aware SVG assets containing the symbol beside outlined Inter Semibold lettering. |
| Animated logo | `components/icons/AnimatedWotLogo.tsx` | Reuse the existing animation where appropriate; review reduced-motion behavior. |
| App icon | `app/icon.svg`, `app/icon.png`, `public/icon-192.png`, `public/icon-512.png` | Use existing assets. Check vector/raster consistency before exporting; do not trace or regenerate the logo with an image model. |
| Social preview mark | `components/icons/SocialLogo.tsx`, `lib/social-image.tsx` | Use the existing renderer and original geometry. |
| Nostr ecosystem symbol | `NostrLogo` in `components/icons/Logo.tsx` | Keep its meaning separate from the Nostr WoT product mark. |
| Partner marks | `public/brand/` | Preserve provided geometry and colors; use the appropriate light/dark asset. |

`className` on `LogoIcon` replaces its default class string. Include `text-primary dark:text-indigo-300 shrink-0` yourself when customizing size. The component does not accept arbitrary SVG props; wrap it when adding decorative accessibility semantics.

```tsx
import { Link } from '@/i18n/routing';
import { BrandLockup } from '@/components/icons/BrandLockup';

<Link href="/" className="flex items-center gap-2 font-semibold text-xl text-gray-900 dark:text-white hover:no-underline">
  <BrandLockup />
</Link>
```

The canonical downloadable lockups live in `public/brand/nostr-wot/lockup-light.svg` and `lockup-dark.svg`; matching standalone symbols are `symbol-light.svg` and `symbol-dark.svg`. They contain paths, not SVG text or an external font reference. Inter Semibold at optical size 20 supplies the wordmark; this is a fixed brand asset, while page copy still uses the system font. Regenerate using `scripts/brand/export-wordmark.py` with the official Inter variable TTF. Keep the adjacent Inter OFL license with distributed assets. Do not export Apple system fonts or replace the outlined wordmark with live text.

Use brand indigo #6366F1 with neutral lettering on light backgrounds. On dark backgrounds, the symbol uses light purple #A5B4FC and the lettering is white #FFFFFF. On light backgrounds, the lettering is near-black #111827. Integration badges keep the same purple symbol and neutral lettering; never apply status green, yellow or red to the product mark. Keep clear space of at least half the symbol height around the lockup. Minimum display height: 26px for the lockup and 24px for a standalone symbol. Preserve proportions and do not crop the mark. `BrandLockup` defaults to the page theme; `tone="light"` and `tone="dark"` are for explicitly colored preview surfaces.

Do not substitute the egg concept, generated poster typography or a newly drawn node arrangement for these assets. Those earlier creative explorations are not the website's identity system.

## Colors: distinguish brand tokens from effective control styles

The token source is `app/globals.css` (`@theme`). Read the entire file: later rules intentionally override some early definitions.

| Token | Value | Existing use |
| --- | --- | --- |
| `primary` | `#6366F1` | Product mark, accents, borders, decorative fills. |
| Dark-background logo | `#A5B4FC` | Symbol only on dark surfaces; white wordmark. Not a primary button fill. |
| `primary-dark` | `#4F46E5` | Darker indigo, including active tab text on light surfaces. |
| `nostr` | `#8B5CF6` | Nostr accent. |
| `trust-green` | `#22C55E` | Existing success/trust visualization color. |
| `trust-yellow` | `#EAB308` | Existing warning/distance visualization color. |
| `trust-red` | `#EF4444` | Existing error/distance visualization color. |

**Actual primary buttons:** final `.btn-primary` rules use `#4F46E5`, hover `#4338CA`, with white text. Do not rebuild a primary button using only `bg-primary`; it would bypass the current button treatment. The media kit documents this approved distinction between brand indigo and action indigo.

**Surfaces:** root body uses `bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100`. Shared cards use white/gray-800; directory and article sidebar surfaces use white/gray-900. These are contextual patterns, not evidence that every card must have the same background.

**Text:** ordinary secondary text commonly uses `text-gray-600 dark:text-gray-400`. Small colored text needs a contrast check on its actual surface. `Tabs` already uses `text-primary-dark dark:text-indigo-300` for this reason. Green/yellow/red badge variants are not blanket approval for small text or white text on saturated backgrounds.

**Focus:** reuse `focusRing` for non-field controls and `iconButton` for the existing 36px icon-control treatment. Fields use primary rings; `.btn` uses an indigo outline. These treatments currently differ; do not introduce a fourth custom focus style.

## Typography, space and layout

| Role | Existing pattern | Example |
| --- | --- | --- |
| UI/body font | System sans stack in `--font-sans` | `app/globals.css`; no new marketing font needed. |
| Code | `--font-mono`, Fira Code/Consolas/Monaco fallback stack | `CodeBlock`, `InlineCode`, `TerminalBlock`. A named fallback is not proof that a font is bundled. |
| Page heading | `text-4xl md:text-5xl font-bold` | Media kit hero; other heroes can have intentionally larger scales. |
| Section heading | `text-3xl md:text-4xl font-bold tracking-tight text-balance` | `SectionHeader`. |
| Card heading | `text-xl font-bold mb-3` | `FeatureCard`. |
| Main section width | `max-w-6xl mx-auto px-6` | `Section`, Header, Footer. |
| Reading layout | `max-w-5xl`, sidebar at `lg`, 2:1 featured image | `ArticleLayout`. |
| Section rhythm | `sm=py-9 md:py-12`, `md=py-12 md:py-16`, `lg=py-14 md:py-20` | `Section`; default `lg`. |
| Card padding | `none`, `sm=p-4`, `md=p-6`, `lg=p-8` | `Card`; default `md`. |
| Corners | `rounded-lg` controls, `rounded-xl` Card, `rounded-2xl` FeatureCard/directory | Choose by component family. |

Use the existing scale rather than arbitrary pixel values for ordinary layouts. Keep special geometry in diagrams and illustrations where it is necessary. Do not flatten the article, docs, marketing and interactive-tool layouts into a single template.

## Components: selection and actual API

Import shared controls from `@/components/ui` and icons from `@/components/icons`.

| Need | Component/API | Notes |
| --- | --- | --- |
| Action | `Button`, `variant="primary\|secondary\|outline\|ghost\|white\|white-outline"`, `size="sm\|md\|lg"` | Use `type="button"` for non-submit actions. No built-in `loading` prop. |
| Internal CTA | `LinkButton`, `href` | Locale-aware. Also supports `white` and `white-outline`. |
| External CTA | `ExternalLinkButton`, `href` | Opens a new tab with `noopener noreferrer`; also has white variants. |
| Page introduction | `PageHero`, `title`, `subtitle`, `variant="standard\|compact\|showcase\|chapter\|directory\|inset"`, `align="left\|center"`, optional `artwork` | The subtitle accepts text and inline links. Pass an optional action or credit as children. |
| General surface | `Card`, `variant="default\|interactive\|gradient"`, `padding`, `gradient` | Interactive appearance does not create link/button semantics. |
| Feature summary | `FeatureCard`, `icon`, `title`, `description`, optional `iconBg` | Larger rounded surface used in the media kit. |
| Status | `Badge`, `variant="primary\|success\|warning\|error\|neutral"`, `size` | Include text; check contrast. |
| Field | `Input` / `TextArea`, `label`, `error`, `hint`, native field props | Pass a unique `id` for repeated names. The shared field connects its label and feedback automatically. |
| Tabs | `Tabs`, `items: {id,label,icon?,content}[]`, `label`, `variant="underline\|segmented"` | Nonempty list, arrow/Home/End navigation; inactive panels stay in HTML. |
| Disclosure | `AccordionList`, `items: {question,answer,richAnswer?}[]`, `variant="cards\|rows"` | Native details/summary. Use plain text unless the HTML source is trusted. |
| Dialog | `Modal`, `open`, `onClose`, `title`, `closeLabel`, `size="lg\|xl"` | Escape, outside click, focus trap, focus restoration, scroll lock. |
| Tooltip | `Tooltip`, `label`, `trigger="self\|child"`, `announce` | Use `child` for an already focusable link or button. Use `align="start"` or `align="end"` near card edges. |
| Code sample | `CodeBlock`, `code`, `language`, `showCopy`, `showLineNumbers` | Reuse instead of duplicating syntax/copy UI. |
| Breadcrumbs | `Breadcrumbs`, `items`, `label` | Shared by article and documentation layouts. |

### Cards: select by purpose

| Pattern | Use | Composition and behavior |
| --- | --- | --- |
| `Card` default | Settings summary, grouped facts, explanation | A short heading, supporting text and optional explicit action. Default padding 24px; compact 16px; spacious 32px. A div is not a click target. |
| `Card` interactive | Destination or next step | Include an actual link/button with visible focus. Hover styling alone never creates navigation. Avoid nesting actions inside a whole-card link. |
| `FeatureCard` | Product capability in a marketing grid | One decorative icon, short title, concise description. Built-in 32px padding, 16px corners and 56px icon container. Its visual hover is not an action. |
| `Card` gradient | Introduction or selected callout | Use subtle purple for brand emphasis. Keep ordinary content neutral; do not use a gradient on every card or imply a semantic state from hue alone. |

Keep one purpose per card. Align padding within a row; use 24px grid gaps and stack on small screens. Let long translations wrap instead of clipping or fixing content heights. Put the most important information before optional detail. Preserve shared family differences rather than forcing all cards into the same corner radius.

The media kit's `components/brand/BrandPatterns.tsx` provides live default, interactive, feature and gradient examples, composed from production components. Use these as a starting point and retain real link/button semantics.

### Forms, feedback and composition

- One primary action per decision. Use outline/secondary actions for supporting choices and text links for navigation. A disabled or pending action needs a clear label and a reason where the context does not explain it. Preserve context and prevent duplicate submission.
- Status badges state a fact, such as “Connected” or “No connection”. Use text plus color; do not imply certification. The shared status variants pair tinted backgrounds with dark text in light mode and light text in dark mode.
- Keep labels above fields. Provide expected-format guidance before an error, specific recovery guidance after one, and native ARIA links between the field and help/error. The kit's examples are explicitly read-only demonstrations, not a submission form.
- Empty states explain what is absent and provide a relevant next step. Error states preserve entered data; loading states communicate progress without clearing the context.
- Disclosures hold optional details, never the only copy of essential instructions. Verify expanded and collapsed states and keyboard operation with `AccordionList`. Dialogs use the existing Modal focus/escape behavior.
- Check both themes, visible keyboard focus, hover, disabled and pending behavior. No essential action may depend on hover. Keep dense controls at 8px corners, standard cards at 12px, feature cards at 16px, and marketing sections within `max-w-6xl px-6`.

### Compose a marketing section

Use the shared introduction and action pair. On the home page, `PageHero variant="showcase" network="home"` keeps the center clear for the two-line title and `SignerActions centered`. Keep the pairing guide visible. `SignerDemo` shows the post request, the user's approval and the returning signature automatically. Keep all three steps readable together, including when animation is paused or disabled. The illustration must never connect to a signer, handle keys or publish a post.

```tsx
import { getTranslations } from 'next-intl/server';
import { PageHero } from '@/components/ui';
import { SignerActions } from '@/components/features/SignerActions';
import { NetworkHub } from '@/components/illustrations/NetworkHub';

export async function ProductIntro() {
  const t = await getTranslations('features.hero');
  return (
    <PageHero align="left" title={t('title')} subtitle={t('description')} network="hub" artwork={<NetworkHub />}>
      <SignerActions />
    </PageHero>
  );
}
```

`Section background="white"` currently adds no background class; it inherits its surrounding surface. For actual white, choose the appropriate wrapper/class intentionally rather than assuming the prop paints one. `Section background="dark"` sets a background but not contrasting text; supply readable text colors.

### Actions and links

```tsx
// Within a client component; onApprove, pending, actionLabel and siteUrl come from its props/state.
<Button type="button" onClick={onApprove} disabled={pending} aria-busy={pending}>
  {actionLabel}
</Button>
<LinkButton href="/docs" variant="outline">{docsLabel}</LinkButton>
<ExternalLinkButton href={siteUrl} variant="secondary">{visitLabel}</ExternalLinkButton>
```

Button, LinkButton and ExternalLinkButton share the variant map in `components/ui/Button.tsx` and the `.btn`, `.btn-sm` and `.btn-lg` rules in the global stylesheet. Choose the element by behavior. Use a button for an action, a locale-aware link for internal navigation and an external link for a destination that opens in a new tab. `Button as="link"` also accepts the same sizes and colors.

### Custom icon control with the existing focus treatment

```tsx
import { focusRing, iconButton } from '@/components/ui';
import { CloseIcon } from '@/components/icons';

<button type="button" onClick={onClose} aria-label={closeLabel} className={`${iconButton} ${focusRing}`}>
  <span aria-hidden="true"><CloseIcon className="size-4" /></span>
</button>
```

### Labels and feedback

`Input` and `TextArea` use `Field` to connect the visible label, hint and error. The error replaces the hint, sets `aria-invalid` and is announced as an alert. The control keeps any additional IDs supplied in `aria-describedby`. Set an explicit ID for repeated field names or a label outside the component.

```tsx
import { Input } from '@/components/ui';

<Input id="contact-email" name="email" type="email" label={emailLabel}
  required hint={emailHint} error={emailError} />
```

### Page-specific patterns

- Use `components/layout/ArticleCard` through the blog, guide and news adapters. Choose `standard` or `featured` and supply the collection’s dates, tags and byline. On reading pages, use `ArticleHeading` with `ArticleByline` or the publication details from `NewsMeta`. `ArticleIndex` handles blog and guide filtering and empty states. Use `GuideDirectory` with `ArticleRow` for grouped guide results. Assign each new guide a topic by translation key in `lib/guide-sections.ts`. News retains its archive and pagination.
- Use `PolicyLayout` for the localized policy heading, contents navigation and structured data. Keep each policy’s sections in its page.
- Use `DocLinkCard` with the `action` variant for common tasks and `row` for tool descriptions. Share the same destinations with navigation search via `components/docs/tasks.ts`. Use `Endpoint` and `ConfigurationTable` in the docs. Use `CodeBlock` for code and `TerminalBlock` for commands. The common header handles localized clipboard feedback.
- The graph canvases share `GraphOverlay`. Use `NodeMetrics` with `badges` for detail views or `inline` for a tooltip.

## Icons, illustrations and photography

Search `components/icons/index.ts` first. Existing families include UI, browser, social, feature, animated and pitch icons. Preserve recognizable third-party logos. Decorative icons belong in an `aria-hidden` wrapper; an icon-only control needs a localized accessible name.

The approved illustrated-page direction is **tactile indigo enamel objects, pale lavender backgrounds, fine orbit lines, restrained mint and coral accents**. Follow `docs/design/illustrated-page-images.md`, `illustration-manifest.json` and `illustration-prompts.json`. Keep generated art free of text and logos; compose localized text and original brand vectors through the website renderer.

- Reuse `lib/social-art.ts` route/guide mappings and aliases before adding another asset.
- Page assets are 1600×900 WebP; social-renderer assets use JPEG. Use `scripts/export-page-illustrations.mjs` for that workflow.
- Use `lib/social-image.tsx` and `lib/metadata-policy.ts` for previews. Do not bake English headlines into art shared across locales.
- Preserve actual product screenshots and explanatory diagrams. Illustration must not impersonate a current product screenshot.
- Existing vector art (`HeroAnimation`, `WotGraphIllustration`, `PqcIllustrations`, pitch illustrations) serves explanatory roles. It is not automatically inconsistent with the tactile page art.

## Theme, interaction and motion

`SiteFrame` loads one decorative `PeopleNetwork` across the home, features, guides, developer, news, about, oracle and download pages. Reuse `NetworkHub` for an illustrated introduction on these routes. `data-network` anchors locate the web within the page. Give it clear space around localized text, reserve the gutters for wide download layouts and keep reading pages free of continuous motion. Respect the pause preference and reduced motion. Keep content and navigation available without the canvas or JavaScript.

Generate News covers with `node scripts/generate-news-illustration.mjs <english-slug>`. The text-free scenes in `components/illustrations/news` reuse the network portraits. Keep the main subject in the central 4:3 crop for thumbnails and place the localized headline in HTML. Check both sizes when adding a scene. Match the `StoryCover` slug across the listing and article to keep the chosen illustration in view during navigation.

Use `PageHero variant="chapter"` for Features and News. Use `variant="directory"` on Guides to keep the artwork beside the heading on small screens. The developer introduction uses `variant="inset"` inside the docs layout. Compose the artwork from `components/illustrations/chapters` with the shared 480 × 260 viewBox. The signing request, trail, code preview and broadcast each tell a different story. Restrict looping animation to `prefers-reduced-motion: no-preference` and preserve a fully readable static drawing. The frame controls playback of every scene with `data-motion`. Mark independent SVG groups with `data-layer="near"` or `data-layer="far"` for subtle pointer movement. Leave the anchor itself still. The network moves to the margins when the artwork leaves view. Use `data-network-idle` only to suspend offscreen decoration.

Keep the desktop navigation in reading order with Download followed by the language code and theme control. The language selector uses a labelled native select. On small screens keep preferences in the menu and Download directly accessible.

Theme state belongs to `ThemeProvider` and `ThemeToggle`. Use `dark:` variants tied to the root class. Test manual light with a dark OS and manual dark with a light OS, not only matching system themes. Labs defaults to dark when no manual preference exists; preserve that behavior unless changing the Labs product itself.

Keep essential information visible in server HTML. `PageTransition` and `app/motion.css` coordinate route changes, the header marker and page illustrations. Use the localized `Link` from `i18n/routing.ts` to mark navigations with the `navigate` transition type. Preserve persistent layouts across routes. Search and same-page URL updates should remain immediate.

Use `data-reveal` on a section or `data-stagger` on a list for a one-time entrance below the fold. `ScrollReveal` and `StaggerContainer` share that behavior. `AnimatedCounter` renders its final value on the server. Use `.animated-disclosure` for disclosures and `Tabs` for panels that preserve their state. Respect the saved pause and reduced motion with `motionAllowed` and `onMotionChange` from `components/ui/motion.ts`. Cancel entrances on keyboard focus.

Verify actual focus treatment, hover, active/selected, disabled, pending, empty, error and success states relevant to the control. Never rely only on color. A `Card` styled as interactive is still a div; use a real link or button for its action and avoid nested interactive elements.

## Localization, routes and content infrastructure

- Supported locales come from `i18n/config.ts`: en, es, pt, ru, it, fr, de. Use `getTranslations` on the server and `useTranslations` in client components.
- Internal navigation uses `Link` from `@/i18n/routing`. Static public files, such as this Markdown guide, use a normal `<a href="/brand-guidelines.md">`; do not prepend a locale to the asset.
- A new public page needs all seven message files/registrations where applicable and a sitemap entry. Reuse `withMetadataPolicy`, metadata helpers and `lib/sitemap-routes.mjs` instead of creating an independent SEO pattern.
- Use `ArticleLayout` for blog/guide reading layouts; reuse the current docs layout and `.docs-content` rhythm for documentation.
- Canonical public URLs default to `https://nostrwot.com` in `lib/metadata.ts`. Do not rename GitHub repositories, npm packages, email addresses or historical URLs just because they contain `nostr-wot`.
- Respect existing newsroom/newsletter rules and immutable sent archives. A branding cleanup is not permission to rewrite historical publications.

## Before handing off

- Compare the diff with the closest existing page and shared components; check for copied logos, style maps or translations.
- Verify each new example uses real exports/props and each referenced asset/path exists.
- Check layouts at narrow mobile and desktop widths, text expansion, both themes, keyboard focus, reduced motion and collapsed/expanded controls.
- For code changes, run the relevant tests and check types and the production build. `npm run lint` invokes ESLint. `npm run test:parity` checks the content generator against fixtures.
- Report observed limitations and owner decisions separately. Do not present scan counts as a visual audit or claim screenshots were checked when only source was inspected.
- Keep this file, the media kit and shared components aligned when a decision changes. Avoid duplicating this guide into another independently maintained document.

## Brand-kit structure and editorial applications

The public kit progresses from brand foundations to logo rules, color roles, typography, imagery, interface patterns and usage. `components/brand/BrandStandards.tsx` supplies the live foundations, clear-space diagram, color-role guidance, type scale and illustration examples. Its labels live in all seven `mediaKit` message files; section links use local anchors and keep guidance reachable without animation.

- Clear space is half the displayed symbol height on each side of the complete lockup. The 26px specimen has 13px surrounding clear space. Minimum display heights remain 26px for the lockup and 24px for the standalone symbol. Do not enlarge the symbol independently of the wordmark.
- Brand mark: #6366F1 symbol with #111827 wordmark on light neutral surfaces; #A5B4FC symbol with #FFFFFF wordmark on dark neutral surfaces. Integration badges follow that exact color relationship. Status colors are reserved for separate state/distance indicators, with descriptive labels. Do not reuse the product symbol as a status dot.
- At default root sizing, this kit uses 36px/40px mobile page headings and 48px/48px desktop headings, 30px/36px section headings, 20px/28px card headings, 16px/26px explanatory body text, and 14px/20px labels. Preserve the font weights and responsive classes shown in the implementation. These are kit/comparable-layout conventions, not a mandate to flatten other editorial layouts.
- Voice is clear, approachable and precise. Lead with an action and its result. Distinguish signing from payment approval and supported compatibility from a universal promise. Use “Review the signing request” as a concrete-action model; translate the intent, not technical jargon.
- Imagery uses the existing home/developer art as visual examples. Keep localized text and original vectors separate from art, preserve genuine UI screenshots, and avoid generating new logo geometry. Interface icons generally use 20–24px boxes; larger feature icons remain appropriate in their existing components.

Professional references informed coverage and organization, not Nostr WoT geometry, colors or measurements: [IBM logo guidance](https://www.ibm.com/design/language/ibm-logos/8-bar/) for explicit pairings, clear space and misuse rules; [Atlassian foundations](https://atlassian.design/foundations) for the separation of type, color, layout, imagery and component foundations. Owner instructions and this repository define Nostr WoT's actual rules.
