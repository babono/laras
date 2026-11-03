"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/nav";

/** The section tree, shared by the sidebar and the mobile menu. Gold marks where you are: gold is "this is selected". */
export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <div className="space-y-7">
      {nav.map((group) => (
        <div key={group.href}>
          <Link
            href={group.href}
            onClick={onNavigate}
            className="text-xs font-bold tracking-[0.18em] text-description uppercase hover:text-ink"
          >
            {group.title}
          </Link>
          <ul className="mt-3 space-y-0.5 border-l-2 border-garis/50">
            {group.items.map((item) => {
              const active = path === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-sm ${
                      active ? "border-kuning font-semibold text-ink" : "border-transparent text-ink/75 hover:border-garis hover:text-ink"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
