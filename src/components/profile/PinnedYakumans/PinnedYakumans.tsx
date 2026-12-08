import type { ReactNode } from "react";
import type { Post } from "../../../types";

export function PinnedYakumans({
  posts,
  own,
  postCard,
}: {
  posts: Post[];
  own: boolean;
  postCard: (post: Post) => ReactNode;
}) {
  if (!posts.length) return null;

  return (
    <section aria-label="Pinned yakuman" className="mb-8">
      <div className="mb-4 flex items-center gap-2">
        <h2 className="text-2xl">
          Pinned yakuman
        </h2>
        {own && <span className="text-xs text-muted">{posts.length}/3</span>}
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {posts.map(postCard)}
      </div>
    </section>
  );
}
