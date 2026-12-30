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
import { formatPubkey } from "@/lib/graph/transformers";
import NodeContextMenu from "./NodeContextMenu";

// Use 2D graph for much better performance (canvas-based, not WebGL meshes)
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
  loading: GraphLoading,
});

interface GraphCanvasProps {
  width: number;
  height: number;
}

// Performance thresholds
const MAX_VISIBLE_NODES = 10000;
const MAX_VISIBLE_LINKS = 20000;
const DISABLE_SIMULATION_THRESHOLD = 2000; // Disable physics above this

export default function GraphCanvas({ width, height }: GraphCanvasProps) {
  const { filteredData, state } = useGraph();
  const { settings } = state;
  const { select, setHovered, activeNode } = useNodeSelection();
  const { expandNodeFollows, collapseNodeFollows } = useGraphData();

  const graphRef = useRef<any>(null);
  const centeredRoot = useRef<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{
    node: GraphNode;
    position: { x: number; y: number };
  } | null>(null);
  const [clickedNodeId, setClickedNodeId] = useState<string | null>(null);
  const [clickAnimationPhase, setClickAnimationPhase] = useState(0);

  // Preserve node positions across re-renders so the simulation doesn't
  // reset already-settled nodes when new data arrives via mergeData.
  const prevNodePositions = useRef<Map<string, { x: number; y: number }>>(new Map());

  // Check if we should use static layout (no physics) for performance
  const useStaticLayout = filteredData.nodes.length > DISABLE_SIMULATION_THRESHOLD;

  // Limit data and pre-compute positions for large graphs
  const visibleData = useMemo(() => {
    const nodes = filteredData.nodes.slice(0, MAX_VISIBLE_NODES);
    const nodeIds = new Set(nodes.map(n => n.id));

    // Only include links where both nodes are visible
    const links = filteredData.links
      .filter(l => {
        const sourceId = typeof l.source === 'string' ? l.source : (l.source as GraphNode).id;
        const targetId = typeof l.target === 'string' ? l.target : (l.target as GraphNode).id;
        return nodeIds.has(sourceId) && nodeIds.has(targetId);
      })
      .slice(0, MAX_VISIBLE_LINKS);

    // Pre-compute positions for large graphs (radial layout by distance)
    if (useStaticLayout) {
      const nodesByDistance = new Map<number, GraphNode[]>();
      for (const node of nodes) {
        const dist = node.distance;
        if (!nodesByDistance.has(dist)) {
          nodesByDistance.set(dist, []);
        }
        nodesByDistance.get(dist)!.push(node);
      }

      // Position nodes in concentric circles
      for (const [distance, distNodes] of nodesByDistance) {
        const radius = distance * 150; // 150px per hop
        const angleStep = (2 * Math.PI) / distNodes.length;

        distNodes.forEach((node, i) => {
          const angle = i * angleStep + (distance * 0.5); // Offset each ring
          (node as any).fx = radius * Math.cos(angle);
          (node as any).fy = radius * Math.sin(angle);
        });
      }
    }

    return { nodes, links };
  }, [filteredData, useStaticLayout]);

  useLayoutEffect(() => {
    // Restore previously simulated positions as hints (x/y only, never fx/fy).
    // Pinning with fx/fy causes new expanded nodes to mix into already-settled
    // groups because there's no room to move. Let the radial force keep structure.
    visibleData.nodes.forEach((node) => {
      const prev = prevNodePositions.current.get(node.id);
      if (prev) {
        (node as any).x = prev.x;
        (node as any).y = prev.y;
      }
    });
  }, [visibleData.nodes]);

  // Pre-compute colors for performance - use calculated trustScore directly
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

  // Clear simulation positions on reset
  useEffect(() => {
    // Clear pinned positions when resetting
    if (filteredData.nodes.length === 0) {
      centeredRoot.current = null;
      prevNodePositions.current.clear();
    }
  }, [filteredData.nodes.length]);

  // Node click handler - opens sidebar AND shows context menu
  const handleNodeClick = useCallback(
    (node: any, event: MouseEvent) => {
      const graphNode = node as GraphNode;

      // Always select node to open sidebar
      select(graphNode);

      // Trigger click animation
      setClickedNodeId(graphNode.id);
      setClickAnimationPhase(0);

      // Auto-expand root node on click if not yet expanded
      if (graphNode.isRoot && !state.expandedNodes.has(graphNode.id)) {
        expandNodeFollows(graphNode.id);
        return;
      }

      // Show context menu next to cursor for all nodes
      const container = graphRef.current?.containerEl?.parentElement;
      if (container) {
        const rect = container.getBoundingClientRect();
        // Position context menu at cursor, but keep it within bounds
        const menuX = Math.min(event.clientX - rect.left, rect.width - 220);
        const menuY = Math.min(event.clientY - rect.top, rect.height - 200);

        setContextMenu({
          node: graphNode,
          position: {
            x: Math.max(20, menuX),
            y: Math.max(20, menuY),
          },
        });
      }
    },
    [select, expandNodeFollows, state.expandedNodes]
  );

  // Animate clicked node with ripple effect
  useEffect(() => {
    if (clickedNodeId) {
      const animationInterval = setInterval(() => {
        setClickAnimationPhase((prev) => {
          if (prev >= 1) {
            clearInterval(animationInterval);
            return 0;
          }
          return prev + 0.05;
        });
      }, 16); // ~60fps

      return () => clearInterval(animationInterval);
    }
  }, [clickedNodeId]);

  // Handle expand from context menu
  const handleExpandFromMenu = useCallback(() => {
    if (contextMenu?.node) {
      expandNodeFollows(contextMenu.node.id);
    }
  }, [contextMenu, expandNodeFollows]);

  // Handle collapse from context menu
  const handleCollapseFromMenu = useCallback(() => {
    if (contextMenu?.node) {
      collapseNodeFollows(contextMenu.node.id);
    }
  }, [contextMenu, collapseNodeFollows]);

  // Handle view profile from context menu
  const handleViewProfileFromMenu = useCallback(() => {
    if (contextMenu?.node) {
      // Open profile in new tab
      window.open(`/profile/${contextMenu.node.id}`, "_blank");
    }
  }, [contextMenu]);

  // Close context menu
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

  // Snapshot expandedNodes for paintNode (avoid reading state inside hot loop)
  const expandedNodes = state.expandedNodes;

  // Custom canvas node rendering - much faster than Three.js
  const paintNode = useCallback(
    (node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
      const graphNode = node as GraphNode;
      const isSelected = clickedNodeId === graphNode.id;
      const isHovered = activeNode?.id === graphNode.id;
      const baseSize = graphNode.isRoot ? 8 : 4;
      const size = isHovered ? baseSize * 1.3 : baseSize;
      const color = nodeColors.get(graphNode.id) || "#666";

      // Draw click animation (expanding ring)
      if (isSelected && clickAnimationPhase > 0 && clickAnimationPhase < 1) {
        const ringRadius = size + 20 * clickAnimationPhase;
        const ringOpacity = 0.6 * (1 - clickAnimationPhase);
        ctx.beginPath();
        ctx.arc(node.x, node.y, ringRadius, 0, 2 * Math.PI);
        ctx.strokeStyle = `rgba(99, 102, 241, ${ringOpacity})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw selection ring for selected node
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 3, 0, 2 * Math.PI);
        ctx.strokeStyle = "#6366f1";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw glow for root or hovered
      if (graphNode.isRoot || isHovered) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 4, 0, 2 * Math.PI);
        ctx.fillStyle = graphNode.isRoot
          ? "rgba(99, 102, 241, 0.3)"
          : `${color}40`;
        ctx.fill();
      }

      // Draw expanded (gateway) node distinction
      if (expandedNodes.has(graphNode.id) && !graphNode.isRoot) {
        // Outer yellow ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 6, 0, 2 * Math.PI);
        ctx.strokeStyle = 'rgba(255, 220, 50, 0.8)';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Inner glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 3, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(255, 220, 50, 0.15)';
        ctx.fill();
      }

      // Draw node (slightly larger for expanded gateway nodes)
      const drawSize = (expandedNodes.has(graphNode.id) && !graphNode.isRoot) ? size + 2 : size;
      ctx.beginPath();
      ctx.arc(node.x, node.y, drawSize, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();

      // Draw label - show name if available, even when zoomed out
      const hasName = graphNode.label && !graphNode.label.startsWith("npub");
      const showLabel = globalScale > 1.2 || hasName || isHovered || isSelected;

      if (showLabel) {
        const label = graphNode.label || formatPubkey(graphNode.id);
        // Truncate long labels
        const displayLabel = label.length > 12 ? label.slice(0, 10) + "..." : label;
        const fontSize = Math.max(8, Math.min(12, 10 / globalScale));
        ctx.font = `${fontSize}px Sans-Serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        // Add text shadow for better readability
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        ctx.fillText(displayLabel, node.x + 1, node.y + size + 3);
        ctx.fillStyle = "#fff";
        ctx.fillText(displayLabel, node.x, node.y + size + 2);
      }
    },
    [nodeColors, clickedNodeId, clickAnimationPhase, activeNode, expandedNodes]
  );

  // Link color
  const getLinkColor = useCallback(
    (link: any) => {
      const graphLink = link as GraphEdge;
      const targetNode =
        typeof graphLink.target === "string"
          ? visibleData.nodes.find((n) => n.id === graphLink.target)
          : (graphLink.target as GraphNode);

      if (targetNode) {
        // Use the calculated trustScore from the node directly
        const hex = getTrustColorHex(targetNode.trustScore);
        return hex + "40"; // 25% opacity
      }
      return "#ffffff20";
    },
    [visibleData.nodes]
  );

  // Persist simulated positions every second so settled nodes get pinned on next update
  useEffect(() => {
    const interval = setInterval(() => {
      visibleData.nodes.forEach((n: any) => {
        if (n.x !== undefined && n.y !== undefined) {
          prevNodePositions.current.set(n.id, { x: n.x, y: n.y });
        }
      });
    }, 1000); // snapshot every 1s (faster = nodes get pinned sooner)
    return () => clearInterval(interval);
  }, [visibleData.nodes]);

  // Tune d3 forces: radial layout by distance + collision + link locality
  useEffect(() => {
    if (graphRef.current && !useStaticLayout) {
      // Strong charge so nodes push each other apart
      graphRef.current.d3Force('charge')?.strength(-120);

      // Collision so nodes don't overlap
      graphRef.current.d3Force('collision', forceCollide(10));

      // Radial force: each hop snaps to its own orbit ring around center
      // hop0=0px, hop1=80px, hop2=160px, hop3=240px — keep layers close
      graphRef.current.d3Force('radial', forceRadial(
        (node: any) => (node as GraphNode).distance * 80,
        0, 0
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

      // Weak center gravity to prevent drift
      graphRef.current.d3Force('x', forceX(0).strength(0.02));
      graphRef.current.d3Force('y', forceY(0).strength(0.02));
    }
  }, [visibleData.nodes.length, useStaticLayout]);

  // Wait for the force simulation to place the root. Keep the camera where
  // the user moved it when expanding another branch of the same graph.
  const rootNode = visibleData.nodes.find(node => node.isRoot);
  useEffect(() => {
    if (!rootNode || !graphRef.current || centeredRoot.current === rootNode.id) return;
    const timer = setTimeout(() => {
      const graph = graphRef.current;
      if (!graph) return;
      if (rootNode.x === undefined || rootNode.y === undefined) return;
      graph.centerAt(rootNode.x, rootNode.y, 1000);
      graph.zoom(1.5, 1000);
      centeredRoot.current = rootNode.id;
    }, 500);
    return () => clearTimeout(timer);
  }, [rootNode]);

  if (typeof window === "undefined") {
    return (
      <div
        className="flex items-center justify-center bg-gray-900"
        style={{ width, height }}
      >
        <GraphLoading />
      </div>
    );
  }

  return (
    <div className="relative bg-gray-900 rounded-lg overflow-hidden">
      <ForceGraph2D
        ref={graphRef}
        width={width}
        height={height}
        graphData={visibleData as any}
        nodeId="id"
        nodeCanvasObject={paintNode as any}
        nodePointerAreaPaint={(node: any, color: string, ctx: CanvasRenderingContext2D) => {
          const size = (node as GraphNode).isRoot ? 12 : 8;
          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI);
          ctx.fillStyle = color;
          ctx.fill();
        }}
        onNodeClick={handleNodeClick as any}
        onNodeHover={handleNodeHover as any}
        onBackgroundClick={handleBackgroundClick}
        linkColor={getLinkColor as any}
        linkWidth={useStaticLayout ? 0.3 : 0.5}
        linkDirectionalArrowLength={settings.showArrows && !useStaticLayout ? 2 : 0}
        linkDirectionalArrowRelPos={1}
        // Disable simulation for large graphs (positions pre-computed)
        d3AlphaDecay={useStaticLayout ? 1 : 0.03}
        d3VelocityDecay={useStaticLayout ? 1 : 0.3}
        cooldownTicks={useStaticLayout ? 0 : 300}
        warmupTicks={useStaticLayout ? 0 : 30}
        enableNodeDrag={!useStaticLayout}
        enableZoomInteraction={true}
        enablePanInteraction={true}
        backgroundColor="#111827"
        dagMode={!useStaticLayout && settings.layout === "radial" ? "radialout" : undefined}
        dagLevelDistance={50}
        minZoom={0.1}
        maxZoom={10}
      />
      <GraphOverlay
        mode="2d"
        nodes={visibleData.nodes.length}
        total={filteredData.nodes.length}
        links={visibleData.links.length}
        activeNode={activeNode}
        expanding={state.isLoading && state.data.nodes.length > 0}
        staticLayout={useStaticLayout}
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
