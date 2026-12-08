export function AppFooter() {
  return (
    <footer className="shell mt-12 max-md:mb-[calc(52px+env(safe-area-inset-bottom))]">
      <div className="flex flex-wrap justify-between gap-2 border-t border-line py-5 text-xs text-muted">
        <a href="#/home" className="font-medium text-content hover:text-accent">Yakuman Soul</a>
        <p>© 2026 Elysiavernight</p>
      </div>
    </footer>
  );
}
