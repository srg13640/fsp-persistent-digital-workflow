import { Filter, Grid3X3, ListFilter, Printer, Search, X } from "lucide-react";
import { startTransition, useState } from "react";
import { architectureBoardData, nodeTypes } from "../data/architecture";
import type { ArchitectureViewMode, LaneId, NodeType } from "../types/architecture";

interface ControlBarProps {
  query: string;
  onQueryChange: (next: string) => void;
  laneFilter: LaneId | "all";
  onLaneFilterChange: (laneId: LaneId | "all") => void;
  activeTypes: Set<NodeType>;
  onToggleType: (type: NodeType) => void;
  viewMode: ArchitectureViewMode;
  onViewModeChange: (viewMode: ArchitectureViewMode) => void;
  onRecenter: () => void;
  onPrint: () => void;
  matchedCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const typeChipClasses: Record<NodeType, string> = {
  Input: "border-amber-300 bg-amber-50 text-amber-900",
  Control: "border-yellow-300 bg-yellow-50 text-yellow-900",
  Ontology: "border-cyan-300 bg-cyan-50 text-cyan-900",
  Analytics: "border-indigo-300 bg-indigo-50 text-indigo-900",
  Transform: "border-blue-300 bg-blue-50 text-blue-900",
  Pipeline: "border-sky-300 bg-sky-50 text-sky-900",
  Workflow: "border-emerald-300 bg-emerald-50 text-emerald-900",
  Dashboard: "border-rose-300 bg-rose-50 text-rose-900",
  Decision: "border-pink-300 bg-pink-50 text-pink-900",
  Rules: "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-900",
  Feedback: "border-orange-300 bg-orange-50 text-orange-900",
  Governance: "border-slate-300 bg-slate-100 text-slate-900",
  Gate: "border-slate-400 bg-slate-900 text-white",
  Agent: "border-slate-400 bg-slate-200 text-slate-900",
};

export function ControlBar({
  query,
  onQueryChange,
  laneFilter,
  onLaneFilterChange,
  activeTypes,
  onToggleType,
  viewMode,
  onViewModeChange,
  onRecenter,
  onPrint,
  matchedCount,
  totalCount,
  hasActiveFilters,
  onClearFilters,
}: ControlBarProps) {
  const [showTypeFilters, setShowTypeFilters] = useState(false);
  const typeFiltersVisible = showTypeFilters || activeTypes.size > 0;

  return (
    <div className="paper-panel p-4 md:p-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <label className="flex w-full max-w-2xl flex-col gap-2">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
              Search architecture
            </span>
            <span className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) =>
                  startTransition(() => onQueryChange(event.target.value))
                }
                placeholder="Search nodes, products, decision triggers, governance..."
                className="h-12 w-full rounded-[18px] border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-slate-400"
              />
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onViewModeChange("diagram")}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                viewMode === "diagram"
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              <Grid3X3 className="h-4 w-4" />
              Diagram view
            </button>
            <button
              onClick={() => onViewModeChange("detail")}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                viewMode === "detail"
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              <ListFilter className="h-4 w-4" />
              Detail view
            </button>
            <button
              onClick={onRecenter}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300 bg-cyan-50 px-3.5 py-2 text-sm font-medium text-cyan-900 transition hover:border-cyan-400"
            >
              Recenter on ontology core
            </button>
            <button
              onClick={onPrint}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300"
            >
              <Printer className="h-4 w-4" />
              Print brief
            </button>
            {hasActiveFilters ? (
              <button
                onClick={onClearFilters}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400"
              >
                <X className="h-4 w-4" />
                Clear filters
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-[24px] border border-slate-200/80 bg-white/55 p-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onLaneFilterChange("all")}
                className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                  laneFilter === "all"
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                All lanes
              </button>
              {architectureBoardData.lanes.map((lane) => (
                <button
                  key={lane.id}
                  onClick={() => onLaneFilterChange(lane.id)}
                  className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                    laneFilter === lane.id
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {lane.shortTitle}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowTypeFilters((current) => !current)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                  typeFiltersVisible
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
                aria-pressed={typeFiltersVisible}
              >
                <Filter className="h-4 w-4" />
                Node types
              </button>
              <div className="text-xs font-medium text-slate-500">
                {hasActiveFilters
                  ? `${matchedCount} of ${totalCount} nodes in focus`
                  : `All ${totalCount} nodes visible`}
              </div>
            </div>
          </div>

          <div className="rounded-[18px] border border-slate-200/80 bg-white/70 px-3 py-2 text-xs text-slate-600 lg:hidden">
            Detail view is the default on phones. Switch to diagram view when you want the full board.
          </div>

          {typeFiltersVisible ? (
            <div className="flex flex-wrap gap-2 border-t border-slate-200/80 pt-3">
              {nodeTypes.map((type) => {
                const active = activeTypes.has(type);

                return (
                  <button
                    key={type}
                    onClick={() => onToggleType(type)}
                    className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                      active
                        ? typeChipClasses[type]
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                    aria-pressed={active}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
