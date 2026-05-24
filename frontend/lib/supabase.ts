import { createClient } from "@supabase/supabase-js";
import type { QueryHistory, AnalysisResult } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// ── Query History helpers ────────────────────

export async function saveQueryHistory(
  original: string,
  result: AnalysisResult,
): Promise<void> {
  const { error } = await supabase.from("query_history").insert({
    original_query: original,
    optimized_query: result.optimized_query,
    efficiency_score: result.efficiency_score,
    risk_score:
      result.risk_level === "critical"
        ? 100
        : result.risk_level === "high"
          ? 75
          : result.risk_level === "medium"
            ? 40
            : 15,
  });

  if (error) {
    console.error("Supabase insert error:", error.message);
  }
}

export async function fetchQueryHistory(
  limit = 10,
): Promise<QueryHistory[]> {
  const { data, error } = await supabase
    .from("query_history")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Supabase fetch error:", error.message);
    return [];
  }

  return data ?? [];
}