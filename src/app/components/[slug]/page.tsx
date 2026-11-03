import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoDont } from "@/components/do-dont";
import { PageHeader, SectionTitle } from "@/components/page-header";
import { Preview } from "@/components/previews";
import { components } from "@/content/components";

export const dynamicParams = false;

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = components.find((x) => x.slug === slug);
  return { title: c?.name, description: c?.summary };
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const c = components.find((x) => x.slug === slug);
  if (!c) notFound();

  return (
    <article>
      <PageHeader eyebrow="Component" title={c.name}>
        {c.summary}
      </PageHeader>
      <p className="mt-4 text-sm">
        <code className="font-semibold text-ink">{c.swift}</code> in <code className="text-description">Kotek/{c.file}</code>
      </p>

      <SectionTitle>Preview</SectionTitle>
      <div className="mt-6 space-y-4">
        {c.variants.map((v) => (
          <figure key={v.id} className="overflow-hidden rounded-card border border-garis/60">
            {/* Wider-than-phone previews (the landscape top bar) scroll here rather than squash. */}
            <div className="overflow-x-auto bg-ground">
              <div className="flex min-h-44 w-max min-w-full items-center justify-center p-8">
                <Preview id={`${c.slug}/${v.id}`} />
              </div>
            </div>
            <figcaption className="border-t border-garis/50 bg-surface px-5 py-3 text-sm text-ink/80">
              <span className="font-bold text-ink">{v.label}</span>
              {v.note && <span> · {v.note}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <SectionTitle>Specs</SectionTitle>
      <dl className="mt-6 divide-y divide-garis/50 rounded-card border border-garis/60 bg-surface">
        {c.specs.map(([k, v]) => (
          <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[200px_1fr]">
            <dt className="text-sm font-bold text-ink">{k}</dt>
            <dd className="text-sm leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>

      {c.guidance && (
        <>
          <SectionTitle>Guidance</SectionTitle>
          <ol className="mt-6 max-w-3xl space-y-7">
            {c.guidance.map((g) => (
              <li key={g.title}>
                <h3 className="text-lg font-bold text-ink">{g.title}</h3>
                <p className="mt-2 leading-relaxed">{g.body}</p>
              </li>
            ))}
          </ol>
        </>
      )}

      <SectionTitle>Usage</SectionTitle>
      <DoDont dos={c.do} donts={c.dont} />
    </article>
  );
}
