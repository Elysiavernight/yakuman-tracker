import { useState } from "react";
import type { Post, Stats } from "../../types";
import { useCatalog } from "../../providers/catalog";
import { Avatar, Empty, Icon } from "../../components/index";
import { Loading, ErrorState } from "../../components/Feedback/Feedback";

const modes = [
  ["players", "Top players"],
  ["types", "Most collected"],
  ["specific", "By yakuman"],
] as const;

const rankingRow = "grid grid-cols-[32px_minmax(0,1fr)_60px_24px] items-center gap-2 px-3 py-3 text-left sm:grid-cols-[56px_minmax(0,1fr)_88px_112px] sm:gap-4 sm:px-5";

const podiumPlaces = [
  { label: "1st", medal: "🥇", column: "col-start-2", step: "h-24 border-[#d7a74c] from-[#f8df97] to-[#c99331] text-[#382307] sm:h-28", trophy: { cup: "#ffcd55", trim: "#86520c" } },
  { label: "2nd", medal: "🥈", column: "col-start-1", step: "h-20 border-[#a6afb9] from-[#ebeff4] to-[#a4aebb] text-[#27313c] sm:h-22", trophy: { cup: "#e1e8ef", trim: "#59697b" } },
  { label: "3rd", medal: "🥉", column: "col-start-3", step: "h-16 border-[#b17c51] from-[#e8bc94] to-[#ba8257] text-[#331e12] sm:h-18", trophy: { cup: "#dd9b69", trim: "#763d21" } },
] as const;

function PodiumTrophy({ cup, trim }: { cup: string; trim: string }) {
  return (
    <svg viewBox="0 0 32 32" className="size-7 sm:size-8" aria-hidden="true">
      <path d="M9 7H3v3a6 6 0 0 0 7 6m13-9h6v3a6 6 0 0 1-7 6" fill="none" stroke={trim} strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 19h4v5l3 2v2H11v-2l3-2z" fill={cup} stroke={trim} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 4h16v8a8 8 0 0 1-16 0z" fill={cup} stroke={trim} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11.5 8v4a4.5 4.5 0 0 0 2 3.75" fill="none" stroke="white" strokeOpacity=".75" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="8" y="26" width="16" height="4" rx="1" fill={trim} />
    </svg>
  );
}

function Rank({ index }: { index: number }) {
  const place = podiumPlaces[index];
  return place ? (
    <span className="text-lg leading-none">
      <span aria-hidden="true">{place.medal}</span>
      <span className="sr-only">{place.label} place</span>
    </span>
  ) : (
    <span className="text-xs text-muted">{(index + 1).toLocaleString()}</span>
  );
}

