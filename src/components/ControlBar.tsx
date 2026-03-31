import { Grid3X3, ListFilter, Printer, Search } from "lucide-react";
import { startTransition } from "react";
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
}: ControlBarProps) {
  return (
    <div className="paper-panel p-5 md:p-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="max-w-3xl">
            <div className="eyebrow">Filters + Navigation</div>
            <h2 className="mt-2 font-display text-2xl tracking-tight text-slate-950">
              Focus the architecture without losing the full system context
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-[15px]">
              Search by node purpose, filter by lane or node type, switch between the diagram and
              briefing detail views, or recenter directly on the ontology core.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onViewModeChange("diagram")}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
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
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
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
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-900 transition hover:border-cyan-400"
            >
              Recenter on ontology core
            </button>
            <button
              onClick={onPrint}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300"
            >
              <Printer className="h-4 w-4" />
              Print brief
            </button>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="space-y-5">
            <label className="flex flex-col gap-2">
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
                  placeholder="Search nodes, details, decision triggers, apps, governance..."
                  className="h-12 w-full rounded-[18px] border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-slate-400"
                />
              </span>
            </label>

            <div className="space-y-3">
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
                Lane focus
              </div>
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
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
                Node type filters
              </div>
              <div className="text-xs font-medium text-slate-500">
                {matchedCount} focused nodes
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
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
          </div>
        </div>
      </div>
    </div>
  );
}

