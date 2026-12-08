import { Icon } from "../../components/index";

export function Notification({
  notice,
  onDismiss,
}: {
  notice: string;
  onDismiss: () => void;
}) {
  return (
    <div
      className="fixed bottom-6 left-1/2 z-100 flex w-max max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-2 rounded-xl border border-line bg-raised py-1 pr-1 pl-4 text-sm text-content max-md:bottom-[calc(64px+env(safe-area-inset-bottom))]"
      role="status"
    >
      <span className="min-w-0 [overflow-wrap:anywhere]">{notice}</span>
      <button
        className="button button-quiet size-11 shrink-0 p-0"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      >
        <Icon name="close" />
      </button>
    </div>
  );
}
