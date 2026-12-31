import type { Locale } from "@/i18n/config";
import { getFullUrl } from "@/lib/metadata";

export const ANDROID_SIGNER_URL = "https://zapstore.dev/apps/com.nostrwot.wallet";
export const CHROME_STORE_URL = "https://chromewebstore.google.com/detail/nostr-wot-extension/gfmefgdkmjpjinecjchlangpamhclhdo";
export const FIREFOX_STORE_URL = "https://addons.mozilla.org/en-US/firefox/addon/nostr-wot-extension/";

export const BROWSER_STORES = [
  { key: "chrome", url: CHROME_STORE_URL, browsers: ["Chrome", "Brave", "Edge", "Opera"] },
  { key: "firefox", url: FIREFOX_STORE_URL, browsers: ["Firefox"] },
] as const;

/** Shared JSON-LD identities. Each page supplies its own visible feature descriptions. */
export function signerApplications(locale: Locale) {
  const author = { "@type": "Organization", name: "Nostr WoT", url: getFullUrl("/", locale) };
  const url = getFullUrl("/download", locale);
  return [
    {
      "@type": "SoftwareApplication",
      name: "Nostr WoT Extension",
      applicationCategory: "BrowserApplication",
      softwareRequirements: BROWSER_STORES.flatMap((store) => store.browsers),
      url: `${url}#browser`,
      downloadUrl: BROWSER_STORES.map((store) => store.url),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author,
    },
    {
      "@type": "MobileApplication",
      name: "Nostr WoT",
      operatingSystem: "Android",
      url: `${url}#android`,
      downloadUrl: ANDROID_SIGNER_URL,
      author,
    },
  ] as const;
}
