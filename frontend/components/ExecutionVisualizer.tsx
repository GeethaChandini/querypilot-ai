type ExecutionVisualizerProps = {
  steps: string[];
};

export default function ExecutionVisualizer({
  steps,
}: ExecutionVisualizerProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <h2 className="font-semibold text-lg mb-6">
        Query Execution Flow
      </h2>

      <div className="flex flex-wrap items-center gap-3">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3"
          >
            <div className="px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
              {step}
            </div>

            {idx < steps.length - 1 && (
              <span className="text-zinc-600">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}