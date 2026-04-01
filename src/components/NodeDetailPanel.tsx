import { ArrowRight, CircleDot, Link2, MoveRight } from "lucide-react";
import { useState } from "react";
import { lanesById, nodesById, architectureBoardData } from "../data/architecture";
import type { ArchitectureRelationship, NodeWithLane } from "../types/architecture";

interface NodeDetailPanelProps {
  node: NodeWithLane;
  onSelectNode: (nodeId: string) => void;
  onFocusOntology: () => void;
  activeRelationshipIds: Set<string>;
}

function relationshipDisplayTitle(id: string) {
  const node = nodesById[id];

  if (node) {
    return node.title;
  }

  return architectureBoardData.anchors.find((anchor) => anchor.id === id)?.title ?? id;
}

function isNodeReference(id: string) {
  return id in nodesById;
}

function RelationshipList({
  title,
  relationships,
  orientation,
  onSelectNode,
  collapsed,
  onToggle,
}: {
  title: string;
  relationships: ArchitectureRelationship[];
  orientation: "upstream" | "downstream";
  onSelectNode: (nodeId: string) => void;
  collapsed?: boolean;
  onToggle?: () => void;
}) {
  if (relationships.length === 0) {
    return null;
  }

  const visibleRelationships = collapsed ? relationships.slice(0, 3) : relationships;
  const hiddenCount = relationships.length - visibleRelationships.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
          {title}
        </div>
        {onToggle && relationships.length > 3 ? (
          <button
            onClick={onToggle}
            className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500"
          >
            {collapsed ? `Show ${hiddenCount} more` : "Show less"}
          </button>
        ) : null}
      </div>

      <div className="space-y-2">
        {visibleRelationships.map((relationship) => {
          const relatedId =
            orientation === "upstream" ? relationship.from : relationship.to;
          const label = relationshipDisplayTitle(relatedId);
          const clickable = isNodeReference(relatedId);

          if (!clickable) {
            return (
              <div
                key={relationship.id}
                className="rounded-[18px] border border-dashed border-slate-300 bg-slate-50 px-3 py-3 text-sm text-slate-700"
              >
                <div className="font-medium text-slate-900">{label}</div>
                <div className="mt-1 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-500">
                  <MoveRight className="h-3.5 w-3.5" />
                  {relationship.label}
                </div>
              </div>
            );
          }

          return (
            <button
              key={relationship.id}
              onClick={() => onSelectNode(relatedId)}
              className="flex w-full items-start justify-between gap-3 rounded-[18px] border border-slate-200 bg-white px-3 py-3 text-left transition hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40"
            >
              <div>
                <div className="font-medium text-slate-900">{label}</div>
                <div className="mt-1 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-500">
                  <MoveRight className="h-3.5 w-3.5" />
                  {relationship.label}
                </div>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 text-slate-400" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function NodeDetailPanel({
  node,
  onSelectNode,
  onFocusOntology,
  activeRelationshipIds,
}: NodeDetailPanelProps) {
  const [showAllDetails, setShowAllDetails] = useState(false);
  const [showAllUpstream, setShowAllUpstream] = useState(false);
  const [showAllDownstream, setShowAllDownstream] = useState(false);
  const activeRelationships = architectureBoardData.relationships.filter((relationship) =>
    activeRelationshipIds.has(relationship.id),
  );

  const upstream = activeRelationships.filter((relationship) => relationship.to === node.id);
  const downstream = activeRelationships.filter((relationship) => relationship.from === node.id);
  const lane = lanesById[node.laneId];
  const visibleDetails = showAllDetails ? node.details : node.details.slice(0, 4);
  const hiddenDetailCount = node.details.length - visibleDetails.length;

  return (
    <div className="space-y-5">
      <section className="paper-panel p-5">
        <div className="eyebrow">Selected Node</div>
        <h2 className="mt-2 font-display text-2xl tracking-tight text-slate-950">
          {node.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{node.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-slate-600">
            {lane.title}
          </span>
          <span className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-slate-600">
            {node.type}
          </span>
          <span className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-slate-600">
            {upstream.length} in / {downstream.length} out
          </span>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-slate-500">
              Fields / functions
            </div>
            {node.details.length > 4 ? (
              <button
                onClick={() => setShowAllDetails((current) => !current)}
                className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500"
              >
                {showAllDetails ? "Show less" : `Show ${hiddenDetailCount} more`}
              </button>
            ) : null}
          </div>
          <ul className="mt-3 space-y-2">
            {visibleDetails.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-3 rounded-[18px] border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700"
              >
                <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onFocusOntology}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-cyan-300 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-900 transition hover:border-cyan-400"
        >
          <Link2 className="h-4 w-4" />
          Recenter on ontology core
        </button>
      </section>

      <section className="paper-panel p-5">
        <div className="eyebrow">Connected Flow</div>
        <h3 className="mt-2 font-display text-xl tracking-tight text-slate-950">
          Connected context
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Move through the surrounding flow without losing the selected node.
        </p>

        <div className="mt-5 space-y-5">
          <RelationshipList
            title="Upstream inputs"
            relationships={upstream}
            orientation="upstream"
            onSelectNode={onSelectNode}
            collapsed={!showAllUpstream}
            onToggle={() => setShowAllUpstream((current) => !current)}
          />
          <RelationshipList
            title="Downstream outputs"
            relationships={downstream}
            orientation="downstream"
            onSelectNode={onSelectNode}
            collapsed={!showAllDownstream}
            onToggle={() => setShowAllDownstream((current) => !current)}
          />
        </div>
      </section>
    </div>
  );
}
