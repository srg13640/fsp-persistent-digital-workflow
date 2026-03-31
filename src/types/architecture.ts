export type ArchitectureViewMode = "diagram" | "detail";

export type LaneId =
  | "scenario"
  | "backbone"
  | "simulation"
  | "workflow"
  | "decision"
  | "aar"
  | "governance";

export type NodeType =
  | "Input"
  | "Control"
  | "Ontology"
  | "Analytics"
  | "Transform"
  | "Pipeline"
  | "Workflow"
  | "Dashboard"
  | "Decision"
  | "Rules"
  | "Feedback"
  | "Governance"
  | "Gate"
  | "Agent";

export type LaneIconName =
  | "clipboard-list"
  | "database"
  | "bar-chart-3"
  | "workflow"
  | "users"
  | "rotate-ccw"
  | "shield-check";

export type RelationshipStyle = "primary" | "feedback" | "governance" | "support";

export interface BoardPlacement {
  column: number;
  row: number;
  span: number;
}

export interface ArchitectureNode extends BoardPlacement {
  id: string;
  laneId: LaneId;
  title: string;
  type: NodeType;
  summary: string;
  details: string[];
  aliases?: string[];
  emphasis?: "default" | "core" | "gate";
}

export interface ArchitectureAnchor extends BoardPlacement {
  id: string;
  laneId: LaneId;
  title: string;
  description: string;
}

export interface ArchitectureLane {
  id: LaneId;
  title: string;
  shortTitle: string;
  description: string;
  icon: LaneIconName;
  theme: "amber" | "cyan" | "indigo" | "emerald" | "rose" | "orange" | "slate";
  emphasis?: "core" | "loop" | "governance";
}

export interface ArchitectureRelationship {
  id: string;
  from: string;
  to: string;
  label: string;
  style: RelationshipStyle;
}

export interface ArchitectureBoardData {
  title: string;
  subtitle: string;
  executiveFraming: string;
  lanes: ArchitectureLane[];
  nodes: ArchitectureNode[];
  anchors: ArchitectureAnchor[];
  relationships: ArchitectureRelationship[];
}

export interface NodeWithLane extends ArchitectureNode {
  lane: ArchitectureLane;
}

export interface AnchorPosition {
  x: number;
  y: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  top: number;
  right: number;
  bottom: number;
  left: number;
}