export function LeaderboardPage({
  posts,
  stats,
  loading,
  error,
  retry,
  onProfile,
}: {
  posts: Post[];
  stats: Stats;
  loading: boolean;
  error: string;
  retry: () => void;
  onProfile: (id: string) => void;
}) {
  const { yakumans, getYakuman } = useCatalog();
  const [mode, setMode] = useState<(typeof modes)[number][0]>("players");
  const [specific, setSpecific] = useState(yakumans[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const leaders = stats.leaders
    .map((l) => ({
      ...l,
      count:
        mode === "specific"
          ? posts.filter((p) => p.userId === l.user.id && p.types.includes(specific)).length
          : l.count,
    }))
    .filter((l) => l.user.name.toLowerCase().includes(query.toLowerCase()) || l.user.username.includes(query.toLowerCase()))
    .sort((a, b) => b.count - a.count || a.user.name.localeCompare(b.user.name));

  return (
    <section className="min-w-0">
      <header className="mb-6 border-b border-line py-8 sm:py-12">
        <h1 className="text-[28px] leading-tight sm:text-[36px]">Yakuman leaderboard</h1>
        <p className="mt-3 text-sm text-secondary sm:text-base">See who’s recorded the most hands and which yakuman turn up most often</p>
      </header>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="segmented rounded-xl border border-line bg-surface p-1" role="group" aria-label="Leaderboard view">
          {modes.map(([id, label]) => (
            <button key={id} className="segment max-sm:px-2" onClick={() => setMode(id)} aria-pressed={mode === id}>
              {label}
            </button>
          ))}
        </div>
        {mode === "specific" && (
          <select aria-label="Choose yakuman" className="w-56 text-sm" value={specific} onChange={(e) => setSpecific(e.target.value)}>
            {yakumans.map((y) => <option key={y.id} value={y.id}>{y.name}</option>)}
          </select>
        )}
        {mode !== "types" && (
          <div className="search-field sm:ml-auto sm:w-56">
            <Icon name="search" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search players" aria-label="Search players" />
          </div>
        )}
      </div>
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState error={error} retry={retry} />
      ) : mode === "types" ? (
        <section aria-labelledby="yakuman-rankings">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="yakuman-rankings" className="text-2xl">Yakuman by frequency</h2>
            <span className="text-sm text-muted">{stats.total.toLocaleString()} recorded hands</span>
          </div>
          <ol className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {stats.types.map((t, i) => {
              const y = getYakuman(t.id);
              return (
                <li className="grid grid-cols-[24px_minmax(0,1fr)_60px] items-center gap-3 px-3 py-4 sm:grid-cols-[40px_96px_minmax(0,1fr)_minmax(0,2fr)_80px] sm:gap-4 sm:px-5" key={t.id}>
                  <Rank index={i} />
                  <span lang="ja" className="hidden text-sm text-muted sm:block">{y.japanese}</span>
                  <div>
                    <h3 className="text-sm">{y.name}</h3>
                    <p className="mt-1 text-xs text-muted">{y.english}</p>
                  </div>
                  <div className="hidden h-1 rounded-sm bg-inset sm:block" aria-hidden="true">
                    <span className={`block h-full rounded-sm ${i === 0 ? "bg-accent" : "bg-muted"}`} style={{ width: `${(t.count / (stats.types[0]?.count || 1)) * 100}%` }} />
                  </div>
                  <span className="text-right text-sm font-medium">{t.count.toLocaleString()}<small className="block text-xs font-normal text-muted">recorded</small></span>
                </li>
              );
            })}
          </ol>
        </section>
      ) : leaders.length ? (
        <>
          <div className="mb-6 grid grid-cols-3 items-end gap-1.5 rounded-2xl border border-line bg-surface p-2 sm:gap-2 sm:p-4" role="group" aria-label="Top three players">
            {podiumPlaces.map((place, i) => {
              const leader = leaders[i];
              if (!leader) return null;

              return (
                <button
                  className={`${place.column} row-start-1 min-w-0 rounded-t-xl rounded-b-md hover:bg-raised focus-visible:-outline-offset-2`}
                  key={leader.user.id}
                  onClick={() => onProfile(leader.user.id)}
                >
                  <span className="sr-only">{place.label} place: </span>
                  <span className="block px-1 py-3 sm:px-3 sm:py-4">
                    <Avatar user={leader.user} large />
                    <strong className="mt-1.5 block truncate text-sm font-medium">{leader.user.name}</strong>
                    <span className="block truncate text-xs text-muted">@{leader.user.username}</span>
                    <span className="mt-2 block text-lg leading-tight font-medium sm:text-xl">{leader.count.toLocaleString()}</span>
                    <span className="block text-xs text-muted">recorded</span>
                  </span>
                  <span className={`${place.step} flex flex-col items-center justify-center gap-1 rounded-t-xl rounded-b-md border bg-linear-to-b text-sm leading-none font-semibold`} aria-hidden="true">
                    <PodiumTrophy {...place.trophy} />
                    <span>{place.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="rounded-2xl border border-line bg-surface">
            <div className={`${rankingRow} rounded-t-2xl bg-inset text-xs font-medium text-muted`}>
              <span>Rank</span><span>Player</span><span className="text-right">Yakuman</span><span className="hidden text-right sm:block">Collection</span>
            </div>
            {leaders.map((l, i) => (
              <button className={`${rankingRow} relative w-full border-t border-line last:rounded-b-2xl hover:bg-raised focus-visible:z-10 focus-visible:-outline-offset-2`} key={l.user.id} onClick={() => onProfile(l.user.id)}>
                <Rank index={i} />
                <span className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <Avatar user={l.user} />
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    <strong className="block text-sm font-medium">{l.user.name}</strong>
                    <small className="block text-xs text-muted">@{l.user.username}</small>
                  </span>
                </span>
                <strong className="text-right text-sm font-medium">{l.count.toLocaleString()}</strong>
                <span className="flex items-center justify-end gap-2 text-xs text-muted"><span className="max-sm:sr-only">View profile</span><Icon name="arrow" /></span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-secondary">Each recorded hand counts once. Double-yakuman rules vary by table; variants are tracked separately.</p>
        </>
      ) : (
        <Empty title={query ? "No matching players" : "No ranked players yet"} text={query ? "Try another name or username" : "Players appear here once they record a yakuman"} />
      )}
    </section>
  );
}
