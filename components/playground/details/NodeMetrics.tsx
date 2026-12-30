import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import type { GraphNode } from "@/lib/graph/types";
import { getTrustClass, getTrustLabel } from "@/lib/graph/colors";

export default function NodeMetrics({ node, variant = "badges" }: {
  node: GraphNode;
  variant?: "badges" | "inline";
}) {
  const t = useTranslations("playground");
  const u = useTranslations("ui");
  const distance = node.isRoot ? t("graph.you") : t("sync.hops", { count: node.distance });
  const paths = u("paths", { count: node.pathCount });
  const score = u("trustPercent", { count: Math.round(node.trustScore * 100) });

  if (variant === "inline") {
    return (
      <span className="text-xs text-gray-300">
        {node.isRoot ? distance : [distance, paths, score].join(" · ")}
      </span>
    );
  }
  return (
    <div className="dark flex flex-wrap gap-2">
      {!node.isRoot && (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTrustClass(node.trustScore)}`}>
          {score} · {u(getTrustLabel(node.trustScore).toLowerCase())}
        </span>
      )}
      <Badge variant={node.isRoot ? "primary" : "neutral"}>{distance}</Badge>
      {!node.isRoot && node.pathCount > 1 && <Badge variant="neutral">{paths}</Badge>}
      {node.isMutual && <Badge variant="success">{t("graph.mutual")}</Badge>}
    </div>
  );
}
