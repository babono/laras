import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Preview } from "@/components/previews";
import { components } from "@/content/components";

export const metadata: Metadata = { title: "Components" };

export default function Components() {
  return (
    <>
      <PageHeader eyebrow="Components" title="Building blocks">
        The shared components in the app&apos;s Core/UI. Each is shown here as a web replica built from the same
        numbers: press one to see it sink onto its edge. Use them before building something new, and promote a component here only once a second screen needs
        it.
      </PageHeader>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {components.map((c) => (
          <Link
            key={c.slug}
            href={`/components/${c.slug}/`}
            className="group overflow-hidden rounded-card border border-garis/60 bg-surface transition-colors hover:border-garis"
          >
            <div className="pointer-events-none grid min-h-52 place-items-center overflow-hidden border-b border-garis/40 bg-ground p-6" inert>
              <Preview id={`${c.slug}/${c.variants[0].id}`} />
            </div>
            <div className="p-5">
              <h2 className="font-display text-3xl text-ink">{c.name}</h2>
              <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{c.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
