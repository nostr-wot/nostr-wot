"use client";

import { useTranslations } from "next-intl";

import { useGraph } from "@/contexts/GraphContext";
import { GraphNode } from "@/lib/graph/types";
import NodeMetrics from "../details/NodeMetrics";
import { formatPubkey } from "@/lib/graph/transformers";

interface NodeTooltipProps {
  node: GraphNode;
  x: number;
  y: number;
}

export default function NodeTooltip({ node, x, y }: NodeTooltipProps) {
  const u = useTranslations("ui");
  const { getProfile } = useGraph();
  const profile = getProfile(node.id);

  // Position tooltip to avoid edges
  const tooltipStyle: React.CSSProperties = {
    position: "absolute",
    left: x + 15,
    top: y - 10,
    transform: "translateY(-100%)",
    zIndex: 50,
    pointerEvents: "none",
  };

  return (
    <div
      style={tooltipStyle}
      className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl p-3 min-w-[200px] max-w-[280px]"
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        {node.picture || profile?.picture ? (
          <img
            src={node.picture || profile?.picture}
            alt={u("avatar", { name: profile?.displayName || profile?.name || node.label || u("user") })}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
            <span className="text-gray-400 text-sm">
              {(node.label || "?")[0].toUpperCase()}
            </span>
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Name */}
          <p className="font-medium text-white truncate">
            {profile?.displayName || profile?.name || node.label || u("unknown")}
          </p>

          {/* Pubkey */}
          <p className="text-xs text-gray-500 font-mono truncate">
            {formatPubkey(node.id)}
          </p>
        </div>
      </div>

      <div className="mt-3"><NodeMetrics node={node} /></div>

      {/* NIP-05 */}
      {profile?.nip05 && (
        <p className="mt-2 text-xs text-gray-400 truncate">
          {profile.nip05}
        </p>
      )}

      {/* Hint */}
      <p className="mt-2 text-xs text-gray-500 italic">
        {u("detailsHint")}
      </p>
    </div>
  );
}
