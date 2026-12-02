"use client";

import Link from "next/link";
import { Bell, CheckCircle, CloudRain, Download, Heart, Search, ShoppingCart, Sparkles } from "@moticon/react";
import { Icon3D } from "@/components/three/Icon3D";

export function ExampleGallery() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
      <ExampleCard title="Notification action" note="The badge button rings when you point at it.">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold">Product updates</p>
            <p className="mt-1 text-xs text-muted">3 unread notifications</p>
          </div>
          <button
            type="button"
            aria-label="Open notifications"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:text-foreground"
          >
            <Bell size={20} strokeWidth={1.75} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
          </button>
        </div>
      </ExampleCard>

      <ExampleCard title="Success feedback" note="A status message plays its check when it shows up or is hovered.">
        <div data-moticon-trigger className="flex items-start gap-3 rounded-2xl border border-accent/25 bg-accent-dim p-4">
          <span className="mt-0.5 shrink-0 text-accent">
            <CheckCircle size={22} />
          </span>
          <div>
            <p className="text-sm font-semibold">Changes published</p>
            <p className="mt-1 text-xs leading-5 text-muted">Your production deployment is live.</p>
          </div>
        </div>
      </ExampleCard>

      <ExampleCard title="Primary actions" note="Each button explains itself: a drop, a beat, a roll.">
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary">
            <Download size={17} /> Download
          </button>
          <button type="button" className="btn btn-secondary">
            <Heart size={17} /> Save
          </button>
          <button type="button" className="btn btn-secondary">
            <ShoppingCart size={17} /> Add to cart
          </button>
        </div>
      </ExampleCard>

      <ExampleCard title="Data card" note="Weather and status icons give a glanceable sense of state.">
        <button type="button" className="flex w-full items-center justify-between rounded-2xl border border-border bg-background p-5 text-left">
          <span>
            <span className="block text-xs text-muted">Baku · today</span>
            <span className="num mt-1 block text-3xl font-semibold tracking-tight">18°</span>
            <span className="mt-2 block text-xs text-muted">Rain 72% · wind 14 km/h</span>
          </span>
          <span className="text-accent">
            <CloudRain size={44} strokeWidth={1.5} />
          </span>
        </button>
      </ExampleCard>

      <ExampleCard title="Search field" note="The field plays its lens while it has focus.">
        <label className="flex h-11 items-center gap-2 rounded-xl border border-border bg-background px-3 focus-within:border-accent">
          <Search size={17} className="text-muted" />
          <input id="example-search" placeholder="Search your workspace" className="focus-shell-input min-w-0 flex-1 bg-transparent text-sm placeholder:text-faint" />
          <kbd className="kbd hidden min-[360px]:inline-flex">Ctrl K</kbd>
        </label>
      </ExampleCard>

      <ExampleCard title="Feature label" note="Marketing cards can play their icon when the whole card is hovered.">
        <div data-moticon-trigger className="flex items-start gap-4 rounded-2xl border border-border bg-background p-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-dim text-accent">
            <Sparkles size={21} />
          </span>
          <div>
            <p className="text-sm font-semibold">Motion with meaning</p>
            <p className="mt-1 text-xs leading-5 text-muted">Each animation mirrors how the real object moves.</p>
          </div>
        </div>
      </ExampleCard>

      <ExampleCard title="Empty state in 3D" note="A 3D icon gives an empty screen something to look at. Hover the card.">
        <div data-moticon-trigger className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4">
          <Icon3D name="Inbox" className="aspect-square w-24 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-semibold">You&rsquo;re all caught up</p>
            <p className="mt-1 text-xs leading-5 text-muted">New messages will land here.</p>
          </div>
        </div>
      </ExampleCard>

      <ExampleCard title="Launch card in 3D" note="Hero and feature cards can carry a 3D icon as the star. Hover the card.">
        <Link
          href="/3d/Rocket"
          className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4"
        >
          <span className="min-w-0">
            <span className="block text-sm font-semibold">Ship faster</span>
            <span className="mt-1 block text-xs leading-5 text-muted">Download this one as PNG or GLB from its 3D page.</span>
          </span>
          <Icon3D name="Rocket" className="aspect-square w-24 shrink-0" />
        </Link>
      </ExampleCard>
    </div>
  );
}

function ExampleCard({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <article className="card min-w-0 p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{note}</p>
      </div>
      {children}
    </article>
  );
}
