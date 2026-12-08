import type { Stats } from "../../../types";
import { useCatalog } from "../../../providers/catalog";
import { Icon } from "../../index";

export function TimelineSidebar({
  stats,
  addRecord,
  setType,
  type,
}: {
  stats: Stats;
  addRecord: () => void;
  setType: (value: string) => void;
  type: string;
}) {
  const { getYakuman } = useCatalog();
  const ranked = stats.types.filter((entry) => entry.count > 0).slice(0, 4);

  return (
    <aside className="grid gap-4" aria-label="Community logbook">
      <section className="hidden rounded-2xl border border-line bg-surface p-5 lg:block">
        <h3 className="text-lg">Log a winning hand</h3>
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          Start with the yakuman type. Add the tiles, a replay, or a screenshot if you have them.
        </p>
        <button className="button button-secondary mt-4" onClick={addRecord}>
          <Icon name="plus" /> Record a yakuman
        </button>
      </section>
      <section className="rounded-2xl border border-line bg-surface p-5">
        <h3 className="text-lg">Most recorded yakuman</h3>
        <p className="mt-1 text-xs text-muted">Select a hand to filter the timeline</p>
        {ranked.length ? (
          <ol className="mt-3 grid gap-1">
            {ranked.map((entry, index) => (
              <li key={entry.id}>
                <button
                  className="grid min-h-12 w-full gap-2 rounded-lg border border-transparent p-2 text-left text-sm text-secondary hover:bg-raised aria-pressed:border-line aria-pressed:bg-raised aria-pressed:text-content"
                  aria-pressed={type === entry.id}
                  onClick={() => setType(entry.id)}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span>{getYakuman(entry.id).name}</span>
                    <span className="text-content">{entry.count.toLocaleString()}</span>
                  </span>
                  <span className="block h-1 rounded-sm bg-inset" aria-hidden="true">
                    <span
                      className={`block h-full rounded-sm ${index === 0 ? "bg-accent" : "bg-muted"}`}
                      style={{ width: `${(entry.count / ranked[0]!.count) * 100}%` }}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 text-sm text-muted">No rankings yet</p>
        )}
      </section>
    </aside>
  );
}
