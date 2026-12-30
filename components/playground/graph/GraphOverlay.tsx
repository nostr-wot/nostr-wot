import { useLocale, useTranslations } from "next-intl";
import { formatPubkey } from "@/lib/graph/transformers";
import type { GraphNode } from "@/lib/graph/types";
import NodeMetrics from "../details/NodeMetrics";

export function GraphLoading() {
  const t = useTranslations("playground.graph");
  return <div role="status" className="flex items-center justify-center h-full bg-gray-900 text-gray-300">{t("loadingGraph")}</div>;
}

interface GraphOverlayProps {
  mode: "2d" | "3d";
  nodes: number;
  total: number;
  links: number;
  activeNode?: GraphNode | null;
  expanding: boolean;
  staticLayout?: boolean;
}

export function GraphOverlay({ mode, nodes, total, links, activeNode, expanding, staticLayout }: GraphOverlayProps) {
  const t = useTranslations("playground.graph");
  const u = useTranslations("ui");
  const locale = useLocale();
  const is3d = mode === "3d";
  return (
    <>
      <div className="absolute top-4 right-4 bg-gray-800/80 backdrop-blur-sm rounded-lg px-3 py-2 text-xs">
        {is3d && <span className="text-blue-400 mr-2">3D</span>}
        <span className="text-gray-400">{t("nodes")}: </span>
        <span className="text-white font-medium">{nodes.toLocaleString(locale)}</span>
        {nodes < total && <span className="text-yellow-400 ml-1">/ {total.toLocaleString(locale)}</span>}
        <span className="text-gray-400 ml-3">{u("links")}: </span>
        <span className="text-white font-medium">{links.toLocaleString(locale)}</span>
        {staticLayout && <span className="text-blue-400 ml-3" title={u("physicsDisabled")}>{u("static")}</span>}
      </div>
      {is3d && !activeNode && (
        <div className="absolute bottom-4 right-4 left-4 ml-auto w-fit bg-gray-800/80 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-gray-300">
          {u("graphHint")}
        </div>
      )}
      {activeNode && (
        <div className={`absolute bottom-4 ${is3d ? "left-4" : "right-4"} bg-gray-800/90 backdrop-blur-sm rounded-lg px-4 py-3 max-w-[min(20rem,90%)] pointer-events-none`}>
          <div className="font-medium text-white truncate">{activeNode.label || formatPubkey(activeNode.id)}</div>
          <NodeMetrics node={activeNode} variant="inline" />
          {activeNode.label && <div className="text-xs text-gray-400 mt-1 font-mono truncate">{formatPubkey(activeNode.id)}</div>}
        </div>
      )}
      {expanding && (
        <div role="status" className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-gray-800/90 backdrop-blur-sm border border-primary/40 rounded-full px-4 py-1.5 text-xs text-indigo-300 shadow-lg">
          <span className="size-3 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
          {u("expanding")}
        </div>
      )}
    </>
  );
}
