import type { Post, User } from "../../../types";
import { useCatalog } from "../../../providers/catalog";

export function ProfileStats({
  profile,
  posts,
}: {
  profile: User;
  posts: Post[];
}) {
  const { yakumans } = useCatalog();
  return (
    <dl className="mt-4 mb-8 grid grid-cols-2 divide-line border-b border-line [&>div]:min-w-0 [&>div]:px-3 [&>div]:py-4 [&_dd]:mt-1 [&_dd]:text-2xl [&_dd]:leading-tight [&_dd]:font-medium [&_dt]:text-xs [&_dt]:text-muted sm:grid-cols-3 sm:divide-x sm:[&>div]:px-5">
      <div>
        <dt>Yakuman recorded</dt>
        <dd>{posts.length.toLocaleString()}</dd>
      </div>
      <div>
        <dt>Types collected</dt>
        <dd>
          {new Set(posts.flatMap((p) => p.types)).size.toLocaleString()}
          <small className="text-sm font-normal text-muted"> / {yakumans.length.toLocaleString()}</small>
        </dd>
      </div>
      <div className="max-sm:col-span-full max-sm:border-t max-sm:border-line">
        <dt>Joined</dt>
        <dd><time dateTime={profile.createdAt} className="text-base sm:text-lg">
          {new Date(profile.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
        </time></dd>
      </div>
    </dl>
  );
}
