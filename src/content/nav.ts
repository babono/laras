import { components } from "./components";
import { principles } from "./principles";

export type NavGroup = { title: string; href: string; items: { title: string; href: string }[] };

export const foundations = [
  { slug: "colors", title: "Colors", summary: "Nawa Sanga: the four directions, the colors alongside them, the two voices and how a strike landed." },
  { slug: "typography", title: "Typography", summary: "Katibeh for the voice, SF Pro Rounded for everything you read and tap, and the scale between them." },
  { slug: "spacing", title: "Spacing", summary: "The 8-point grid, the three control sizes, the tactile edge and the 44-point target." },
];

export const nav: NavGroup[] = [
  {
    title: "Principles",
    href: "/principles/",
    items: principles.map((p) => ({ title: p.title, href: `/principles/${p.slug}/` })),
  },
  {
    title: "Foundations",
    href: "/foundations/",
    items: foundations.map((f) => ({ title: f.title, href: `/foundations/${f.slug}/` })),
  },
  {
    title: "Components",
    href: "/components/",
    items: components.map((c) => ({ title: c.name, href: `/components/${c.slug}/` })),
  },
];
