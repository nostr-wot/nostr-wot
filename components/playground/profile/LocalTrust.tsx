"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useIsClient } from "@/hooks/useBrowserState";
import { formatGraphError } from "@/lib/graph/error-messages";
import { connectGraphExtension, type GraphExtension } from "@/lib/graph/extension";
import type { ExtensionGraphSource, GraphMetric } from "@/lib/graph/sources";

// The extension owns the active account and its local graph. Never infer a
// viewer from the profile being viewed or persist viewer-relative distances.
export function useLocalTrust(targets: string[]) {
  const isClient = useIsClient();
  const [source, setSource] = useState<ExtensionGraphSource | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [last, setLast] = useState<{ targets: string[]; metrics: Map<string, GraphMetric> } | null>(null);

  async function connect() {
    setError(null);
    setLast(null);
    setConnecting(true);
    try {
      const provider = window.nostr as GraphExtension;
      const root = await connectGraphExtension(provider);
      const { ExtensionGraphSource } = await import("@/lib/graph/sources");
      const graph = new ExtensionGraphSource(root, provider);
      await graph.ready;
      setSource(graph);
    } catch (cause) {
      setError(cause);
    } finally {
      setConnecting(false);
    }
  }

  useEffect(() => {
    if (!source || !targets.length) return;
    const controller = new AbortController();
    const { signal } = controller;
    source.metrics(targets, signal).then((metrics) => {
      if (!signal.aborted) setLast({ targets, metrics });
    }).catch((cause) => {
      if (signal.aborted) return;
      setSource(null);
      setError(cause);
    });
    return () => controller.abort();
  }, [source, targets]);

  // An unanswered or partial query must never hide a reply.
  const metrics = source && last?.targets === targets ? last.metrics : null;
  return {
    available: isClient && !!(window.nostr as GraphExtension | undefined)?.wot,
    connect, error, metrics, loading: connecting || (!!source && !metrics),
  };
}

export function TrustConnection({ trust }: { trust: ReturnType<typeof useLocalTrust> }) {
  const t = useTranslations("playground.entry");
  const errors = useTranslations("playground.sourceErrors");
  const profile = useTranslations("profile");
  if (!trust.available || trust.metrics) return null;
  return (
    <div className="text-xs">
      <button type="button" onClick={trust.connect} disabled={trust.loading} className="text-primary hover:underline disabled:opacity-60">
        {profile("trustInfo")} · {trust.loading ? t("connecting") : t("connectExtension")}
      </button>
      {!!trust.error && (
        <p role="status" className="mt-1 text-gray-500 dark:text-gray-400">
          {formatGraphError(trust.error, errors, t("extensionFailed"))}
        </p>
      )}
    </div>
  );
}
