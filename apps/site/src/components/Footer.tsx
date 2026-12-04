import Link from "next/link";
import { Logo } from "@/components/Header";
import { GITHUB_URL } from "@/lib/site";

const COLUMNS = [
  {
    title: "Library",
    links: [
      { href: "/icons", label: "All icons" },
      { href: "/3d", label: "3D icons" },
      { href: "/scenes", label: "Scenes" },
      { href: "/playground", label: "Playground" },
      { href: "/examples", label: "Examples" },
    ],
  },
  {
    title: "Developers",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/changelog", label: "Changelog" },
      { href: GITHUB_URL, label: "GitHub", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-6 text-muted">
            Animated React icons with motion written for each object, plus a 3D set you can export as PNG or GLB. Icon shapes from Lucide. MIT licensed.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-semibold text-foreground">{column.title}</p>
            <ul className="mt-4 space-y-3 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  {"external" in link ? (
                    <a href={link.href} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-foreground">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-muted transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-faint sm:flex-row sm:justify-between sm:px-6">
          <span>© 2026 Farhad Sultanov</span>
          <span>Respects reduced-motion settings</span>
        </div>
      </div>
    </footer>
  );
}
