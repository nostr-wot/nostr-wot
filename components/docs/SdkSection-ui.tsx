import { sdkInstallCommand } from "@/lib/sdk-docs.mjs";
import {getTranslations} from "next-intl/server";
import {CodeBlock, TerminalBlock} from "@/components/ui";
export default async function Content(){ const t=await getTranslations("docs.sdk"); return (<section id="ui" className="scroll-mt-24">
        <p>{t("uiDescription")}</p>
        <TerminalBlock commands={[sdkInstallCommand("ui", { core: true })]} />
        <CodeBlock language="tsx" code={`"use client";
import { LoginButton, useSession } from "@nostr-wot/ui";
import { NostrSdkProvider } from "nostr-wot-sdk/react";
import "@nostr-wot/ui/styles.css";

function Account() {
  const { pubkey } = useSession();
  return <><LoginButton /><output>{pubkey}</output></>;
}

function App() {
  return <NostrSdkProvider><Account /></NostrSdkProvider>;
}`} />
      </section>); }
