import { motion } from "framer-motion";
import { Focus, Sparkles } from "lucide-react";
import {
  type CSSProperties,
  type RefCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { architectureBoardData, nodesById } from "../data/architecture";
import type {
  AnchorPosition,
  ArchitectureAnchor,
  ArchitectureLane,
  ArchitectureNode,
  LaneId,
} from "../types/architecture";
import { ConnectionLayer } from "./ConnectionLayer";
import { laneIcons } from "./iconMap";

interface ArchitectureBoardProps {
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
  focusTargetId?: string;
  focusRequestKey: number;
  matchedNodeIds: Set<string>;
  emphasizedNodeIds: Set<string>;
  laneFilter: LaneId | "all";
  activeRelationshipIds: Set<string>;
  hasActiveFilters: boolean;
}

const laneSurfaceClasses: Record<ArchitectureLane["theme"], string> = {
  amber: "border-amber-200/70 bg-[rgba(255,248,235,0.92)]",
  cyan: "border-cyan-200/70 bg-[rgba(236,254,255,0.96)]",
  indigo: "border-indigo-200/70 bg-[rgba(238,242,255,0.9)]",
  emerald: "border-emerald-200/70 bg-[rgba(236,253,245,0.9)]",
  rose: "border-rose-200/70 bg-[rgba(255,241,242,0.9)]",
  orange: "border-orange-200/70 bg-[rgba(255,247,237,0.92)]",
  slate: "border-slate-300/80 bg-[rgba(248,250,252,0.95)]",
};

const badgeClasses: Record<ArchitectureNode["type"], string> = {
  Input: "bg-amber-100 text-amber-900",
  Control: "bg-yellow-100 text-yellow-900",
  Ontology: "bg-cyan-100 text-cyan-900",
  Analytics: "bg-indigo-100 text-indigo-900",
  Transform: "bg-blue-100 text-blue-900",
  Pipeline: "bg-sky-100 text-sky-900",
  Workflow: "bg-emerald-100 text-emerald-900",
  Dashboard: "bg-rose-100 text-rose-900",
  Decision: "bg-pink-100 text-pink-900",
  Rules: "bg-fuchsia-100 text-fuchsia-900",
  Feedback: "bg-orange-100 text-orange-900",
  Governance: "bg-slate-200 text-slate-900",
  Gate: "bg-slate-900 text-white",
  Agent: "bg-slate-300 text-slate-900",
};

function emphasisForNode(
  node: ArchitectureNode,
  selectedNodeId: string,
  matchedNodeIds: Set<string>,
  emphasizedNodeIds: Set<string>,
  laneFilter: LaneId | "all",
  hasActiveFilters: boolean,
) {
  if (node.id === selectedNodeId) {
    return "selected";
  }

  if (laneFilter !== "all" && node.laneId === laneFilter) {
    return "focused";
  }

  if (emphasizedNodeIds.has(node.id) || matchedNodeIds.has(node.id)) {
    if (!hasActiveFilters && !emphasizedNodeIds.has(node.id)) {
      return "default";
    }

    return "focused";
  }

  if (!hasActiveFilters) {
    return "default";
  }

  return "muted";
}

function nodeCardClass(state: "selected" | "focused" | "default" | "muted") {
  if (state === "selected") {
    return "border-slate-900 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.16)]";
  }

  if (state === "focused") {
    return "border-slate-400/80 bg-white/98 shadow-[0_12px_30px_rgba(15,23,42,0.08)]";
  }

  if (state === "muted") {
    return "border-slate-200/60 bg-white/60 opacity-45";
  }

  return "border-slate-200 bg-white/88";
}

function NodeCard({
  node,
  selectedNodeId,
  onSelectNode,
  matchedNodeIds,
  emphasizedNodeIds,
  laneFilter,
  registerRef,
  hasActiveFilters,
}: {
  node: ArchitectureNode;
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
  matchedNodeIds: Set<string>;
  emphasizedNodeIds: Set<string>;
  laneFilter: LaneId | "all";
  registerRef: (id: string) => RefCallback<HTMLButtonElement>;
  hasActiveFilters: boolean;
}) {
  const state = emphasisForNode(
    node,
    selectedNodeId,
    matchedNodeIds,
    emphasizedNodeIds,
    laneFilter,
    hasActiveFilters,
  );

  const style: CSSProperties = {
    gridColumn: `${node.column} / span ${node.span}`,
    gridRow: `${node.row}`,
  };

  return (
    <motion.button
      layout
      ref={registerRef(node.id)}
      whileHover={{ y: state === "muted" ? 0 : -2 }}
      whileTap={{ scale: 0.995 }}
      onClick={() => onSelectNode(node.id)}
      className={`group relative z-20 flex min-h-[132px] flex-col rounded-[24px] border p-4 text-left transition duration-200 ${nodeCardClass(
        state,
      )} ${node.emphasis === "gate" ? "ring-2 ring-slate-900/10" : ""} ${
        node.emphasis === "core" ? "ring-2 ring-cyan-500/15" : ""
      } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40`}
      style={style}
      aria-pressed={node.id === selectedNodeId}
    >
      {node.emphasis === "gate" ? (
        <span className="absolute right-4 top-4 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[10px] font-semibold text-white">
          ◆
        </span>
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase ${
              badgeClasses[node.type]
            }`}
          >
            {node.type}
          </span>
          <div className="font-display text-base leading-tight text-slate-950">
            {node.title}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{node.summary}</p>
      <div className="mt-auto pt-3 text-[11px] font-medium tracking-[0.16em] uppercase text-slate-500">
        {node.details.length} fields / functions
      </div>
    </motion.button>
  );
}

function AnchorCard({
  anchor,
  registerRef,
}: {
  anchor: ArchitectureAnchor;
  registerRef: (id: string) => RefCallback<HTMLDivElement>;
}) {
  const style: CSSProperties = {
    gridColumn: `${anchor.column} / span ${anchor.span}`,
    gridRow: `${anchor.row}`,
  };

  return (
    <div
      ref={registerRef(anchor.id)}
      style={style}
      className="relative z-20 rounded-[22px] border border-dashed border-slate-400/60 bg-white/70 px-4 py-3"
    >
      <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-500">
        <Sparkles className="h-3.5 w-3.5" />
        Support Surface
      </div>
      <div className="mt-2 font-display text-sm text-slate-950">{anchor.title}</div>
      <p className="mt-2 text-xs leading-relaxed text-slate-600">{anchor.description}</p>
    </div>
  );
}

function laneOpacity(
  laneId: LaneId,
  selectedNodeId: string,
  matchedNodeIds: Set<string>,
  laneFilter: LaneId | "all",
  activeRelationshipIds: Set<string>,
  hasActiveFilters: boolean,
) {
  if (!hasActiveFilters) {
    return "";
  }

  if (laneFilter === laneId) {
    return "";
  }

  const selectedLane = nodesById[selectedNodeId]?.laneId;

  if (selectedLane === laneId) {
    return "";
  }

  const hasMatch = Array.from(matchedNodeIds).some(
    (nodeId) => nodesById[nodeId]?.laneId === laneId,
  );

  const isConnected = Array.from(activeRelationshipIds).some((relationshipId) => {
    const relationship = architectureBoardData.relationships.find(
      (item) => item.id === relationshipId,
    );

    if (!relationship) {
      return false;
    }

    const fromLane = nodesById[relationship.from]?.laneId;
    const toLane =
      nodesById[relationship.to]?.laneId ??
      architectureBoardData.anchors.find((anchor) => anchor.id === relationship.to)?.laneId;

    return fromLane === laneId || toLane === laneId;
  });

  return hasMatch || isConnected ? "" : "opacity-50";
}

export function ArchitectureBoard({
  selectedNodeId,
  onSelectNode,
  focusTargetId,
  focusRequestKey,
  matchedNodeIds,
  emphasizedNodeIds,
  laneFilter,
  activeRelationshipIds,
  hasActiveFilters,
}: ArchitectureBoardProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const elementsRef = useRef(new Map<string, HTMLElement>());
  const [positions, setPositions] = useState<Record<string, AnchorPosition>>({});
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const anchorsByLane = useMemo(() => {
    const map = new Map<LaneId, ArchitectureAnchor[]>();

    for (const anchor of architectureBoardData.anchors) {
      const current = map.get(anchor.laneId) ?? [];
      current.push(anchor);
      map.set(anchor.laneId, current);
    }

    return map;
  }, []);

  const registerRef = (id: string) => (element: HTMLElement | null) => {
    if (element) {
      elementsRef.current.set(id, element);
      return;
    }

    elementsRef.current.delete(id);
  };

  useLayoutEffect(() => {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    const update = () => {
      const contentRect = content.getBoundingClientRect();
      const nextPositions: Record<string, AnchorPosition> = {};

      elementsRef.current.forEach((element, id) => {
        const rect = element.getBoundingClientRect();
        const x = rect.left - contentRect.left;
        const y = rect.top - contentRect.top;

        nextPositions[id] = {
          x,
          y,
          width: rect.width,
          height: rect.height,
          centerX: x + rect.width / 2,
          centerY: y + rect.height / 2,
          top: y,
          right: x + rect.width,
          bottom: y + rect.height,
          left: x,
        };
      });

      setPositions(nextPositions);
      setDimensions({
        width: content.clientWidth,
        height: content.clientHeight,
      });
    };

    update();

    const observer = new ResizeObserver(() => update());
    observer.observe(content);

    elementsRef.current.forEach((element) => observer.observe(element));
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [matchedNodeIds, laneFilter, selectedNodeId]);

  useEffect(() => {
    if (!focusTargetId || !focusRequestKey) {
      return;
    }

    const element = elementsRef.current.get(focusTargetId);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    }
  }, [focusRequestKey, focusTargetId]);

  return (
    <div className="paper-panel overflow-hidden">
      <div className="flex flex-col gap-5 border-b border-slate-200/80 px-5 py-5 md:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-4xl space-y-2">
            <div className="eyebrow">Architecture Diagram View</div>
            <h2 className="font-display text-2xl tracking-tight text-slate-950">
              Persistent workflow board with visible operational, feedback, and governance flows
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 md:text-[15px]">
              The ontology lane is the system of record. Operational flow moves left-to-right,
              AAR feedback loops back to event configuration, and governance agents tune the
              persistent workflow between iterations.
            </p>
          </div>
          <div className="rounded-[22px] border border-slate-200 bg-white/80 p-4 text-sm text-slate-600">
            <div className="font-semibold text-slate-900">Board cues</div>
            <div className="mt-2 space-y-2">
              <div>Solid teal lines: operational workflow</div>
              <div>Dashed orange lines: AAR redesign loop</div>
              <div>Dashed slate lines: governance + agent optimization</div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5">
            <Focus className="h-4 w-4 text-cyan-700" />
            Ontology backbone is the center of gravity
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5">
            Closed-loop redesign is explicit
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5">
            Governance gates are separated from execution flow
          </div>
        </div>
      </div>

      <div className="overflow-auto px-3 py-3 md:px-4 md:py-4">
        <div ref={contentRef} className="board-surface relative min-w-[1240px] space-y-4 rounded-[28px] p-4">
          <ConnectionLayer
            width={dimensions.width}
            height={dimensions.height}
            positions={positions}
            relationships={architectureBoardData.relationships.filter((relationship) =>
              activeRelationshipIds.has(relationship.id),
            )}
            selectedNodeId={selectedNodeId}
            emphasizedNodeIds={emphasizedNodeIds}
          />

          {architectureBoardData.lanes.map((lane, index) => {
            const Icon = laneIcons[lane.icon];
            const laneNodes = architectureBoardData.nodes.filter(
              (node) => node.laneId === lane.id,
            );
            const laneAnchors = anchorsByLane.get(lane.id) ?? [];

            return (
              <motion.section
                key={lane.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.28 }}
                className={`grid grid-cols-[250px_minmax(0,1fr)] gap-4 rounded-[28px] border p-4 ${
                  laneSurfaceClasses[lane.theme]
                } ${lane.id === "backbone" ? "shadow-[0_18px_50px_rgba(8,145,178,0.12)]" : ""} ${laneOpacity(
                  lane.id,
                  selectedNodeId,
                  matchedNodeIds,
                  laneFilter,
                  activeRelationshipIds,
                  hasActiveFilters,
                )}`}
              >
                <div className="rounded-[24px] border border-white/70 bg-white/80 p-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-sm">
                      <Icon className="h-5 w-5 text-slate-800" />
                    </div>
                    <div className="space-y-2">
                      <div className="eyebrow">{lane.shortTitle}</div>
                      <h3 className="font-display text-lg leading-tight text-slate-950">
                        {lane.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {lane.description}
                  </p>
                  {lane.id === "backbone" ? (
                    <div className="mt-4 rounded-[20px] border border-cyan-200 bg-cyan-50 p-3 text-sm text-cyan-950">
                      Reusable enterprise products persist here across event iterations.
                    </div>
                  ) : null}
                  {lane.id === "aar" ? (
                    <div className="mt-4 rounded-[20px] border border-orange-200 bg-orange-50 p-3 text-sm text-orange-950">
                      This lane explicitly drives redesign requirements back into the next event.
                    </div>
                  ) : null}
                  {lane.id === "governance" ? (
                    <div className="mt-4 rounded-[20px] border border-slate-300 bg-slate-100 p-3 text-sm text-slate-800">
                      Boards govern the model; agents optimize the workflow between iterations.
                    </div>
                  ) : null}
                </div>

                <div
                  className="relative z-20 grid auto-rows-[minmax(84px,auto)] grid-cols-16 gap-3 rounded-[24px] border border-white/70 bg-white/52 p-3"
                >
                  {laneNodes.map((node) => (
                    <NodeCard
                      key={node.id}
                      node={node}
                      selectedNodeId={selectedNodeId}
                      onSelectNode={onSelectNode}
                      matchedNodeIds={matchedNodeIds}
                      emphasizedNodeIds={emphasizedNodeIds}
                      laneFilter={laneFilter}
                      registerRef={registerRef}
                      hasActiveFilters={hasActiveFilters}
                    />
                  ))}
                  {laneAnchors.map((anchor) => (
                    <AnchorCard key={anchor.id} anchor={anchor} registerRef={registerRef} />
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
