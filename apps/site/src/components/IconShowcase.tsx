"use client";

import { useState } from "react";
import type { MoticonIcon } from "@moticon/react";
import { iconComponents } from "@/lib/icons";
import { appFor } from "@/components/platformApps";

function Glyph({ name, size }: { name: string; size: number }) {
  const I = iconComponents[name];
  return I ? <I size={size} strokeWidth={2} trigger="self" /> : null;
}

const ZOOMS = [
  { label: "100%", size: 24 },
  { label: "200%", size: 48 },
  { label: "1000%", size: 240 },
];
const REAL_SIZES = [16, 20, 24, 32, 48];

/**
 * Two views under the icon page's stage: the icon on its 24 × 24 grid at
 * 100%, 200% and 1000% (like a pixel inspector), and the icon in everyday UI:
 * a toolbar, a menu row, a tab bar and a toast.
 */
export function IconShowcase({
  name,
  category,
  Icon,
  color,
  strokeWidth,
  speed,
}: {
  name: string;
  category: string;
  Icon: MoticonIcon;
  color?: string;
  strokeWidth: number;
  speed: number;
}) {
  const [zoom, setZoom] = useState(2);
  const [on, setOn] = useState(false);
  const toggle = Boolean(Icon.motion.toggle);
  const title = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  const app = appFor(category);
  const { size } = ZOOMS[zoom];
  const cell = size / 24;
  // A toggle shows its state from a click; every other icon plays from hover and focus.
  const state = toggle ? { animate: on } : {};
  const press = toggle ? { "aria-pressed": on, onClick: () => setOn((v) => !v) } : {};

  return (
    <div className="mt-4 grid min-w-0 gap-4 lg:grid-cols-2">
      <section className="card min-w-0 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">On the grid</h2>
          <div className="flex gap-1 rounded-xl bg-surface-raised p-1" role="group" aria-label="Zoom">
            {ZOOMS.map((z, i) => (
              <button
                key={z.label}
                type="button"
                onClick={() => setZoom(i)}
                aria-pressed={zoom === i}
                className={`num rounded-lg px-2.5 py-1 text-xs transition-colors ${
                  zoom === i ? "bg-surface text-foreground shadow-[var(--shadow)]" : "text-muted hover:text-foreground"
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="relative mx-auto flex h-[264px] w-full items-center justify-center overflow-hidden rounded-xl bg-background"
          aria-label={`${name} at ${ZOOMS[zoom].label}`}
          data-moticon-trigger
        >
          <span
            className="relative block text-foreground"
            style={{
              width: size,
              height: size,
              backgroundImage:
                zoom > 0
                  ? `linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)`
                  : undefined,
              backgroundSize: `${cell}px ${cell}px`,
              outline: "1px solid var(--border-strong)",
            }}
          >
            <Icon size={size} color={color} strokeWidth={strokeWidth} speed={speed} trigger="auto" {...state} />
          </span>
        </button>
        <div className="mt-4 flex items-end justify-center gap-5 text-foreground">
          {REAL_SIZES.map((s) => (
            <span key={s} className="flex flex-col items-center gap-1.5">
              <Icon size={s} color={color} strokeWidth={strokeWidth} speed={speed} trigger="self" {...state} />
              <span className="num text-[11px] text-muted">{s}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="card min-w-0 p-5 sm:p-6">
        <h2 className="mb-4 text-sm font-semibold">In action</h2>
        <div className="space-y-3 text-sm">
          {/* a toolbar: the icon among the app's other actions */}
          <div className="flex items-center gap-1 rounded-xl border border-border bg-background p-1.5" role="toolbar" aria-label={`${app.app} toolbar`}>
            <button type="button" className="rounded-lg p-2 text-muted hover:bg-surface-raised hover:text-foreground" aria-label={app.tabs[1][1]}>
              <Glyph name={app.tabs[1][0]} size={18} />
            </button>
            <button type="button" className="rounded-lg bg-surface-raised p-2 text-foreground" aria-label={title} {...press}>
              <Icon size={18} color={color} strokeWidth={strokeWidth} speed={speed} {...state} />
            </button>
            <button type="button" className="rounded-lg p-2 text-muted hover:bg-surface-raised hover:text-foreground" aria-label="Share">
              <Glyph name="Share" size={18} />
            </button>
            <span className="ml-auto truncate pr-2 text-xs text-muted">{app.app}</span>
          </div>

          {/* a menu: the icon as one of the app's commands */}
          <div className="rounded-xl border border-border bg-background p-1.5" role="menu" aria-label={`${app.app} menu`}>
            <button type="button" role="menuitem" className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-surface-raised" {...press}>
              <Icon size={17} color={color} strokeWidth={strokeWidth} speed={speed} {...state} />
              <span className="flex-1 text-foreground">{title}</span>
              <kbd className="num rounded border border-border px-1.5 text-[11px] text-muted">⌘ K</kbd>
            </button>
            <button type="button" role="menuitem" className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-muted hover:bg-surface-raised hover:text-foreground">
              <Glyph name={app.rows[0][0]} size={17} />
              <span className="flex-1">{app.rows[0][1]}</span>
            </button>
          </div>

          {/* a tab bar: the icon as one of the app's sections */}
          <nav className="flex justify-around rounded-xl border border-border bg-background py-2" aria-label={`${app.app} tabs`}>
            {[app.tabs[0], null, app.tabs[2]].map((tab, i) =>
              tab ? (
                <button key={tab[1]} type="button" className="flex flex-col items-center gap-1 px-3 text-[11px] text-faint hover:text-foreground">
                  <Glyph name={tab[0]} size={20} />
                  {tab[1]}
                </button>
              ) : (
                <button key={`icon-${i}`} type="button" className="flex flex-col items-center gap-1 px-3 text-[11px] font-semibold text-foreground" {...press}>
                  <Icon size={20} color={color} strokeWidth={strokeWidth} speed={speed} {...state} />
                  {title}
                </button>
              )
            )}
          </nav>

          {/* a toast */}
          <div className="flex items-center gap-3 rounded-xl bg-foreground px-4 py-3 text-background shadow-[var(--shadow)]" data-moticon-trigger>
            <Icon size={18} strokeWidth={strokeWidth} speed={speed} playOnView="always" {...state} />
            <span className="flex-1">{title}</span>
            <span className="text-xs opacity-60">Just now</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">
          {toggle ? "Click any of them: the icon follows your state." : "Hover or tab through them: each control plays its icon."}
        </p>
      </section>
    </div>
  );
}
