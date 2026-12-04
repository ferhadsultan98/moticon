"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code, Menu, Search, X } from "@moticon/react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SEARCH_EVENT } from "@/components/SearchCommand";
import { GITHUB_URL } from "@/lib/site";
import { formatStars } from "@/lib/github/format-stars";

const NAV = [
  { href: "/icons", label: "Icons" },
  { href: "/3d", label: "3D" },
  { href: "/scenes", label: "Scenes" },
  { href: "/playground", label: "Playground" },
  { href: "/docs", label: "Docs" },
  { href: "/examples", label: "Examples" },
  { href: "/changelog", label: "Changelog" },
];

/**
 * The moticon mark: a rounded "m" drawn with the same round stroke as the icons,
 * with motion lines trailing behind it. No background: it takes the accent color
 * of the current theme. On hover the lines stretch and the letter leans forward.
 */
export function LogoMark({ height = 20, className = "" }: { height?: number; className?: string }) {
  return (
    <svg
      width={(height * 25) / 16}
      height={height}
      viewBox="3.5 8 25 16"
      fill="none"
      aria-hidden="true"
      className={`logo-mark shrink-0 text-accent ${className}`}
    >
      <g stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        <path className="logo-m" d="M13 22.5V13a3.5 3.5 0 0 1 7 0v9.5M20 13a3.5 3.5 0 0 1 7 0v9.5" />
        <g className="logo-lines">
          <path d="M6.15 13.25H9.15" />
          <path d="M5.15 17.5H9.15" strokeOpacity=".5" />
          <path d="M5.15 21.75H9.15" strokeOpacity=".22" />
        </g>
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo flex items-center gap-2.5">
      <LogoMark height={20} />
      <span className="font-display text-[17px] font-bold tracking-tight text-foreground">
        moticon
      </span>
    </span>
  );
}

export function Header({ stars = null }: { stars?: number | null }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function openSearch() {
    window.dispatchEvent(new Event(SEARCH_EVENT));
    setMobileOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="moticon home" onClick={() => setMobileOpen(false)}>
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 text-sm md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  isActive(item.href)
                    ? "bg-surface-raised text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openSearch}
            className="hidden h-9 w-56 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground lg:flex"
          >
            <Search size={15} />
            <span className="flex-1 text-left">Search icons</span>
            <kbd className="kbd">Ctrl K</kbd>
          </button>
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search icons"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface-raised hover:text-foreground lg:hidden"
          >
            <Search size={17} />
          </button>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={stars !== null ? `moticon on GitHub, ${stars} stars` : "moticon on GitHub"}
            className="hidden h-9 items-center gap-2 rounded-xl px-3 text-sm text-muted transition-colors hover:bg-surface-raised hover:text-foreground sm:flex"
          >
            <Code size={16} />
            GitHub
            {stars !== null && (
              <span className="num rounded-md bg-surface-raised px-1.5 py-0.5 text-xs text-foreground">{formatStars(stars)}</span>
            )}
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-surface-raised md:hidden"
          >
            {mobileOpen ? <X size={18} trigger="none" /> : <Menu size={18} trigger="none" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <nav className="flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto px-4 py-4">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-3 text-[15px] transition-colors ${
                    isActive(item.href) ? "bg-surface-raised text-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl px-3 py-3 text-[15px] text-muted hover:text-foreground"
              >
                <Code size={16} /> GitHub
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
