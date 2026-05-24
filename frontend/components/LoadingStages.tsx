type LoadingStagesProps = {
  currentStage: string;
};

export default function LoadingStages({
  currentStage,
}: LoadingStagesProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <h2 className="font-semibold text-lg mb-4">
        AI Processing
      </h2>

      <div className="space-y-3">
        {[
          "Parsing Query...",
          "Evaluating Execution Cost...",
          "Detecting Bottlenecks...",
          "Generating Optimizations...",
        ].map((stage) => (
          <div
            key={stage}
            className={`rounded-xl border px-4 py-3 transition-all duration-300 ${
              currentStage === stage
                ? "border-white bg-white/10 text-white"
                : "border-zinc-800 text-zinc-500"
            }`}
          >
            {stage}
          </div>
        ))}
      </div>
    </div>
  );
}