import type { ReactNode } from "react";
import type { Post, Stats } from "../../types";
import { useCatalog } from "../../providers/catalog";
import { Empty, Icon } from "../../components/index";
import { Loading, ErrorState } from "../../components/Feedback/Feedback";
import { HomeHero } from "../../components/home/HomeHero/HomeHero";
import { CommunityStats } from "../../components/home/CommunityStats/CommunityStats";
import { TimelineSidebar } from "../../components/home/TimelineSidebar/TimelineSidebar";

export function HomePage({
  posts,
  stats,
  loading,
  error,
  refresh,
  platform,
  setPlatform,
  type,
  setType,
  sort,
  setSort,
  addRecord,
  postCard,
}: {
  posts: Post[];
  stats: Stats;
  loading: boolean;
  error: string;
  refresh: () => void;
  platform: string;
  setPlatform: (value: string) => void;
  type: string;
  setType: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  addRecord: () => void;
  postCard: (post: Post) => ReactNode;
}) {
  const { yakumans, platforms } = useCatalog();
  let filtered = posts.filter(
    (p) =>
      (!platform || p.platform === platform) &&
      (!type || p.types.includes(type)),
  );
  if (sort === "oldest") filtered = [...filtered].reverse();
  return (
    <>
      <HomeHero addRecord={addRecord} />
      <CommunityStats stats={stats} loading={loading} />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl">Community timeline</h2>
            <select
              className="min-h-9 shrink-0 bg-surface py-1 text-sm max-sm:min-h-11"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort records"
            >
              <option value="recent">Most recent</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <div
              className="segmented"
              role="group"
              aria-label="Filter by platform"
            >
              {[
                ["", "All tables"],
                ...platforms.map((platform) => [platform, platform] as const),
              ].map(([value, label]) => (
                <button
                  key={value}
                  className="segment"
                  aria-pressed={platform === value}
                  onClick={() => setPlatform(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <select
              className="min-h-9 w-40 bg-surface py-1 text-sm max-sm:min-h-11"
              aria-label="Filter by yakuman"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="">All yakuman</option>
              {yakumans.map((y) => (
                <option value={y.id} key={y.id}>
                  {y.name}
                </option>
              ))}
            </select>
          </div>
          {loading ? (
            <Loading />
          ) : error ? (
            <ErrorState error={error} retry={refresh} />
          ) : filtered.length ? (
            <div className="grid gap-5">
              {filtered.map(postCard)}
              <p className="my-2 border-t border-line pt-4 text-center text-xs text-muted">
                End of timeline
              </p>
            </div>
          ) : (
            <Empty
              title={
                posts.length
                   ? "No matching hands"
                   : "No yakuman recorded yet"
              }
              text={
                posts.length
                   ? "Try a different platform or yakuman type"
                   : "Record a winning hand to start the timeline"
              }
              action={
                posts.length ? (
                  <button
                     className="button button-secondary"
                    onClick={() => {
                      setPlatform("");
                      setType("");
                    }}
                  >
                    Clear filters
                  </button>
                ) : (
                  <button
                     className="button button-primary"
                    onClick={addRecord}
                  >
                     <Icon name="plus" />
                    Record a yakuman
                  </button>
                )
              }
            />
          )}
        </section>
        <TimelineSidebar
          stats={stats}
          addRecord={addRecord}
          setType={setType}
          type={type}
        />
      </div>
    </>
  );
}
