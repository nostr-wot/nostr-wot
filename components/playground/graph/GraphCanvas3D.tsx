"use client";

import { useCallback, useRef, useEffect, useLayoutEffect, useState, useMemo } from "react";
import { forceCollide, forceRadial, forceX, forceY } from "d3-force-3d";
import dynamic from "next/dynamic";
import { GraphLoading, GraphOverlay } from "./GraphOverlay";
import { useGraph } from "@/contexts/GraphContext";
import { useNodeSelection } from "@/hooks/useNodeSelection";
import { useGraphData } from "@/hooks/useGraphData";
import { GraphNode, GraphEdge } from "@/lib/graph/types";
import { getTrustColorHex } from "@/lib/graph/colors";
import NodeContextMenu from "./NodeContextMenu";

// Dynamic import for 3D graph (WebGL-based)
const ForceGraph3D = dynamic(() => import("react-force-graph-3d"), {
  ssr: false,
  loading: GraphLoading,
});

interface GraphCanvas3DProps {
  width: number;
  height: number;
}

// Performance thresholds for 3D (lower than 2D due to WebGL overhead)
const MAX_VISIBLE_NODES_3D = 5000;
const MAX_VISIBLE_LINKS_3D = 10000;

export default function GraphCanvas3D({ width, height }: GraphCanvas3DProps) {
  const { filteredData, state } = useGraph();
  const { select, setHovered, activeNode } = useNodeSelection();
  const { expandNodeFollows, collapseNodeFollows } = useGraphData();

  const graphRef = useRef<any>(null);
  const centeredRoot = useRef<string | null>(null);

  // Context menu state
  const [contextMenu, setContextMenu] = useState<{
    node: GraphNode;
    position: { x: number; y: number };
  } | null>(null);

  // Preserve node positions across re-renders so the simulation doesn't
  // reset already-settled nodes when new data arrives via mergeData.
  const prevNodePositions = useRef<Map<string, { x: number; y: number; z: number }>>(new Map());

  // Limit data for performance
  const visibleData = useMemo(() => {
    const nodes = filteredData.nodes.slice(0, MAX_VISIBLE_NODES_3D);
    const nodeIds = new Set(nodes.map((n) => n.id));

    const links = filteredData.links
      .filter((l) => {
        const sourceId = typeof l.source === "string" ? l.source : (l.source as GraphNode).id;
        const targetId = typeof l.target === "string" ? l.target : (l.target as GraphNode).id;
        return nodeIds.has(sourceId) && nodeIds.has(targetId);
      })
      .slice(0, MAX_VISIBLE_LINKS_3D);

    return { nodes, links };
  }, [filteredData]);

  useLayoutEffect(() => {
    // Restore previously simulated positions as hints
    visibleData.nodes.forEach((node) => {
      const prev = prevNodePositions.current.get(node.id);
      if (prev) {
        (node as any).x = prev.x;
        (node as any).y = prev.y;
        (node as any).z = prev.z;
      }
    });
  }, [visibleData.nodes]);

  // Pre-compute colors - use calculated trustScore directly
  const nodeColors = useMemo(() => {
    const colors = new Map<string, string>();
    for (const node of visibleData.nodes) {
      if (node.isRoot) {
        colors.set(node.id, "#6366f1");
      } else {
        // Use the calculated trustScore from the node directly
        colors.set(node.id, getTrustColorHex(node.trustScore));
      }
    }
    return colors;
  }, [visibleData.nodes]);

  // Node click handler — select + auto-expand root
  const handleNodeClick = useCallback(
    (node: any, event: MouseEvent) => {
      if (!node) return;

      const graphNode = node as GraphNode;
      select(graphNode);

      // Auto-expand root node on click if not yet expanded (same as 2D)
      if (graphNode.isRoot && !state.expandedNodes.has(graphNode.id)) {
        expandNodeFollows(graphNode.id);
        return;
      }

      // Focus camera on node (with coordinate safety check)
      if (graphRef.current && typeof node.x === "number" && typeof node.y === "number" && typeof node.z === "number") {
        try {
          const hyp = Math.hypot(node.x, node.y, node.z);
          if (hyp < 0.001) return;
          const distance = 200;
          const distRatio = 1 + distance / hyp;
          graphRef.current.cameraPosition(
            {
              x: node.x * distRatio,
              y: node.y * distRatio,
              z: node.z * distRatio,
            },
            node,
            2000
          );
        } catch (err) {
          console.warn("Camera position error:", err);
        }
      }
    },
    [select, expandNodeFollows, state.expandedNodes]
  );

  // Right-click handler — show context menu (same as 2D)
  const handleNodeRightClick = useCallback(
    (node: any, event: MouseEvent) => {
      if (!node) return;
      event.preventDefault();

      const graphNode = node as GraphNode;

      // Position context menu at cursor
      const container = (event.target as HTMLElement)?.closest('.relative');
      if (container) {
        const rect = container.getBoundingClientRect();
        const menuX = Math.min(event.clientX - rect.left, rect.width - 220);
        const menuY = Math.min(event.clientY - rect.top, rect.height - 200);

        setContextMenu({
          node: graphNode,
          position: {
            x: Math.max(20, menuX),
            y: Math.max(20, menuY),
          },
        });
      } else {
        // Fallback: position relative to viewport
        setContextMenu({
          node: graphNode,
          position: {
            x: event.clientX,
            y: event.clientY,
          },
        });
      }
    },
    []
  );

  // Context menu handlers
  const handleExpandFromMenu = useCallback(() => {
    if (contextMenu?.node && contextMenu.node.distance < 4) {
      expandNodeFollows(contextMenu.node.id);
    }
  }, [contextMenu, expandNodeFollows]);

  const handleCollapseFromMenu = useCallback(() => {
    if (contextMenu?.node) {
      collapseNodeFollows(contextMenu.node.id);
    }
  }, [contextMenu, collapseNodeFollows]);

  const handleViewProfileFromMenu = useCallback(() => {
    if (contextMenu?.node) {
      window.open(`/profile/${contextMenu.node.id}`, "_blank");
    }
  }, [contextMenu]);

  const handleCloseContextMenu = useCallback(() => {
    setContextMenu(null);
  }, []);

  // Node hover handlers
  const handleNodeHover = useCallback(
    (node: any) => {
      setHovered(node ? (node as GraphNode) : null);
    },
    [setHovered]
  );

  // Background click to deselect and close context menu
  const handleBackgroundClick = useCallback(() => {
    select(null);
    setContextMenu(null);
  }, [select]);

  // Node color — expanded gateway nodes get gold color
  const getNodeColor = useCallback(
    (node: any) => {
      const graphNode = node as GraphNode;
      if (graphNode.isRoot) return "#6366f1";
      const base = nodeColors.get(graphNode.id) || "#666";
      if (state.expandedNodes.has(graphNode.id)) {
        return "#ffd700"; // gold for expanded gateway nodes
      }
      return base;
    },
    [nodeColors, state.expandedNodes]
  );

  // Node size based on distance (root is larger)
  const getNodeSize = useCallback(
    (node: any) => {
      const graphNode = node as GraphNode;
      if (graphNode.isRoot) return 12;
      // Size decreases with distance
      return Math.max(3, 8 - graphNode.distance * 1.5);
    },
    []
  );

  // Link color based on target trust
  const getLinkColor = useCallback(
    (link: any) => {
      const graphLink = link as GraphEdge;
      const targetNode =
        typeof graphLink.target === "string"
          ? visibleData.nodes.find((n) => n.id === graphLink.target)
          : (graphLink.target as GraphNode);

      if (targetNode) {
        const hex = getTrustColorHex(targetNode.trustScore);
        return hex + "60"; // 37% opacity
      }
      return "#ffffff30";
    },
    [visibleData.nodes]
  );

  // Persist simulated positions every second
  // Clear simulation positions on reset
  useEffect(() => {
    if (filteredData.nodes.length === 0) {
      prevNodePositions.current.clear();
      centeredRoot.current = null;
    }
  }, [filteredData.nodes.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      visibleData.nodes.forEach((n: any) => {
        if (n.x !== undefined && n.y !== undefined && n.z !== undefined) {
          prevNodePositions.current.set(n.id, { x: n.x, y: n.y, z: n.z });
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [visibleData.nodes]);

  // Tune d3 forces: radial layout by distance + collision + centering (3D version)
  useEffect(() => {
    if (graphRef.current) {
      // Strong charge so nodes push each other apart
      graphRef.current.d3Force('charge')?.strength(-120);

      // Collision so nodes don't overlap
      graphRef.current.d3Force('collision', forceCollide(10));

      // Radial force: each hop snaps to its own orbit shell
      graphRef.current.d3Force('radial', forceRadial(
        (node: any) => (node as GraphNode).distance * 80,
        0, 0, 0
      )?.strength(0.3));

      // Link force: keep parent-child edges short
      graphRef.current.d3Force('link')
        ?.distance((link: any) => {
          const source = typeof link.source === 'object' ? link.source : null;
          const target = typeof link.target === 'object' ? link.target : null;
          if (!source || !target) return 60;
          if (source.isRoot || target.isRoot) return 90;
          return 50;
        })
        ?.strength(0.5);

      // Weak center gravity to prevent drift (x, y, z)
      graphRef.current.d3Force('x', forceX(0).strength(0.02));
      graphRef.current.d3Force('y', forceY(0).strength(0.02));
      // forceZ not available as named import, use the generic forceX pattern
      // d3-force-3d extends forces to work in 3D automatically, so x/y forces
      // already contribute to z centering via the radial force above
    }
  }, [visibleData.nodes.length]);

  // Wait for the force simulation to place the root. Keep the camera where
  // the user moved it when expanding another branch of the same graph.
  const rootNode = visibleData.nodes.find(node => node.isRoot);
  useEffect(() => {
    if (!rootNode || !graphRef.current || centeredRoot.current === rootNode.id) return;
    const timer = setTimeout(() => {
      const graph = graphRef.current;
      if (!graph) return;
      graph.cameraPosition({ x: 0, y: 0, z: 500 }, { x: 0, y: 0, z: 0 }, 1000);
      centeredRoot.current = rootNode.id;
    }, 500);
    return () => clearTimeout(timer);
  }, [rootNode]);

  if (typeof window === "undefined") {
    return (
      <div className="flex items-center justify-center bg-gray-900" style={{ width, height }}>
        <GraphLoading />
      </div>
    );
  }

  return (
    <div className="relative bg-gray-900 rounded-lg overflow-hidden">
      <ForceGraph3D
        ref={graphRef}
        width={width}
        height={height}
        graphData={visibleData as any}
        nodeId="id"
        nodeColor={getNodeColor as any}
        nodeVal={getNodeSize as any}
        nodeLabel={(node: any) => {
          const n = node as GraphNode;
          const name = n.label || n.id.slice(0, 12) + '...';
          return `${name} (${n.distance} hops)`;
        }}
        onNodeClick={handleNodeClick as any}
        onNodeRightClick={handleNodeRightClick as any}
        onNodeHover={handleNodeHover as any}
        onBackgroundClick={handleBackgroundClick}
        linkColor={getLinkColor as any}
        linkWidth={0.5}
        linkOpacity={0.4}
        linkDirectionalArrowLength={3}
        linkDirectionalArrowRelPos={1}
        backgroundColor="#111827"
        showNavInfo={false}
        enableNodeDrag={false}
        enableNavigationControls={true}
        controlType="orbit"
      />
      <GraphOverlay
        mode="3d"
        nodes={visibleData.nodes.length}
        total={filteredData.nodes.length}
        links={visibleData.links.length}
        activeNode={activeNode}
        expanding={state.isLoading && state.data.nodes.length > 1}
      />
      {contextMenu && (
        <NodeContextMenu
          node={contextMenu.node}
          position={contextMenu.position}
          isExpanded={state.expandedNodes.has(contextMenu.node.id)}
          isExpanding={state.isLoading}
          onExpand={handleExpandFromMenu}
          onCollapse={handleCollapseFromMenu}
          onViewProfile={handleViewProfileFromMenu}
          onClose={handleCloseContextMenu}
        />
      )}
    </div>
  );
}
