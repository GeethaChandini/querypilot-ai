"use client";

import { useState } from "react";

import MetricCards from "../components/MetricCards";
import AnalysisPanel from "../components/AnalysisPanel";
import ExecutionVisualizer from "../components/ExecutionVisualizer";
import DiffViewer from "../components/DiffViewer";
import LoadingStages from "../components/LoadingStages";
import SqlEditor from "../components/SqlEditor";

export default function Page() {
  const [loading, setLoading] = useState(false);

  const [currentStage, setCurrentStage] =
    useState("Parsing Query...");

  const [metrics, setMetrics] = useState({
  efficiency: 0,
  latency: "--",
  memory: "--",
  risk: "--",
  });

  /*const [query, setQuery] = useState(`SELECT *
FROM orders o
JOIN customers c
ON o.customer_id = c.id
WHERE c.email LIKE '%gmail%'`);*/

  const [query, setQuery] = useState("");

  /*const issues = [
    {
      title: "Full Table Scan Detected",
      description:
        "Leading wildcard LIKE prevents index usage.",
      color:
        "bg-red-500/10 border-red-500/20 text-red-300",
    },
    {
      title: "SELECT * Inefficiency",
      description:
        "Explicit column selection recommended.",
      color:
        "bg-yellow-500/10 border-yellow-500/20 text-yellow-300",
    },
    {
      title: "Suggested Optimization",
      description:
        "Add composite indexes and avoid wildcard prefixes.",
      color:
        "bg-green-500/10 border-green-500/20 text-green-300",
    },
  ];*/
  const [issues, setIssues] = useState([]);

  /*const executionSteps = [
    "TABLE SCAN",
    "HASH JOIN",
    "SORT",
    "HIGH MEMORY",
  ];*/

  const [executionSteps, setExecutionSteps] = useState([]);

  /*const removedLines = [
    "SELECT *",
    "LIKE '%gmail%'",
  ];

  const addedLines = [
    "SELECT id, email",
    "LIKE 'gmail%'",
  ];*/

  const [removedLines, setRemovedLines] = useState([]);
  const [addedLines, setAddedLines] = useState([]);

const handleAnalyze = async () => {
  if (!query.trim()) return;

  setLoading(true);

  const stages = [
    "Parsing Query...",
    "Evaluating Execution Cost...",
    "Detecting Bottlenecks...",
    "Generating Optimizations...",
  ];

  for (const stage of stages) {
    setCurrentStage(stage);

    await new Promise((resolve) =>
      setTimeout(resolve, 500)
    );
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
        }),
      }
    );

    const data = await response.json();

    setMetrics({
      efficiency: data.efficiency_score,
      latency: data.latency_estimate,
      memory:
        data.efficiency_score > 70
          ? "Low"
          : "High",
      risk: data.risk_level,
    });

    setIssues(
      data.issues.map((issue: any) => ({
        ...issue,
        color:
          data.risk_level === "Critical"
            ? "bg-red-500/10 border-red-500/20 text-red-300"
            : "bg-yellow-500/10 border-yellow-500/20 text-yellow-300",
      }))
    );

    setExecutionSteps(data.execution_flow);

const originalLines = query
  .split("\n")
  .map(line => line.trim());

const optimizedLines = data.optimized_query
  .split("\n")
  .map(line => line.trim());

setRemovedLines(
  originalLines.filter(
    line => !optimizedLines.includes(line)
  )
);

setAddedLines(
  optimizedLines.filter(
    line => !originalLines.includes(line)
  )
);

  } catch (error) {
    console.error(error);
  }

  setLoading(false);
};

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              QueryPilot AI
            </h1>

            <p className="text-sm text-zinc-400 mt-1">
              AI-powered SQL Optimization Copilot
            </p>
          </div>

          <button
            onClick={handleAnalyze}
            className="px-4 py-2 rounded-xl bg-white text-black font-medium hover:opacity-90 transition"
          >
            {loading ? "Analyzing..." : "Analyze Query"}
          </button>
        </div>

        {/* Dashboard */}
        <MetricCards metrics={metrics} />

        {/* Main Grid */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {/* SQL Editor */}
          <SqlEditor
            query={query}
            setQuery={setQuery}
          />

          {/* AI Analysis */}
          <AnalysisPanel issues={issues} />

        </section>

        {/* Loading */}
        {loading && (
          <LoadingStages currentStage={currentStage} />
        )}

        {/* Bottom Visualizers */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <ExecutionVisualizer
            steps={executionSteps}
          />

          <DiffViewer
            removed={removedLines}
            added={addedLines}
          />

        </section>

      </div>
    </main>
  );
}