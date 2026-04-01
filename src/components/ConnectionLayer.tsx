import type {
  AnchorPosition,
  ArchitectureRelationship,
  RelationshipStyle,
} from "../types/architecture";

const relationshipStyles: Record<
  RelationshipStyle,
  { stroke: string; strokeWidth: number; dash?: string }
> = {
  primary: {
    stroke: "rgba(19, 78, 94, 0.72)",
    strokeWidth: 2.6,
  },
  feedback: {
    stroke: "rgba(194, 65, 12, 0.82)",
    strokeWidth: 3,
    dash: "10 8",
  },
  governance: {
    stroke: "rgba(51, 65, 85, 0.8)",
    strokeWidth: 2.5,
    dash: "5 6",
  },
  support: {
    stroke: "rgba(71, 85, 105, 0.36)",
    strokeWidth: 1.8,
    dash: "4 10",
  },
};

interface ConnectionLayerProps {
  width: number;
  height: number;
  positions: Record<string, AnchorPosition>;
  relationships: ArchitectureRelationship[];
  selectedNodeId: string;
  emphasizedNodeIds: Set<string>;
  showAllLabels?: boolean;
}

function buildPath(
  source: AnchorPosition,
  target: AnchorPosition,
  style: RelationshipStyle,
) {
  const deltaX = target.centerX - source.centerX;
  const deltaY = target.centerY - source.centerY;
  const isFeedbackLoop = style === "feedback" && deltaY < 0;

  if (isFeedbackLoop) {
    const startX = source.centerX;
    const startY = source.top + 8;
    const endX = target.centerX;
    const endY = target.bottom - 8;
    const offsetY = Math.max(80, Math.abs(deltaY) * 0.5);

    return `M ${startX} ${startY}
      C ${startX} ${startY - offsetY},
        ${endX} ${endY + offsetY},
        ${endX} ${endY}`;
  }

  const leftToRight = deltaX >= 0;
  const startX = leftToRight ? source.right - 8 : source.left + 8;
  const startY = source.centerY;
  const endX = leftToRight ? target.left + 8 : target.right - 8;
  const endY = target.centerY;
  const control = Math.max(56, Math.min(Math.abs(deltaX) * 0.42, 180));

  return `M ${startX} ${startY}
    C ${startX + (leftToRight ? control : -control)} ${startY},
      ${endX - (leftToRight ? control : -control)} ${endY},
      ${endX} ${endY}`;
}

function midpoint(source: AnchorPosition, target: AnchorPosition, style: RelationshipStyle) {
  if (style === "feedback" && target.centerY < source.centerY) {
    return {
      x: (source.centerX + target.centerX) / 2,
      y: Math.min(source.top, target.top) - 24,
    };
  }

  return {
    x: (source.centerX + target.centerX) / 2,
    y: (source.centerY + target.centerY) / 2 - 10,
  };
}

export function ConnectionLayer({
  width,
  height,
  positions,
  relationships,
  selectedNodeId,
  emphasizedNodeIds,
  showAllLabels = false,
}: ConnectionLayerProps) {
  if (!width || !height) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <defs>
        <marker
          id="architecture-arrow"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="8"
          markerHeight="8"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(15, 23, 42, 0.7)" />
        </marker>
      </defs>

      {relationships.map((relationship) => {
        const source = positions[relationship.from];
        const target = positions[relationship.to];

        if (!source || !target) {
          return null;
        }

        const style = relationshipStyles[relationship.style];
        const active =
          relationship.from === selectedNodeId ||
          relationship.to === selectedNodeId ||
          (emphasizedNodeIds.has(relationship.from) &&
            emphasizedNodeIds.has(relationship.to));

        const point = midpoint(source, target, relationship.style);

        return (
          <g key={relationship.id}>
            <path
              d={buildPath(source, target, relationship.style)}
              fill="none"
              stroke={style.stroke}
              strokeDasharray={style.dash}
              strokeWidth={active ? style.strokeWidth + 0.8 : style.strokeWidth}
              opacity={active ? 1 : relationship.style === "support" ? 0.32 : 0.52}
              markerEnd="url(#architecture-arrow)"
            />
            {relationship.style !== "support" && (showAllLabels || active) ? (
              <g transform={`translate(${point.x}, ${point.y})`}>
                <rect
                  x={-62}
                  y={-12}
                  width={124}
                  height={24}
                  rx={12}
                  fill="rgba(248, 250, 252, 0.94)"
                  stroke="rgba(148, 163, 184, 0.32)"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-slate-700 text-[10px] font-medium tracking-[0.14em] uppercase"
                >
                  {relationship.label}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
