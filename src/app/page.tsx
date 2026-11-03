/* eslint-disable @next/next/no-img-element -- static export, plain SVGs */
import { LinkCard } from "@/components/link-card";
import { components } from "@/content/components";
import { foundations } from "@/content/nav";
import { principles } from "@/content/principles";
import { nawaSanga } from "@/tokens/colors";

export default function Home() {
  return (
    <>
      <section className="max-w-3xl">
        <p className="text-xs font-bold tracking-[0.18em] text-description uppercase">The Kotek design system</p>
        <h1 className="mt-3 font-display text-7xl leading-[0.9] text-ink sm:text-8xl">Laras</h1>
        <p className="mt-4 text-xl leading-relaxed text-ink/85">
          In gamelan, <em className="font-semibold text-ink not-italic">laras</em> is the tuning an ensemble shares. Every
          instrument in a set is forged to the same scale, so that two players&apos; halves of a kotekan lock into one line.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink/85">
          Laras is the same thing for Kotek: the principles, foundations and components every screen is tuned to, so the
          app sounds like one instrument wherever you are in it.
        </p>
      </section>

      {/* The app's ground in little: inside the gate, the gangsa, and Kipli to guide you. */}
      <div
        aria-hidden
        className="relative mt-12 h-[300px] overflow-hidden rounded-card border border-garis/60 bg-ground sm:h-[340px]"
      >
        <div className="gate-flank absolute -top-1 -left-[88px]" />
        <div className="gate-flank absolute -top-1 -right-[88px] -scale-x-100" />
        <img
          src="/art/gangsa-full.svg"
          alt=""
          width={474}
          height={245}
          className="absolute bottom-6 left-1/2 w-[min(420px,64%)] -translate-x-1/2"
        />
        <div className="absolute top-6 left-1/2 flex -translate-x-1/2 items-center gap-3.5 whitespace-nowrap max-sm:top-5 max-sm:scale-90">
          <img src="/art/kipli-happy.svg" alt="" width={59} height={52} className="h-[52px] w-[59px]" />
          <span className="tactile rounded-[14px] border-[1.5px] border-ink bg-surface px-4 py-2.5 text-[15px] text-ink [--base:var(--garis)]">
            <span className="typewriter inline-block">Om Swastiastu! I will guide you.</span>
          </span>
        </div>
      </div>

      {/* The four directions, as a strip. */}
      <div className="mt-6 grid grid-cols-4 overflow-hidden rounded-card border border-garis/60">
        {nawaSanga.map((c) => (
          <div key={c.name} className="h-3" style={{ background: c.hex }} title={`${c.name} · ${c.job}`} />
        ))}
      </div>

      <section className="mt-14 grid gap-5 md:grid-cols-3">
        <LinkCard href="/principles/" title="Principles">
          {principles.length} ideas every decision is checked against: {principles.map((p) => p.title).join(", ")}.
        </LinkCard>
        <LinkCard href="/foundations/" title="Foundations">
          The tokens underneath everything: {foundations.map((f) => f.title.toLowerCase()).join(", ")}.
        </LinkCard>
        <LinkCard href="/components/" title="Components">
          {components.length} building blocks from the app, with their specs and how to use them.
        </LinkCard>
      </section>

      <section className="mt-16 max-w-3xl rounded-card border border-garis/60 bg-surface p-6">
        <h2 className="font-display text-3xl text-ink">The rules, in one breath</h2>
        <p className="mt-3 leading-relaxed text-ink/85">
          One red button per screen. Gold means you did well, or this is selected. Tumpal triangles only on the selected
          card. Kipli speaks in the outlined bubble. Spacing on an 8-point grid, touch targets 44 points at least.
        </p>
      </section>

      <section className="mt-6 max-w-3xl rounded-card border border-garis/60 p-6">
        <h2 className="font-display text-3xl text-ink">Where the truth lives</h2>
        <p className="mt-3 leading-relaxed text-ink/85">
          The iOS app is the source, not the Figma file. Colors are read from its asset catalog by{" "}
          <code className="font-semibold text-ink">npm run sync-tokens</code>, so this site is painted with exactly the
          values it documents. Type sizes, spacing and component specs are taken from{" "}
          <code className="font-semibold text-ink">Theme.swift</code> and <code className="font-semibold text-ink">Core/UI</code>;
          when those change, update the matching file in <code className="font-semibold text-ink">src/tokens</code> or{" "}
          <code className="font-semibold text-ink">src/content</code>.
        </p>
      </section>
    </>
  );
}
