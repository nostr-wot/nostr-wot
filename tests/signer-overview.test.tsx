import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { SignerActions } from "../components/features/SignerActions";
import { AccordionList } from "../components/ui/AccordionList";
import { Tabs } from "../components/ui/Tabs";
import { locales } from "../i18n/config";
import { ANDROID_SIGNER_URL, signerApplications } from "../lib/downloads";
import { getGuide, guideHref } from "../lib/guides";
import { faqJsonLd } from "../lib/jsonld";

test("the two signer actions and their application metadata point to the correct platforms", () => {
  for (const locale of locales) {
    const common = JSON.parse(readFileSync(`messages/${locale}/common.json`, "utf8"));
    const html = render(
      <NextIntlClientProvider locale={locale} timeZone="UTC" messages={{ common }}>
        <SignerActions />
      </NextIntlClientProvider>
    );
    const [browser, android] = signerApplications(locale);
    const prefix = locale === "en" ? "" : `/${locale}`;
    assert.ok(html.includes(`href="${prefix}/download#browser"`), locale);
    assert.ok(browser.url.endsWith(`${prefix}/download#browser`));
    assert.ok(html.includes(`href="${ANDROID_SIGNER_URL}"`));
    assert.equal(android.downloadUrl, "https://zapstore.dev/apps/com.nostrwot.wallet");
    assert.equal(android.operatingSystem, "Android");
    assert.match(html, /target="_blank" rel="noopener noreferrer"/);
    assert.equal((html.match(/<a /g) ?? []).length, 2);
  }
});

test("product guide links resolve to published translations", () => {
  for (const locale of locales) {
    for (const key of ["site-permissions", "setting-up-wallet", "managing-identity", "connect-nostr-signer", "getting-started", "zapping-auto-approve"]) {
      const path = guideHref(key, locale);
      assert.ok(path.startsWith("/guides/"), `${locale}: ${key}`);
      assert.ok(getGuide(path.slice("/guides/".length), locale)?.published, `${locale}: ${path}`);
    }
    assert.equal(guideHref("missing-guide", locale), "/guides");
  }
});

test("segmented tabs retain one active topic and all guide content in server HTML", () => {
  const html = render(<Tabs variant="segmented" label="Actions" items={[
    { id: "sign", label: "Signing", content: "Review permissions" },
    { id: "zaps", label: "Zaps", content: "Connect a wallet" },
  ]} />);
  assert.equal((html.match(/aria-selected="true"/g) ?? []).length, 1);
  assert.equal((html.match(/role="tabpanel"/g) ?? []).length, 2);
  assert.equal((html.match(/ hidden=""/g) ?? []).length, 1);
  assert.match(html, /Review permissions/);
  assert.match(html, /Connect a wallet/);
});

test("both FAQ layouts render the same native disclosures and answers as the metadata", () => {
  const items = [{ question: "Where can I sign?", answer: "Use the extension or Android." }];
  for (const variant of ["cards", "rows"] as const) {
    const html = render(<AccordionList variant={variant} items={items} />);
    const [item] = faqJsonLd(items).mainEntity;
    assert.match(html, /<details[^>]*><summary/);
    assert.ok(html.includes(item.name));
    assert.ok(html.includes(item.acceptedAnswer.text));
  }
});
