import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageHeader, SectionTitle } from "@/components/page-header";
import { buttonSizes, halfStep, metrics, offScale, spaceScale } from "@/tokens/spacing";

export const metadata: Metadata = { title: "Spacing" };

export default function Spacing() {
  const most = Math.max(...spaceScale.map((s) => s.uses));
  return (
    <>
      <PageHeader eyebrow="Foundations" title="Spacing">
        Spacing on an 8-point grid, touch targets 44 points at least. There are no rules between sections: on paper with
        room between cards, space already draws every boundary a line would.
      </PageHeader>

      <SectionTitle>Scale</SectionTitle>
      <p className="mt-3 max-w-3xl leading-relaxed">
        An 8-point grid, from 8 to 64. Every space between and inside elements is one of these steps; {halfStep.value} is
        a half step, for the tightest pairs only, like an icon and its label. The bars show how often the app uses each
        step today.
      </p>
      <div className="mt-6 divide-y divide-garis/50 rounded-card border border-garis/60 bg-surface">
        {spaceScale.map((s) => (
          <div key={s.token} className="grid items-center gap-3 p-4 sm:grid-cols-[120px_80px_1fr]">
            <code className="text-sm font-semibold text-ink">{s.token}</code>
            <span className="font-mono text-sm text-description">{s.value}pt</span>
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="h-4 shrink-0 rounded-sm bg-merah" style={{ width: s.value * 2 }} />
                <span className="h-1 rounded-full bg-garis" style={{ width: `${(s.uses / most) * 160}px` }} />
                <span className="text-xs whitespace-nowrap text-description">{s.uses} uses</span>
              </div>
              <p className="mt-2 text-sm">{s.role}</p>
            </div>
          </div>
        ))}
      </div>
      <h3 className="mt-10 text-lg font-bold text-ink">Off the grid, in the app today</h3>
      <p className="mt-2 max-w-3xl leading-relaxed">
        The app grew before the grid. Move these to the nearest step when you next touch the screen they&apos;re on.
      </p>
      <div className="mt-4 overflow-x-auto rounded-card border border-garis/60 bg-surface">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="bg-deep text-xs tracking-[0.12em] text-description uppercase">
            <tr>
              <th className="px-4 py-3 font-bold">Value</th>
              <th className="px-4 py-3 font-bold">Uses</th>
              <th className="px-4 py-3 font-bold">Move to</th>
            </tr>
          </thead>
          <tbody>
            {offScale.map((o) => (
              <tr key={o.value} className="border-t border-garis/50">
                <td className="px-4 py-2.5 font-mono">{o.value}</td>
                <td className="px-4 py-2.5">{o.uses}</td>
                <td className="px-4 py-2.5 font-mono">{o.to}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionTitle>Control sizes</SectionTitle>
      <p className="mt-3 max-w-3xl leading-relaxed">
        <code className="font-semibold text-ink">AppButtonSize</code> holds every control&apos;s height, padding, depth
        and label size, so no call site picks its own. One size per bar: every control in a bar takes the same one.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {buttonSizes.map((b) => (
          <div key={b.name} className="rounded-card border border-garis/60 bg-surface p-5">
            <div className="grid h-20 place-items-center">
              <span
                className="tactile flex items-center rounded-full bg-merah font-bold text-white [--base:var(--merah-tua)]"
                style={{ height: b.height, paddingInline: b.padding, fontSize: b.label, "--depth": `${b.depth}px` } as CSSProperties}
              >
                Next
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl text-ink">
              {b.name} <code className="font-text text-sm text-description">{b.swift}</code>
            </h3>
            <p className="mt-1 font-mono text-xs text-description">
              {b.height} tall · {b.padding} padding · {b.depth} deep · {b.label}pt label
            </p>
            <p className="mt-2 text-sm leading-relaxed">{b.role}</p>
          </div>
        ))}
      </div>

      <SectionTitle>Depth</SectionTitle>
      <div className="mt-6 flex flex-wrap items-center gap-10 rounded-card border border-garis/60 bg-surface p-6">
        <div className="flex items-end gap-6" aria-hidden>
          <figure className="grid justify-items-center gap-3">
            <span className="tactile flex h-11 items-center rounded-full bg-merah px-[22px] font-bold text-white [--base:var(--merah-tua)]">
              Resting
            </span>
            <figcaption className="text-xs text-description">Face on its base</figcaption>
          </figure>
          <figure className="grid justify-items-center gap-3">
            <span className="tactile sunk flex h-11 items-center rounded-full bg-merah px-[22px] font-bold text-white">
              Pressed
            </span>
            <figcaption className="text-xs text-description">Sunk by the depth</figcaption>
          </figure>
        </div>
        <p className="max-w-xl leading-relaxed">
          Each control stands on a darker base of its own shape, 2, 3 or 4 points below it (a selected card 5), and sinks
          onto it while held. The base hangs below the control&apos;s frame, so it moves nothing in the layout: leave room
          under a row of buttons for it. Theme.footerBottom, 16, is what a footer&apos;s edge hangs into.
        </p>
      </div>

      <SectionTitle>Sizes</SectionTitle>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.name} className="rounded-card border border-garis/60 bg-surface p-5">
            <p className="font-display text-4xl text-ink">{m.value}</p>
            <h3 className="mt-2 font-bold text-ink">{m.name}</h3>
            <code className="text-xs text-description">{m.swift}</code>
            <p className="mt-2 text-sm leading-relaxed">{m.role}</p>
          </div>
        ))}
      </div>

      <SectionTitle>Concentric corners</SectionTitle>
      <div className="mt-6 flex flex-wrap items-center gap-10 rounded-card border border-garis/60 bg-surface p-6">
        <div className="relative size-48 shrink-0 rounded-card border border-garis bg-ground p-4" aria-hidden>
          <div className="size-full rounded-[4px] bg-deep" />
          <span className="absolute top-0.5 left-1/2 -translate-x-1/2 font-mono text-[10px] text-description">16</span>
        </div>
        <p className="max-w-xl leading-relaxed">
          A shape inside another shares its center of curvature: its radius is the outer radius minus the padding between
          them. A picker card has radius 20 and padding 16, so a well inside it gets 4. SwiftUI can do the arithmetic
          itself with <code className="font-semibold text-ink">ConcentricRectangle</code> and{" "}
          <code className="font-semibold text-ink">containerShape(_:)</code>.
        </p>
      </div>

      <SectionTitle>Touch targets</SectionTitle>
      <div className="mt-6 flex flex-wrap items-end gap-10 rounded-card border border-garis/60 bg-surface p-6">
        <figure className="text-center">
          <div className="grid h-11 w-32 place-items-center rounded-md border border-dashed border-merah-tua/60">
            <span className="flex h-9 w-28 items-center justify-center rounded-full border border-garis bg-surface text-sm font-semibold text-ink">
              Cancel
            </span>
          </div>
          <figcaption className="mt-3 text-xs text-description">44pt target, 36pt drawn</figcaption>
        </figure>
        <p className="max-w-xl leading-relaxed">
          Every control gets at least 44 × 44 points to land on, whatever it draws: a compact button is drawn at 36, a
          sensor chip at 32. Players reach for the screen while standing over an instrument holding a mallet, which is
          not the moment for a six-point miss.
        </p>
      </div>
    </>
  );
}
