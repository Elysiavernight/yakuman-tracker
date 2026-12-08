import type { Post } from "../../types";
import { useCatalog } from "../../providers/catalog";
import { Avatar, Hand, Icon } from "../../components/index";
import { timeAgo } from "../../utils/lib";

export function PostCard({
  post,
  own,
  onProfile,
  onDelete,
  onProof,
  onEdit,
  onPin,
  showPinned = false,
  pinBusy = false,
  pinDisabled = false,
}: {
  post: Post;
  own: boolean;
  onProfile: () => void;
  onDelete: () => void;
  onProof: () => void;
  onEdit?: () => void;
  onPin?: () => void;
  showPinned?: boolean;
  pinBusy?: boolean;
  pinDisabled?: boolean;
}) {
  const { getYakuman } = useCatalog();
  const y = getYakuman(post.types[0]!);
  const multiplier = post.types.reduce(
    (n, id) => n + getYakuman(id).multiplier,
    0,
  );
  return (
    <article className="rounded-2xl border border-line bg-surface px-4 pt-4 sm:px-6 sm:pt-5">
      {showPinned && post.pinned && (
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-muted">
          <Icon name="pin" /> Pinned
        </div>
      )}
      <header className="flex items-start justify-between gap-3">
        <button
          className="flex min-w-0 items-center gap-2 rounded-lg text-left hover:text-accent [&_strong]:block [&_strong]:text-sm [&_strong]:font-medium [&_strong]:[overflow-wrap:anywhere] [&_small]:flex [&_small]:flex-wrap [&_small]:items-center [&_small]:gap-x-1 [&_small]:text-xs [&_small]:text-muted"
          onClick={onProfile}
        >
          <Avatar user={post.user} />
          <span>
            <strong>{post.user.name}</strong>
            <small>
              {post.platform}
              <span className="opacity-60">·</span>
              <time
                dateTime={post.createdAt}
                title={new Date(post.createdAt).toLocaleString()}
              >
                {timeAgo(post.createdAt)}
              </time>
              {post.user.demo && (
                 <span>
                   · Sample
                </span>
              )}
            </small>
          </span>
        </button>
        <span
          className="shrink-0 text-xs whitespace-nowrap text-muted data-[double=true]:font-medium data-[double=true]:text-accent"
          data-double={multiplier >= 2}
        >
          {multiplier >= 2 ? `${multiplier}× yakuman` : "Yakuman"}
        </span>
      </header>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-2xl leading-tight">{post.types.map((id) => getYakuman(id).name).join(" + ")}</h3>
        <span lang="ja" className="text-base text-muted">{y.japanese}</span>
      </div>
      <p className="mt-1 text-sm text-secondary">
        {post.types.map((id) => getYakuman(id).english).join(" + ")}
      </p>
      {post.hand.length > 0 && (
        <div className="mt-4 rounded-lg border border-line bg-inset p-3 sm:p-4">
          <div className="mb-2 flex justify-between gap-2 text-xs text-muted">
            <span>Winning hand</span>
            <span>{post.hand.length} tiles</span>
          </div>
          <Hand tiles={post.hand} />
        </div>
      )}
      {post.description && (
        <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-secondary [overflow-wrap:anywhere]">
          {post.description}
        </p>
      )}
      {post.image && (
        <button
          className="mt-4 w-full overflow-hidden rounded-lg border border-line bg-inset text-secondary hover:bg-raised hover:text-content [&>img]:max-h-64 [&>img]:w-full [&>img]:object-cover [&>span]:flex [&>span]:min-h-11 [&>span]:items-center [&>span]:gap-2 [&>span]:px-3 [&>span]:text-xs [&>span>svg:last-child]:ml-auto"
          onClick={onProof}
        >
          <img
            src={post.imageThumbnail || post.image}
            alt="Winning screenshot"
            loading="lazy"
            decoding="async"
          />
          <span>
            <Icon name="image" size={16} />
            View screenshot
            <Icon name="external" />
          </span>
        </button>
      )}
      <footer className="mt-4 flex min-h-12 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line py-1 text-xs text-muted [&>div>span]:flex [&>div>span]:items-center [&>div>span]:gap-2 [&_a]:flex [&_a]:min-h-11 [&_a]:items-center [&_a]:gap-2 [&_a:hover]:text-accent">
        <div>
          {post.gameLink ? (
            <a href={post.gameLink} target="_blank" rel="noopener noreferrer">
              <Icon name="link" />
              View game replay
              <Icon name="external" />
            </a>
          ) : (
            <span>
              No replay added
            </span>
          )}
        </div>
        {own ? (
          <div className="ml-auto flex items-center gap-1">
            {onPin && (
              <button
                type="button"
                className="button button-quiet px-2 text-xs"
                onClick={onPin}
                disabled={pinDisabled}
                aria-label={
                  post.pinned ? "Unpin yakuman record" : "Pin yakuman record"
                }
                aria-pressed={Boolean(post.pinned)}
                title={
                  pinDisabled && !pinBusy && !post.pinned
                    ? "You can pin up to 3 posts. Unpin one first."
                    : undefined
                }
              >
                <Icon name="pin" size={16} />
                {pinBusy ? "Saving…" : post.pinned ? "Unpin" : "Pin"}
              </button>
            )}
            {onEdit && (
              <button
                type="button"
                className="button button-quiet px-2 text-xs"
                onClick={onEdit}
                aria-label="Edit yakuman record"
              >
                <Icon name="edit" size={16} />
                Edit
              </button>
            )}
            <button
              className="inline-flex size-9 items-center justify-center rounded-lg border-0 bg-transparent text-muted hover:bg-raised hover:text-danger max-[700px]:size-11"
              onClick={onDelete}
              aria-label="Delete yakuman record"
            >
              <Icon name="trash" size={16} />
            </button>
          </div>
        ) : null}
      </footer>
    </article>
  );
}
