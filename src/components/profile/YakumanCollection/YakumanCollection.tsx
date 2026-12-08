import type { Post } from "../../../types";
import { useCatalog } from "../../../providers/catalog";
import { Icon } from "../../../components/index";

export function YakumanCollection({ posts }: { posts: Post[] }) {
  const { yakumans } = useCatalog();
  return (
    <section aria-labelledby="yakuman-collection">
      <h2 id="yakuman-collection" className="mb-4 text-2xl">Yakuman collection</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {yakumans.map((y) => {
          const count = posts.filter((p) => p.types.includes(y.id)).length;
          return (
            <div
              className="flex min-w-0 flex-col rounded-xl border border-line bg-surface p-3 data-[collected=false]:border-dashed data-[collected=false]:bg-transparent sm:p-4"
              data-collected={count > 0}
              key={y.id}
            >
              <span lang="ja" className="mb-2 text-xs text-muted">{y.japanese}</span>
              <h3 className="text-sm [overflow-wrap:anywhere]">{y.name}</h3>
              <p className="mt-1 mb-3 text-xs text-muted">{y.english}</p>
              <span className="mt-auto flex items-center gap-2 text-xs text-secondary">
                {count > 0 && <Icon name="check" className="shrink-0" />}
                {count > 0 ? `${count.toLocaleString()} collected` : "Not collected"}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
