import {
  BarChart3,
  ClipboardList,
  Database,
  RotateCcw,
  ShieldCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { LaneIconName } from "../types/architecture";

export const laneIcons: Record<LaneIconName, LucideIcon> = {
  "clipboard-list": ClipboardList,
  database: Database,
  "bar-chart-3": BarChart3,
  workflow: Workflow,
  users: Users,
  "rotate-ccw": RotateCcw,
  "shield-check": ShieldCheck,
};

