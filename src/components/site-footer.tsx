export function SiteFooter() {
  return (
    <footer className="border-t border-garis/50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-description sm:px-6 lg:px-8">
        <p>
          <span className="font-display text-xl text-ink">Laras</span> is the design system behind{" "}
          <a href="https://kotek.app" className="font-semibold text-ink hover:underline">Kotek</a>.
        </p>
        <p>Tokens synced from the iOS app&apos;s asset catalog.</p>
      </div>
    </footer>
  );
}
