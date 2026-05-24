type DiffViewerProps = {
  removed: string[];
  added: string[];
};

export default function DiffViewer({
  removed,
  added,
}: DiffViewerProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <h2 className="font-semibold text-lg mb-6">
        Query Rewrite Diff
      </h2>

      <div className="space-y-3 font-mono text-sm">
        {removed.map((line, idx) => (
          <div
            key={idx}
            className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-red-300"
          >
            - {line}
          </div>
        ))}

        {added.map((line, idx) => (
          <div
            key={idx}
            className="rounded-lg bg-green-500/10 border border-green-500/20 p-3 text-green-300"
          >
            + {line}
          </div>
        ))}
      </div>
    </div>
  );
}