import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";
import { PageHeader, SectionTitle } from "@/components/page-header";
import { contrast, grade } from "@/lib/contrast";
import { colorGroups, nawaSanga, palette, type ColorToken } from "@/tokens/colors";

export const metadata: Metadata = { title: "Colors" };

/** `fg` laid over `bg` at `alpha`, as the app sets text at an opacity. */
function over(fg: string, bg: string, alpha: number) {
  const f = parseInt(fg.slice(1), 16);
  const b = parseInt(bg.slice(1), 16);
  const mix = (shift: number) =>
    Math.round(((f >> shift) & 255) * alpha + ((b >> shift) & 255) * (1 - alpha))
      .toString(16)
      .padStart(2, "0");
  return `#${mix(16)}${mix(8)}${mix(0)}`.toUpperCase();
}

const white = palette.surface;

const pairs = [
  { label: "Ireng on Putih: headings and body", fg: palette.ink, bg: palette.ground },
  { label: "Ireng on a white card", fg: palette.ink, bg: white },
  { label: "Ireng at 75%, as dialog messages are set", fg: over(palette.ink, white, 0.75), bg: white },
  { label: "Description on Putih", fg: palette.description, bg: palette.ground },
  { label: "Description on a white card", fg: palette.description, bg: white },
  { label: "Description on Krem: a bilah not heard yet", fg: palette.description, bg: palette.deep },
  { label: "White on Merah: the primary button", fg: white, bg: palette.merah },
  { label: "White on Ireng: a selected chip", fg: white, bg: palette.ink },
  { label: "White on Pandan: a heard bilah", fg: white, bg: palette.pandan },
  { label: "White on Sangsih blue: the Sangsih chip", fg: white, bg: palette.sangsih },
  { label: "Merah tua on Putih: Skip, a miss", fg: palette.merahTua, bg: palette.ground },
  { label: "Gold text on Putih", fg: palette.goldText, bg: palette.ground },
  { label: "Kuning on Putih: why gold is never words", fg: palette.kuning, bg: palette.ground },
];

const sourceLabel = (t: ColorToken) =>
  t.unused ? "unused" : { asset: "asset catalog", literal: "Theme.swift", mixed: "mixed in code", artwork: "artwork" }[t.source];

export default function Colors() {
  return (
    <>
      <PageHeader eyebrow="Foundations" title="Colors">
        Colors come from Nawa Sanga, the Balinese directions of the gods: the same colors students see in canang sari
        offerings. Red is courage, gold is reward, the deep blue-black is calm focus, and white is a fresh start. Asset
        colors are synced from the app; the rest are copied from Theme.swift and marked as such.
      </PageHeader>

      <SectionTitle>Nawa Sanga</SectionTitle>
      <p className="mt-3 max-w-3xl leading-relaxed">
        The four directions carry the app. Merah is the way on, Kuning is reward, Ireng is every word, and Putih is the
        ground every screen sits on.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {nawaSanga.map((t) => (
          <div key={t.name}>
            <div className="h-32 rounded-card border border-garis/50" style={{ background: t.hex }} />
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <h3 className="font-display text-3xl text-ink">{t.name}</h3>
              <CopyButton value={t.hex} label={`${t.name} ${t.hex}`} />
            </div>
            <p className="mt-1 font-semibold text-ink">{t.job}</p>
            <p className="mt-1 text-sm leading-relaxed text-description">
              {t.direction}. {t.role}
            </p>
            <code className="mt-2 block text-xs text-ink/70">{t.swift}</code>
          </div>
        ))}
      </div>

      {colorGroups.map((group) => (
        <section key={group.title}>
          <SectionTitle>{group.title}</SectionTitle>
          <p className="mt-3 max-w-3xl leading-relaxed">{group.intro}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {group.tokens.map((t) => (
              <Swatch key={t.name} token={t} />
            ))}
          </div>
        </section>
      ))}

      <SectionTitle id="contrast">Contrast</SectionTitle>
      <p className="mt-3 max-w-3xl leading-relaxed">
        WCAG asks 4.5:1 for body text and 3:1 for large text (24px, or 19px bold) and interface parts. Ireng passes
        everywhere. Kuning fails as text on every surface, which is why gold is a fill, a ring or a beam and never words;
        a gold label uses Gold text instead.
      </p>
      <div className="mt-6 overflow-x-auto rounded-card border border-garis/60 bg-surface">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-deep text-xs tracking-[0.12em] text-description uppercase">
            <tr>
              <th className="px-4 py-3 font-bold">Pair</th>
              <th className="px-4 py-3 font-bold">Sample</th>
              <th className="px-4 py-3 font-bold">Ratio</th>
              <th className="px-4 py-3 font-bold">Result</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((p) => {
              const ratio = contrast(p.fg, p.bg);
              const g = grade(ratio);
              return (
                <tr key={p.label} className="border-t border-garis/50">
                  <td className="px-4 py-3">{p.label}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-md border border-garis/40 px-3 py-1.5 font-semibold" style={{ background: p.bg, color: p.fg }}>
                      Kotekan
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono">{ratio.toFixed(2)}:1</td>
                  <td className={`px-4 py-3 font-bold ${g === "Fail" ? "text-merah-tua" : g === "AA Large" ? "text-gold-text" : "text-pandan"}`}>
                    {g}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Swatch({ token }: { token: ColorToken }) {
  const onGround = contrast(token.hex, palette.ground);
  return (
    <div className="overflow-hidden rounded-card border border-garis/60 bg-surface">
      <div className="h-24 border-b border-garis/40" style={{ background: token.hex }} />
      <div className="space-y-2 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl text-ink">{token.name}</h3>
          <CopyButton value={token.hex} label={`${token.name} ${token.hex}`} />
        </div>
        <p className="text-sm font-semibold text-ink">{token.job}</p>
        <p className="text-sm leading-relaxed text-description">{token.role}</p>
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <code className="text-ink/75">{token.swift}</code>
          <span className="rounded bg-deep px-1.5 py-0.5 text-ink/80">{sourceLabel(token)}</span>
          <span className="rounded bg-deep px-1.5 py-0.5 text-ink/80" title="Contrast against Putih">
            {onGround.toFixed(1)}:1 on Putih
          </span>
        </div>
      </div>
    </div>
  );
}
