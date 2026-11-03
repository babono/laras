/* eslint-disable @next/next/no-img-element -- static export, plain SVG */
import Link from "next/link";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-garis/50 bg-ground/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img src="/art/kipli-happy.svg" alt="" width={40} height={35} className="h-[35px] w-10" />
          <span className="flex items-baseline gap-2">
            <span className="font-display text-3xl leading-none text-ink">Laras</span>
            <span className="text-xs text-description">by Kotek</span>
          </span>
        </Link>
        <nav aria-label="Sections" className="ml-auto hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/principles/" className="text-description hover:text-ink">Principles</Link>
          <Link href="/foundations/" className="text-description hover:text-ink">Foundations</Link>
          <Link href="/components/" className="text-description hover:text-ink">Components</Link>
          <a href="https://kotek.app" className="font-semibold text-ink hover:underline">kotek.app ↗</a>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
