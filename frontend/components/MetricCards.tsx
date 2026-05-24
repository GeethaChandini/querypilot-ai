type MetricCardsProps = {
  metrics: {
    efficiency: number;
    latency: string;
    memory: string;
    risk: string;
  };
};

export default function MetricCards({
  metrics,
}: MetricCardsProps) {
  const cards = [
    {
      title: "Efficiency Score",
      value: `${metrics.efficiency}%`,
    },
    {
      title: "Latency",
      value: metrics.latency,
    },
    {
      title: "Memory Usage",
      value: metrics.memory,
    },
    {
      title: "Risk Level",
      value: metrics.risk,
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
        >
          <p className="text-sm text-zinc-400">
            {card.title}
          </p>

          <div className="mt-4 flex items-end justify-between">
            <h2 className="text-3xl font-bold">
              {card.value}
            </h2>

            <div className="h-2 w-20 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full w-2/3 bg-white rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}