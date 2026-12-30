"use client";

import { useTranslations } from "next-intl";
import { GraphNode } from "@/lib/graph/types";
import NodeMetrics from "../details/NodeMetrics";
import TrustPathDisplay from "../details/TrustPathDisplay";

interface ProfileStatsProps {
  node: GraphNode;
}

/**
 * Trust stats section for profile modal
 */
export default function ProfileStats({ node }: ProfileStatsProps) {
  const t = useTranslations("playground");


  return (
    <div className="border-b border-gray-700">
      {/* Stats badges */}
      <div className="p-6 border-b border-gray-700">
        <NodeMetrics node={node} />
      </div>

      {/* Trust path */}
      {!node.isRoot && (
        <div className="p-6">
          <h4 className="text-sm font-medium text-gray-300 mb-3">
            {t("graph.trustPath")}
          </h4>
          <TrustPathDisplay node={node} />
        </div>
      )}
    </div>
  );
}
