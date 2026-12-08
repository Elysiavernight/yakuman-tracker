import type { User } from "../../types";
import type { Page } from "../../utils/routing";
import { Avatar, Icon } from "../../components/index";
import headerLogo from "../../assets/header_logo.webp";

export function AppHeader({
  page,
  user,
  addRecord,
  onProfile,
  onLogin,
}: {
  page: Page;
  user: User | null;
  addRecord: () => void;
  onProfile: (id: string) => void;
  onLogin: () => void;
}) {
  return (
    <header className="border-b border-line">
      <div className="shell flex h-16 items-center justify-between gap-2 sm:gap-6">
        <a
          className="flex shrink-0 items-center gap-2 text-base leading-none font-medium whitespace-nowrap sm:text-lg"
          href="#/home"
          aria-label="Yakuman Soul home"
        >
          <img
            className="block size-8 shrink-0 object-contain sm:size-9"
            src={headerLogo}
            alt=""
            width={40}
            height={40}
          />
          <span>Yakuman Soul</span>
        </a>
        <nav
          className="flex items-center gap-1 md:mr-auto max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-25 max-md:border-t max-md:border-line max-md:bg-surface max-md:p-1 max-md:pb-[max(4px,env(safe-area-inset-bottom))]"
          aria-label="Main navigation"
        >
          <a
            href="#/home"
            className="button button-quiet aria-[current=page]:bg-raised aria-[current=page]:text-content max-md:flex-1 md:min-h-9"
            aria-current={page === "home" ? "page" : undefined}
          >
            <Icon name="home" />
            Home
          </a>
          <a
            href="#/leaderboard"
            className="button button-quiet aria-[current=page]:bg-raised aria-[current=page]:text-content max-md:flex-1 md:min-h-9"
            aria-current={page === "leaderboard" ? "page" : undefined}
          >
            <Icon name="trophy" />
            Leaderboard
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            className="button button-secondary max-sm:size-11 max-sm:p-0 max-sm:[&>span]:sr-only md:min-h-9"
            onClick={addRecord}
          >
            <Icon name="plus" />
            <span>Record yakuman</span>
          </button>
          {user ? (
            <button
              className="flex size-11 items-center justify-center rounded-lg hover:bg-raised"
              aria-label="My profile"
              onClick={() => onProfile(user.id)}
            >
              <Avatar user={user} />
            </button>
          ) : (
            <button
              className="flex min-h-11 items-center rounded-lg px-2 text-sm whitespace-nowrap text-secondary hover:text-content md:min-h-9"
              onClick={() => onLogin()}
            >
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
