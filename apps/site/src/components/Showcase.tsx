"use client";

import {
  Bell,
  Calendar,
  CheckCircle,
  CloudRain,
  Download,
  Heart,
  Home,
  Inbox,
  Search,
  Send,
  Settings,
  Trash,
  Upload,
} from "@moticon/react";

const NAV = [
  { label: "Home", Icon: Home, active: true },
  { label: "Inbox", Icon: Inbox, badge: "12" },
  { label: "Calendar", Icon: Calendar },
  { label: "Settings", Icon: Settings },
];

export function Showcase() {
  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow">In a real interface</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Motion that says what a button does.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Hover anything in this app. The icon follows the whole control, so a menu row, a toolbar button or
            a toast plays its icon without extra code.
          </p>
        </div>

        <div className="card-raised mx-auto max-w-5xl overflow-hidden" style={{ boxShadow: "var(--shadow-lg)" }}>
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate text-xs text-faint">app.yourproduct.com/home</span>
          </div>

          <div className="grid md:grid-cols-[220px_1fr]">
            <aside className="hidden border-r border-border p-3 md:block">
              <nav className="flex flex-col gap-0.5" aria-label="Example navigation">
                {NAV.map(({ label, Icon, active, badge }) => (
                  <button
                    key={label}
                    type="button"
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                      active ? "bg-surface-raised text-foreground" : "text-muted hover:bg-surface-raised hover:text-foreground"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.75} />
                    <span className="flex-1 text-left">{label}</span>
                    {badge && (
                      <span className="num rounded-md bg-accent-dim px-1.5 text-[11px] font-semibold text-accent">{badge}</span>
                    )}
                  </button>
                ))}
              </nav>
            </aside>

            <div className="min-w-0 p-4 sm:p-6">
              <div className="flex items-center gap-2">
                <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-background px-3 text-sm text-faint">
                  <Search size={16} />
                  <input
                    aria-label="Example search"
                    placeholder="Search files"
                    className="focus-shell-input min-w-0 flex-1 bg-transparent text-foreground placeholder:text-faint"
                  />
                </label>
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:text-foreground"
                >
                  <Bell size={18} strokeWidth={1.75} />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
                </button>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-[1.3fr_1fr]">
                <div className="rounded-2xl border border-border bg-background p-5">
                  <p className="text-sm font-semibold">Quarterly report.pdf</p>
                  <p className="mt-1 text-xs text-muted">2.4 MB · edited 3 min ago</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button type="button" className="btn btn-primary btn-sm">
                      <Download size={15} /> Download
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm">
                      <Send size={15} /> Share
                    </button>
                    <button type="button" aria-label="Save to favourites" className="btn btn-secondary btn-sm px-2.5">
                      <Heart size={15} />
                    </button>
                    <button type="button" aria-label="Delete" className="btn btn-secondary btn-sm px-2.5">
                      <Trash size={15} />
                    </button>
                  </div>
                </div>

                <button type="button" className="flex items-center justify-between rounded-2xl border border-border bg-background p-5 text-left">
                  <span>
                    <span className="block text-xs text-muted">Baku · now</span>
                    <span className="num mt-1 block text-3xl font-semibold tracking-tight">18°</span>
                    <span className="mt-1 block text-xs text-muted">Rain 72% · wind 14 km/h</span>
                  </span>
                  <span className="text-accent">
                    <CloudRain size={44} strokeWidth={1.5} />
                  </span>
                </button>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className="flex items-center gap-3 rounded-2xl border border-dashed border-border-strong p-5 text-left text-sm text-muted transition-colors hover:text-foreground"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-raised text-foreground">
                    <Upload size={18} />
                  </span>
                  <span>
                    <span className="block font-medium text-foreground">Upload files</span>
                    <span className="block text-xs">Drop here or browse</span>
                  </span>
                </button>
                <div
                  role="status"
                  data-moticon-trigger
                  className="flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent-dim p-5 text-sm"
                >
                  <span className="text-accent">
                    <CheckCircle size={22} />
                  </span>
                  <span>
                    <span className="block font-medium">Changes saved</span>
                    <span className="block text-xs text-muted">Your report is up to date.</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
