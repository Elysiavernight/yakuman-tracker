import type { Stats } from "../../../types";

export function CommunityStats({
  stats,
  loading,
}: {
  stats: Stats;
  loading: boolean;
}) {
  const metrics = [
    { label: "Yakuman recorded", value: stats.total },
    { label: "Players", value: stats.players },
    { label: "Yakuman types", value: stats.unique },
    { label: "Double yakuman or higher", value: stats.doubles },
  ];

  return (
    <section
      className="mb-8 border-b border-line md:mb-10"
      aria-label="Community statistics"
    >
      <dl className="grid grid-cols-2 sm:grid-cols-4">
        {metrics.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col-reverse gap-1 border-line px-4 py-3 even:border-l max-sm:nth-[n+3]:border-t sm:border-l sm:px-6 sm:py-5 sm:first:border-l-0 sm:first:pl-0"
          >
            <dt className="text-xs text-secondary sm:text-sm">{label}</dt>
            <dd className="text-2xl leading-none font-medium sm:text-[28px]">
              {loading ? "—" : value.toLocaleString()}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
