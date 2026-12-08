import type { ReactNode } from "react";
import type { Post, User } from "../../types";
import { Empty, Icon } from "../../components/index";
import { Loading } from "../../components/Feedback/Feedback";
import { ProfileHeader } from "../../components/profile/ProfileHeader/ProfileHeader";
import { ProfileStats } from "../../components/profile/ProfileStats/ProfileStats";
import { YakumanCollection } from "../../components/profile/YakumanCollection/YakumanCollection";
import { PinnedYakumans } from "../../components/profile/PinnedYakumans/PinnedYakumans";

export function ProfilePage({
  profile,
  user,
  posts,
  profileLoading,
  profileError,
  onEdit,
  onLogout,
  onLogin,
  addRecord,
  postCard,
  pinnedPostCard,
}: {
  profile: User | null;
  user: User | null;
  posts: Post[];
  profileLoading: boolean;
  profileError: string;
  onEdit: () => void;
  onLogout: () => void;
  onLogin: () => void;
  addRecord: () => void;
  postCard: (post: Post) => ReactNode;
  pinnedPostCard: (post: Post) => ReactNode;
}) {
  const own = Boolean(profile && user?.id === profile.id);
  const profilePosts = posts.filter((post) => post.userId === profile?.id);
  const pinnedPosts = profilePosts.filter((post) => post.pinned);
  return (
    <section className="pt-6 sm:pt-8">
      {profileLoading ? (
        <Loading />
      ) : profileError ? (
        <Empty title="Player not found" text={profileError} />
      ) : profile ? (
        <>
          <ProfileHeader
            profile={profile}
            own={own}
            onEdit={onEdit}
            onLogout={onLogout}
          />
          <ProfileStats profile={profile} posts={profilePosts} />
          <PinnedYakumans
            posts={pinnedPosts}
            own={own}
            postCard={pinnedPostCard}
          />
          <YakumanCollection posts={profilePosts} />
          <section aria-label="Recorded hands" className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl">Recorded hands</h2>
                {own && (
                  <p className="mt-1 text-xs text-muted">
                    {pinnedPosts.length}/3 pinned · Pin records to feature them above
                  </p>
                )}
              </div>
              {own && (
                <button
                  className="button button-secondary"
                  onClick={addRecord}
                >
                  <Icon name="plus" size={16} />
                  Record a yakuman
                </button>
              )}
            </div>
            <div className="grid items-start gap-4 lg:grid-cols-2">
              {profilePosts.length ? (
                profilePosts.map(postCard)
              ) : (
                <Empty
                  title="No recorded hands yet"
                  text={own ? "Your recorded yakuman will appear here" : "This player hasn’t recorded a yakuman yet"}
                  action={
                    own ? (
                      <button
                        className="button button-primary"
                        onClick={addRecord}
                      >
                        Record your first yakuman
                      </button>
                    ) : undefined
                  }
                />
              )}
            </div>
          </section>
        </>
      ) : (
        <Empty
          title="Your yakuman collection"
          text="Log in to see your collection or create an account to start recording hands"
          action={
            <button
              className="button button-primary"
              onClick={() => onLogin()}
            >
              Log in
            </button>
          }
        />
      )}
    </section>
  );
}
