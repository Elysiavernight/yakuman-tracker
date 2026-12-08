import type { User } from "../../../types";
import { Avatar, Icon } from "../../../components/index";

export function ProfileHeader({
  profile,
  own,
  onEdit,
  onLogout,
}: {
  profile: User;
  own: boolean;
  onEdit: () => void;
  onLogout: () => void;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-6 md:flex-row">
      <div className="grid w-full min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-5 max-sm:[&>[data-avatar]]:size-14">
        <Avatar user={profile} large />
        <div className="w-fit min-w-0 max-w-full">
          <h1 className="text-[28px] leading-tight [overflow-wrap:anywhere] sm:text-[36px]">
            {profile.name}
          </h1>
          <span className="mt-1 block text-sm text-muted [overflow-wrap:anywhere]">
            @{profile.username}
            {profile.demo && (
              <span className="ml-2 text-xs">
                · Sample player
              </span>
            )}
          </span>
          {profile.pronouns && (
            <p className="mt-1 text-sm leading-5 text-muted [overflow-wrap:anywhere]">
              {profile.pronouns}
            </p>
          )}
        </div>
        <div className="col-span-full w-full border-t border-line pt-4">
          <h2 className="mb-2 text-base">
            About
          </h2>
          <div className="max-w-[68ch] space-y-3 text-sm leading-relaxed text-secondary [overflow-wrap:anywhere]">
            {(profile.bio || "No bio yet")
              .trim()
              .split(/\n\s*\n/)
              .map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
          </div>
        </div>
      </div>
      {own && (
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            className="button button-secondary"
            onClick={() => onEdit()}
          >
            <Icon name="edit" />
            Edit profile
          </button>
          <button
            className="button button-quiet"
            onClick={onLogout}
          >
            <Icon name="logout" size={16} />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
