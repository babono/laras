import type { Metadata } from "next";
import { PageHeader, SectionTitle } from "@/components/page-header";
import { faces, typeScale } from "@/tokens/typography";

export const metadata: Metadata = { title: "Typography" };

export default function Typography() {
  return (
    <>
      <PageHeader eyebrow="Foundations" title="Typography">
        Two faces with two jobs. Katibeh is the voice: titles, headings and big numerals. SF Pro Rounded is everything you
        read and tap. Both are set in Ireng.
      </PageHeader>

      <SectionTitle>Typefaces</SectionTitle>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {faces.map((f) => (
          <div key={f.name} className="rounded-card border border-garis/60 bg-surface p-6">
            <p className="text-ink" style={{ fontFamily: f.css, fontSize: 64, lineHeight: 1 }}>
              Aa
            </p>
            <h3 className="mt-4 text-xl font-bold text-ink">{f.name}</h3>
            <code className="text-sm text-ink/70">{f.swift}</code>
            <p className="mt-3 leading-relaxed">{f.role}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/85">
              {f.notes.map((n) => (
                <li key={n} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-garis" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <SectionTitle>Scale</SectionTitle>
      <p className="mt-3 max-w-3xl leading-relaxed">
        Sizes are in points in the app and pixels here, written size/line height. Where a size plays one of the design
        system&apos;s Hi-fi styles, it says which. The uses count is how many call sites set each size today.
      </p>
      <div className="mt-6 divide-y divide-garis/50 rounded-card border border-garis/60 bg-surface">
        {typeScale.map((t) => (
          <div key={t.name} className="grid gap-3 p-5 md:grid-cols-[200px_1fr] md:items-center">
            <div className="text-sm">
              <p className="font-bold text-ink">{t.name}</p>
              {t.hifi && <p className="text-xs text-gold-text">{t.hifi}</p>}
              <p className="mt-1 font-mono text-xs text-description">
                {t.face === "display" ? "Katibeh" : "SF Pro Rounded"} {t.size}
                {t.lineHeight ? `/${t.lineHeight}` : ""} · {t.weight}
                {t.tracking ? ` · ${t.tracking} track` : ""}
              </p>
              <p className="mt-1 font-mono text-xs text-description">{t.swift}</p>
              {t.uses && <p className="mt-1 text-xs text-description">{t.uses} uses</p>}
            </div>
            <div className="min-w-0">
              <p
                className={`truncate text-ink ${t.uppercase ? "uppercase" : ""}`}
                style={{
                  fontFamily: t.face === "display" ? "var(--font-display)" : "var(--font-text)",
                  fontSize: t.size,
                  fontWeight: t.weight,
                  letterSpacing: t.tracking,
                  lineHeight: t.lineHeight ? `${t.lineHeight}px` : 1.2,
                }}
              >
                {t.sample}
              </p>
              <p className="mt-1 text-sm text-description">{t.role}</p>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>Rules</SectionTitle>
      <ul className="mt-6 max-w-3xl space-y-3 leading-relaxed">
        <li><strong className="text-ink">Headings are Ireng.</strong> Every title is Ireng, not the red. The November redesign&apos;s first pass made every heading orange as well as the main action, and nothing stood out.</li>
        <li><strong className="text-ink">Sentence case.</strong> “Choose your gangsa”, “Next”. Only the confirm dialog&apos;s title is still uppercase and tracked.</li>
        <li><strong className="text-ink">The primary label is Bold.</strong> Everything else is Semibold, so the one primary per screen is what reads as the way on. It was Black, uppercase and tracked on the brown design.</li>
        <li><strong className="text-ink">Gold is never type.</strong> Kuning is about 1.8:1 on Putih. A gold label is Theme.goldText.</li>
        <li><strong className="text-ink">Never below 11.</strong> Caption 2 is the smallest size iOS allows; Font.sans clamps anything smaller.</li>
        <li><strong className="text-ink">Eyebrows are tracked 2.5.</strong> Uppercase SF Pro Rounded at 12 Semibold in DescriptionText, above a group, never as a screen title.</li>
        <li><strong className="text-ink">Symbols use symbol metrics.</strong> SF Symbols take Font.symbol, not a text size that happens to be nearby, so icons sit level with their labels.</li>
      </ul>
    </>
  );
}
