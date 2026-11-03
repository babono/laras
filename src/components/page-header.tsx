export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs font-bold tracking-[0.18em] text-description uppercase">{eyebrow}</p>
      <h1 className="mt-3 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">{title}</h1>
      {children && <div className="mt-5 text-lg leading-relaxed text-ink/85">{children}</div>}
    </header>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-16 font-display text-4xl text-ink">
      {children}
    </h2>
  );
}
