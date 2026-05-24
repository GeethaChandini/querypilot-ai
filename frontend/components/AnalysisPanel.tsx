type AnalysisPanelProps = {
  issues: {
    title: string;
    description: string;
    color: string;
  }[];
};

export default function AnalysisPanel({
  issues,
}: AnalysisPanelProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 min-h-[420px]">
      <h2 className="font-semibold text-lg mb-4">
        AI Analysis
      </h2>

      <div className="space-y-4">
        {issues.map((issue, idx) => (
          <div
            key={idx}
            className={`rounded-xl border p-4 ${issue.color}`}
          >
            <p className="font-medium">
              {issue.title}
            </p>

            <p className="text-sm text-zinc-300 mt-1">
              {issue.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}