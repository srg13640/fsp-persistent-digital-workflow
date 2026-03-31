import { motion } from "framer-motion";
import { Boxes, GitBranch, Radar, Route } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { ArchitectureBoard } from "./components/ArchitectureBoard";
import { ArchitectureDetailView } from "./components/ArchitectureDetailView";
import { ControlBar } from "./components/ControlBar";
import { GovernanceGateCard } from "./components/GovernanceGateCard";
import { NodeDetailPanel } from "./components/NodeDetailPanel";
import { architectureBoardData, lanesById, nodesById } from "./data/architecture";
import type {
  ArchitectureViewMode,
  LaneId,
  NodeType,
  NodeWithLane,
} from "./types/architecture";

function includesQuery(haystack: string[], query: string) {
  return haystack.some((entry) => entry.toLowerCase().includes(query));
}

export default function App() {
  const [selectedNodeId, setSelectedNodeId] = useState("b1");
  const [viewMode, setViewMode] = useState<ArchitectureViewMode>("diagram");
  const [query, setQuery] = useState("");
  const [laneFilter, setLaneFilter] = useState<LaneId | "all">("all");
  const [activeTypes, setActiveTypes] = useState<Set<NodeType>>(new Set());
  const [focusTargetId, setFocusTargetId] = useState<string>("b1");
  const [focusRequestKey, setFocusRequestKey] = useState(0);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const selectedNode = useMemo<NodeWithLane>(() => {
    const node = nodesById[selectedNodeId] ?? architectureBoardData.nodes[0];

    return {
      ...node,
      lane: lanesById[node.laneId],
    };
  }, [selectedNodeId]);

  const hasActiveFilters =
    laneFilter !== "all" || activeTypes.size > 0 || deferredQuery.length > 0;

  const matchedNodeIds = useMemo(() => {
    const next = new Set<string>();

    for (const node of architectureBoardData.nodes) {
      const laneMatch = laneFilter === "all" || node.laneId === laneFilter;
      const typeMatch = activeTypes.size === 0 || activeTypes.has(node.type);
      const queryMatch =
        deferredQuery.length === 0 ||
        includesQuery(
          [
            node.title,
            node.summary,
            node.type,
            ...node.details,
            ...(node.aliases ?? []),
            lanesById[node.laneId].title,
          ],
          deferredQuery,
        );

      if (laneMatch && typeMatch && queryMatch) {
        next.add(node.id);
      }
    }

    return next;
  }, [activeTypes, deferredQuery, laneFilter]);

  const activeRelationshipIds = useMemo(() => {
    const next = new Set<string>();
    const selectedRelationships = architectureBoardData.relationships.filter(
      (relationship) =>
        relationship.from === selectedNodeId || relationship.to === selectedNodeId,
    );

    for (const relationship of selectedRelationships) {
      next.add(relationship.id);
    }

    if (!hasActiveFilters) {
      for (const relationship of architectureBoardData.relationships) {
        next.add(relationship.id);
      }

      return next;
    }

    for (const relationship of architectureBoardData.relationships) {
      const fromMatch = matchedNodeIds.has(relationship.from);
      const toMatch = matchedNodeIds.has(relationship.to);
      const laneFrom = nodesById[relationship.from]?.laneId;
      const laneTo =
        nodesById[relationship.to]?.laneId ??
        architectureBoardData.anchors.find((anchor) => anchor.id === relationship.to)?.laneId;
      const laneMatch =
        laneFilter !== "all" && (laneFrom === laneFilter || laneTo === laneFilter);

      if ((fromMatch || toMatch || laneMatch) && relationship.style !== "support") {
        next.add(relationship.id);
      }

      if (fromMatch && toMatch) {
        next.add(relationship.id);
      }
    }

    return next;
  }, [hasActiveFilters, laneFilter, matchedNodeIds, selectedNodeId]);

  const emphasizedNodeIds = useMemo(() => {
    const next = new Set<string>();

    next.add(selectedNodeId);

    for (const relationship of architectureBoardData.relationships) {
      if (relationship.from === selectedNodeId) {
        next.add(relationship.to);
      }

      if (relationship.to === selectedNodeId) {
        next.add(relationship.from);
      }
    }

    return next;
  }, [selectedNodeId]);

  const focusNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    setFocusTargetId(nodeId);
    setFocusRequestKey((value) => value + 1);
  };

  const handleToggleType = (type: NodeType) => {
    setActiveTypes((current) => {
      const next = new Set(current);

      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }

      return next;
    });
  };

  const summaryStats = [
    {
      label: "Swim lanes",
      value: String(architectureBoardData.lanes.length),
      icon: Boxes,
    },
    {
      label: "Nodes",
      value: String(architectureBoardData.nodes.length),
      icon: Radar,
    },
    {
      label: "Major flows",
      value: String(architectureBoardData.relationships.length),
      icon: GitBranch,
    },
    {
      label: "Persistent loops",
      value: "AAR + governance",
      icon: Route,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--page-0)] text-slate-900">
      <div className="absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.14),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.65),transparent)]" />
      <div className="relative mx-auto flex w-full max-w-[1680px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="paper-panel overflow-hidden"
        >
          <div className="grid gap-6 px-5 py-6 md:px-7 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] xl:items-start">
            <div className="space-y-4">
              <div className="eyebrow">Persistent Workflow Architecture Board</div>
              <div className="space-y-3">
                <h1 className="font-display text-4xl tracking-tight text-slate-950 md:text-5xl">
                  {architectureBoardData.title}
                </h1>
                <p className="max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">
                  {architectureBoardData.subtitle}
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5">
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500">
                  Executive framing
                </div>
                <p className="mt-3 max-w-4xl text-base leading-relaxed text-slate-800">
                  {architectureBoardData.executiveFraming}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {summaryStats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
                      <Icon className="h-4 w-4 text-slate-700" />
                      {stat.label}
                    </div>
                    <div className="mt-3 font-display text-2xl text-slate-950">
                      {stat.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.header>

        <ControlBar
          query={query}
          onQueryChange={setQuery}
          laneFilter={laneFilter}
          onLaneFilterChange={setLaneFilter}
          activeTypes={activeTypes}
          onToggleType={handleToggleType}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onRecenter={() => focusNode("b1")}
          onPrint={() => window.print()}
          matchedCount={matchedNodeIds.size}
        />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <main className="min-w-0">
            {viewMode === "diagram" ? (
              <ArchitectureBoard
                selectedNodeId={selectedNodeId}
                onSelectNode={focusNode}
                focusTargetId={focusTargetId}
                focusRequestKey={focusRequestKey}
                matchedNodeIds={matchedNodeIds}
                emphasizedNodeIds={emphasizedNodeIds}
                laneFilter={laneFilter}
                activeRelationshipIds={activeRelationshipIds}
                hasActiveFilters={hasActiveFilters}
              />
            ) : (
              <ArchitectureDetailView
                selectedNodeId={selectedNodeId}
                onSelectNode={focusNode}
                matchedNodeIds={matchedNodeIds}
                laneFilter={laneFilter}
                hasActiveFilters={hasActiveFilters}
              />
            )}
          </main>

          <aside className="space-y-5 xl:sticky xl:top-6 xl:self-start">
            <NodeDetailPanel
              node={selectedNode}
              onSelectNode={focusNode}
              onFocusOntology={() => focusNode("b1")}
              activeRelationshipIds={activeRelationshipIds}
            />
            <GovernanceGateCard />
          </aside>
        </div>
      </div>
    </div>
  );
}
