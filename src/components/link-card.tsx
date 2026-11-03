import Link from "next/link";

/** A white card on the ground, outlined in Garis, standing on a Garis edge like the app's secondary controls. */
export function LinkCard({ href, title, children }: { href: string; title: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group tactile tactile-press block rounded-card border border-garis bg-surface p-6 [--base:var(--garis)] [--depth:4px]"
    >
      <h3 className="font-display text-3xl text-ink">{title}</h3>
      <div className="mt-2 text-[15px] leading-relaxed text-ink/80">{children}</div>
      <p className="mt-4 text-sm font-semibold text-ink">
        Read more <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </p>
    </Link>
  );
}
