export function Loading() {
  return (
    <div
      className="grid gap-4 rounded-2xl border border-line bg-surface p-6 text-sm text-secondary"
      role="status"
    >
      <span>Loading…</span>
      <div className="grid gap-2" aria-hidden="true">
        <div className="h-3 w-32 rounded-sm bg-raised" />
        <div className="h-3 w-56 max-w-full rounded-sm bg-raised" />
      </div>
    </div>
  );
}
export function ErrorState({
  error,
  retry,
}: {
  error: string;
  retry: () => void;
}) {
  return (
    <div
      className="rounded-2xl border border-line bg-surface p-6"
      role="alert"
    >
      <h3 className="text-lg">Couldn’t load records</h3>
      <p className="mt-1 text-sm text-secondary">{error}</p>
      <button
        className="button button-secondary mt-4"
        onClick={retry}
      >
        Try again
      </button>
    </div>
  );
}
