"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

const links = [
  { href: "/", label: "Map" },
  { href: "/work", label: "Departures" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const path = usePathname();
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Farouk Ayadi, home" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <span className="flex -space-x-1.5" aria-hidden>
            <span className="h-4 w-4 rounded-full border-2 border-paper bg-violet" />
            <span className="h-4 w-4 rounded-full border-2 border-paper bg-teal" />
            <span className="h-4 w-4 rounded-full border-2 border-paper bg-tomato" />
          </span>
          <span className="hidden sm:inline">Farouk Ayadi</span>
        </Link>
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={active(l.href) ? "page" : undefined}
                className="relative block px-2 py-1.5 text-sm font-medium sm:px-3.5">
                <span className={active(l.href) ? "text-ink" : "text-ink/60 hover:text-ink"}>{l.label}</span>
                {active(l.href) && (
                  <motion.span layoutId="nav-line" className="absolute inset-x-2 -bottom-[13px] h-[3px] rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
