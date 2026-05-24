// ─────────────────────────────────────────────
//  QueryPilot AI — Shared TypeScript Types
// ─────────────────────────────────────────────

// ── API Response ──────────────────────────────

export type RiskLevel = "low" | "medium" | "high" | "critical";
export type Severity = "info" | "warning" | "error" | "critical";
export type NodeType = "scan" | "join" | "sort" | "filter" | "index" | "hash" | "output";
export type NodeStatus = "default" | "danger" | "success" | "active";

export interface Issue {
  type: string;
  description: string;
  severity: Severity;
  line?: number;
}

export interface IndexRecommendation {
  table: string;
  columns: string[];
  type: "btree" | "hash" | "gin" | "gist";
  reason: string;
  impact: "low" | "medium" | "high";
}

export interface ScalePrediction {
  rows_10k: {
    latency: string;
    memory: string;
    notes: string;
  };
  rows_1m: {
    latency: string;
    memory: string;
    notes: string;
  };
  rows_10m: {
    latency: string;
    memory: string;
    notes: string;
  };
}

export interface ExecutionNode {
  id: string;
  label: string;
  type: NodeType;
  status: NodeStatus;
  description?: string;
}

export interface DiffChange {
  type: "removed" | "added" | "unchanged";
  original: string;
  optimized: string;
  explanation?: string;
}

export interface AnalysisResult {
  risk_level: RiskLevel;
  efficiency_score: number;        // 0–100
  latency_estimate: string;
  index_usage_score: number;       // 0–100
  memory_impact: string;
  scalability_score: number;       // 0–100
  issues: Issue[];
  optimized_query: string;
  optimization_summary: string;
  index_recommendations: IndexRecommendation[];
  scale_prediction: ScalePrediction;
  execution_flow: ExecutionNode[];
  diff_changes: DiffChange[];
}

// ── Supabase — Query History ──────────────────

export interface QueryHistory {
  id: string;
  original_query: string;
  optimized_query: string;
  efficiency_score: number;
  risk_score: number;
  created_at: string;
}

// ── UI State ──────────────────────────────────

export type LoadingStage =
  | "idle"
  | "parsing"
  | "evaluating"
  | "detecting"
  | "optimizing"
  | "done"
  | "error";

export const LOADING_STAGES: Record<
  Exclude<LoadingStage, "idle" | "done" | "error">,
  { label: string; description: string; step: number }
> = {
  parsing: {
    label: "Parsing Query",
    description: "Tokenizing SQL and building AST...",
    step: 1,
  },
  evaluating: {
    label: "Evaluating Cost",
    description: "Estimating query planner cost model...",
    step: 2,
  },
  detecting: {
    label: "Detecting Bottlenecks",
    description: "Scanning for full table scans, missing indexes...",
    step: 3,
  },
  optimizing: {
    label: "Generating Optimizations",
    description: "Rewriting query and building index suggestions...",
    step: 4,
  },
};

// ── Helpers ───────────────────────────────────

export function getRiskColor(risk: RiskLevel): string {
  switch (risk) {
    case "low":      return "success";
    case "medium":   return "warning";
    case "high":     return "danger";
    case "critical": return "danger";
  }
}

export function getSeverityColor(severity: Severity): string {
  switch (severity) {
    case "info":     return "info";
    case "warning":  return "warning";
    case "error":    return "danger";
    case "critical": return "danger";
  }
}

export function getScoreColor(score: number): string {
  if (score >= 75) return "success";
  if (score >= 45) return "warning";
  return "danger";
}