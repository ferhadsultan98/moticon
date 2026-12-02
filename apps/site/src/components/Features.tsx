"use client";

import { Accessibility, Package, Settings, Zap } from "@moticon/react";

const features = [
  {
    title: "Motion written per object",
    body: "A bell swings from its top, a trash lid lifts, a box squashes before it jumps. Each move winds up, overshoots and settles.",
    Icon: Zap,
  },
  {
    title: "Plays from the whole control",
    body: "Hover, keyboard focus or a tap on the button, link or menu row around an icon plays it. No wrapper code.",
    Icon: Settings,
  },
  {
    title: "Small and typed",
    body: "Each icon is its own module, fully typed. Control it with props or a ref: animate, loop, speed, start and stop.",
    Icon: Package,
  },
  {
    title: "Accessible by default",
    body: "Icons are hidden from screen readers unless you label them, and they stay still when the system asks for less motion.",
    Icon: Accessibility,
  },
];

export function Features() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">Why moticon</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Built for people who care what the motion says.
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, body, Icon }) => (
            <article key={title} data-moticon-trigger className="card p-6 transition-shadow hover:shadow-[var(--shadow)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-dim text-accent">
                <Icon size={22} strokeWidth={1.75} playOnView />
              </span>
              <h3 className="mt-6 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
