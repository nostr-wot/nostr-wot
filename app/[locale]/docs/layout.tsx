import { sdkPackages } from "@/lib/sdk-docs.mjs";
import { docTasks } from '@/components/docs/tasks';
import { integrationExamples } from '@/components/docs/integration-examples';
import { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { DocsBreadcrumbs } from "@/components/docs/DocsBreadcrumbs";
import { DocsNav } from "@/components/docs/DocsNav";

interface DocsLayoutProps {
  children: ReactNode;
}

export default async function DocsLayout({ children }: DocsLayoutProps) {
  const t = await getTranslations("docs");
  const oracle = await getTranslations("oracle");

  const navSections = [
    {
      title: t("sidebar.overview"),
      links: [
        { href: "/docs", label: t("sidebar.overview") },
        { href: "/docs/getting-started", label: t("sidebar.quickStart") },
      ],
    },
    {
      title: t("overview.extension.title"),
      links: [
        { href: "/docs/extension", label: t("overview.extension.title") },
        { href: "/docs/extension#setup", label: t("extensionApi.setup") },
        { href: "/docs/extension#nip07", label: t("extensionApi.nip07Title") },
        { href: "/docs/extension#getpublickey", label: "getPublicKey" },
        { href: "/docs/extension#signevent", label: "signEvent" },
        { href: "/docs/extension#nip04encrypt", label: "nip04.encrypt" },
        { href: "/docs/extension#nip04decrypt", label: "nip04.decrypt" },
        { href: "/docs/extension#nip44encrypt", label: "nip44.encrypt" },
        { href: "/docs/extension#nip44decrypt", label: "nip44.decrypt" },
        { href: "/docs/extension#getrelays", label: "getRelays" },
        { href: "/docs/extension#errors", label: t("extensionApi.errorsTitle") },
        ...integrationExamples.extension.map(({ id }) => ({ href: `/docs/extension#${id}`, label: t(`integration.${id}.title`) })),
      ],
    },
    {
      title: t("integration.sdkTitle"),
      links: [
        { href: "/docs/sdk", label: t("sidebar.sdkPackages") },
        ...sdkPackages.flatMap(pkg => [
          { href: pkg.href, label: pkg.name },
          ...pkg.topics.map(topic => {
            const task = docTasks.find(item => item.href === topic.href);
            return {
              href: topic.href,
              label: t(topic.title),
              parentPath: pkg.href,
              task: task && t(`landing.${task.id}`),
            };
          }),
        ]),
      ],
    },
    {
      title: t("sidebar.oracleApi"),
      links: [
        { href: "/docs/oracle", label: t("sidebar.oracleApi") },
        { href: "/docs/oracle#servers", label: t("oracleApi.serversTitle") },
        { href: "/docs/oracle#health", label: "GET /health" },
        { href: "/docs/oracle#ready", label: "GET /ready" },
        { href: "/docs/oracle#stats", label: "GET /stats" },
        { href: "/docs/oracle#distance", label: "GET /distance" },
        { href: "/docs/oracle#batch", label: "POST /distance/batch" },
        { href: "/docs/oracle#path", label: "GET /path" },
        { href: "/docs/oracle#follows", label: "GET /follows" },
        { href: "/docs/oracle#common-follows", label: "GET /common-follows" },
        { href: "/docs/oracle#mutes", label: "GET /mutes" },
        { href: "/docs/oracle#trust", label: "GET /trust" },
        { href: "/docs/oracle#freshness", label: t("oracleApi.freshnessTitle") },
        { href: "/docs/oracle#errors", label: t("sidebar.oracleErrors") },
        { href: "/docs/oracle#self-hosting", label: oracle("selfHosting.title") },
        { href: "/docs/oracle#configuration", label: oracle("configuration.title") },
      ],
    },
    {
      title: t("sidebar.lnbitsProxy"),
      links: [
        { href: "/docs/lnbits-proxy", label: t("sidebar.lnbitsProxy") },
        { href: "/docs/lnbits-proxy#why", label: t("lnbitsProxy.whyTitle") },
        { href: "/docs/lnbits-proxy#architecture", label: t("sidebar.proxyArchitecture") },
        { href: "/docs/lnbits-proxy#prerequisites", label: t("sidebar.proxyPrerequisites") },
        { href: "/docs/lnbits-proxy#install", label: t("sidebar.proxyInstall") },
        { href: "/docs/lnbits-proxy#endpoints", label: t("sidebar.proxyEndpoints") },
        ...[
          ["challenge", "POST /api/v2/provision/challenge"],
          ["provision", "POST /api/v2/provision"],
          ["claim-username", "POST /api/v2/claim-username"],
          ["lightning-address-lookup", "GET /api/lightning-address"],
          ["release-username", "POST /api/v2/release-username"],
          ["nwc-list", "GET /api/nwc/connections"],
          ["nwc-create", "PUT /api/nwc/connections/{clientPubkey}"],
          ["nwc-revoke", "DELETE /api/nwc/connections/{clientPubkey}"],
          ["healthz-endpoint", "GET /healthz"],
          ["passthrough", t("lnbitsProxy.passthroughTitle")],
        ].map(([id, label]) => ({ href: `/docs/lnbits-proxy#${id}`, label, parentPath: "/docs/lnbits-proxy#endpoints" })),
        { href: "/docs/lnbits-proxy#nip98", label: t("sidebar.proxyNip98") },
        { href: "/docs/lnbits-proxy#nginx", label: t("sidebar.proxyNginx") },
        { href: "/docs/lnbits-proxy#process", label: t("sidebar.proxyProcess") },
        { href: "/docs/lnbits-proxy#monitoring", label: t("sidebar.proxyMonitoring") },
        { href: "/docs/lnbits-proxy#ownership", label: t("sidebar.proxyOwnership") },
        { href: "/docs/lnbits-proxy#limits", label: t("sidebar.proxyLimits") },
        { href: "/docs/lnbits-proxy#source", label: t("lnbitsProxy.sourceTitle") },
      ],
    },
    {
      title: t("sidebar.resources"),
      links: [
        { href: "/download", label: t("sidebar.extensionGuide") },
        { href: "/oracle", label: t("sidebar.oracleGuide") },
      ],
    },
  ];

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-5 pb-16 sm:px-8 lg:flex-row lg:gap-10 lg:pt-9 xl:gap-14">
      <DocsNav sections={navSections} />
      <main className="docs-content min-w-0 flex-1">
        <DocsBreadcrumbs links={navSections.flatMap(section => section.links)} />
        {children}
      </main>
    </div>
  );
}
