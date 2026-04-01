import { motion } from "framer-motion";
import { ExternalLink, Focus } from "lucide-react";
import { architectureBoardData } from "../data/architecture";
import type { ArchitectureLane, ArchitectureNode, LaneId } from "../types/architecture";
import { laneIcons } from "./iconMap";

interface ArchitectureDetailViewProps {
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
  matchedNodeIds: Set<string>;
  laneFilter: LaneId | "all";
  hasActiveFilters: boolean;
}

function laneVisible(
  lane: ArchitectureLane,
  matchedNodeIds: Set<string>,
  laneFilter: LaneId | "all",
  hasActiveFilters: boolean,
) {
  if (laneFilter !== "all" && lane.id !== laneFilter) {
    return false;
  }

  if (!hasActiveFilters) {
    return true;
  }

  return architectureBoardData.nodes.some(
    (node) => node.laneId === lane.id && matchedNodeIds.has(node.id),
  );
}

function nodeVisible(
  node: ArchitectureNode,
  matchedNodeIds: Set<string>,
  hasActiveFilters: boolean,
) {
  if (!hasActiveFilters) {
    return true;
  }

  return matchedNodeIds.has(node.id);
}

export function ArchitectureDetailView({
  selectedNodeId,
  onSelectNode,
  matchedNodeIds,
  laneFilter,
  hasActiveFilters,
}: ArchitectureDetailViewProps) {
  const visibleLanes = architectureBoardData.lanes.filter((lane) =>
    laneVisible(lane, matchedNodeIds, laneFilter, hasActiveFilters),
  );

  return (
    <div className="paper-panel overflow-hidden">
      <div className="border-b border-slate-200/80 px-5 py-4 md:px-6">
        <div className="eyebrow">Architecture Detail View</div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-[15px]">
          Compact lane-by-lane inventory for workshops, reviews, and briefing prep.
        </p>
      </div>

      <div className="space-y-4 p-4 md:p-6">
        {visibleLanes.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <div className="font-display text-2xl text-slate-950">
              No nodes match the current filters
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear the query or relax the lane and type filters to restore the full architecture
              inventory.
            </p>
          </div>
        ) : null}

        {visibleLanes.map((lane, index) => {
          const Icon = laneIcons[lane.icon];
          const laneNodes = architectureBoardData.nodes.filter(
            (node) =>
              node.laneId === lane.id &&
              nodeVisible(node, matchedNodeIds, hasActiveFilters),
          );

          return (
            <motion.section
              key={lane.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className="rounded-[28px] border border-slate-200 bg-white/85 p-5 shadow-sm"
            >
              <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-2.5">
                    <Icon className="h-5 w-5 text-slate-800" />
                  </div>
                  <div>
                    <div className="eyebrow">{lane.shortTitle}</div>
                    <h3 className="mt-1 font-display text-lg text-slate-950">{lane.title}</h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                      {lane.description}
                    </p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-slate-600">
                  <Focus className="h-3.5 w-3.5" />
                  {laneNodes.length} nodes
                </div>
              </div>

              <div className="mt-4 grid gap-4 xl:grid-cols-2">
                {laneNodes.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => onSelectNode(node.id)}
                    className={`rounded-[24px] border p-4 text-left transition ${
                      node.id === selectedNodeId
                        ? "border-slate-900 bg-slate-50 shadow-sm"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
                          {node.type}
                        </div>
                        <div className="mt-1 font-display text-lg text-slate-950">
                          {node.title}
                        </div>
                      </div>
                      <ExternalLink className="mt-1 h-4 w-4 text-slate-400" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{node.summary}</p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {node.details.slice(0, 4).map((detail) => (
                        <li
                          key={detail}
                          className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2"
                        >
                          {detail}
                        </li>
                      ))}
                      {node.details.length > 4 ? (
                        <li className="rounded-2xl border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-slate-500">
                          + {node.details.length - 4} more in selected node panel
                        </li>
                      ) : null}
                    </ul>
                  </button>
                ))}
              </div>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}
