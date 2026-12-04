import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { FlatRelease, ThreeDRelease } from "@/components/ChangelogVisuals";
import { GITHUB_URL, INSTALL_COMMAND } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog",
  description: "New icons, 3D, improvements and releases from moticon.",
};

interface Change {
  title: string;
  text?: string;
  href?: string;
}

interface Release {
  version: string;
  date: string;
  title: string;
  summary: string;
  visual: "3d" | "flat";
  changes: { kind: "New" | "Improved"; items: Change[] }[];
}

const RELEASES: Release[] = [
  {
    version: "Unreleased",
    date: "December 2026",
    title: "3D icons and expressive motion",
    summary:
      "Every icon now has a glossy 3D twin you can download, and every flat icon moves with a wind-up, an overshoot and a settle.",
    visual: "3d",
    changes: [
      {
        kind: "New",
        items: [
          { title: "A 3D set in @moticon/react/3d", text: "All 415 icons as lit 3D shapes that keep their motion and turn toward the pointer, imported like the flat ones.", href: "/docs#3d" },
          { title: "Toggle icons", text: "30 icons that switch between two states from your own state: menu and close, play and pause, mute, theme, sidebar, fullscreen, list and grid, like, save and more.", href: "/docs#toggles" },
          { title: "Loaders and reactions", text: "17 loaders that loop without a seam (spinners, typing dots, an equalizer, a radar, sync and transfer arrows) and 25 reactions: likes, confetti, a notification badge, faces, a crown, read receipts and more.", href: "/docs#loaders" },
          { title: "87 new icons", text: "The toggles, loaders and reactions, plus Balloon, Bike, Bomb, Candle, Drum, Dumbbell, Guitar, Kite, Magnet, Metronome, Plane, Ship, Swing, Trumpet and Windmill. 415 in total.", href: "/icons" },
          { title: "Scenes", text: "13 animated illustrations for empty, success and error states, built from the icons, in @moticon/react/scenes.", href: "/scenes" },
          { title: "Frame and badge on every icon page", text: "Put an icon on a circle or rounded square, add padding, turn it, or add a dot, count, plus or check badge; the copied code follows.", href: "/icons/Bell" },
          { title: "A better catalog", text: "One color and stroke for every icon, a collection whose imports copy in one go, filters for one-shot, pose, toggle and new icons, and popular searches.", href: "/icons" },
          { title: "Vue, Svelte, Angular and HTML", text: "@moticon/web is a <moticon-icon> custom element with the same motion as the React icons and no dependencies.", href: "/docs#web" },
          { title: "Smarter search", text: "Search understands everyday words (\"delete\" finds Trash, \"gear\" finds Settings) and forgives a typo.", href: "/icons" },
          { title: "The grid and real UI on every icon page", text: "See an icon at 100%, 200% and 1000% on its 24 × 24 grid, and inside a toolbar, a menu, a tab bar and a toast.", href: "/icons/Bell" },
          { title: "Lottie files for mobile", text: "@moticon/lottie has every icon as a Lottie animation with the same motion, for iOS, Android, Flutter and React Native, and each icon page has a Lottie download.", href: "/docs#lottie" },
          { title: "PNG and GLB export", text: "render3DImage and export3DModel turn any 3D icon into a transparent PNG or a glTF model.", href: "/docs#3d-export" },
          { title: "A page for every 3D icon", text: "Color, speed, background and timeline, with PNG and GLB downloads.", href: "/3d/Bell" },
          { title: "Levels", text: "Wifi, Signal, Volume2, Battery, BatteryFull and Gauge show a value from 0 to 1.", href: "/docs#levels" },
          { title: "playOnView", text: "Icons can play by themselves when they scroll into view.", href: "/docs#on-view" },
          { title: "New props and a ref", text: "trigger, animate, loop and speed, plus start() and stop() through a ref.", href: "/docs#props" },
        ],
      },
      {
        kind: "Improved",
        items: [
          { title: "Every motion rewritten", text: "A wind-up before the move, an overshoot and a settle, and parts that move a beat apart." },
          { title: "Plays from the whole control", text: "Hovering, focusing or tapping the button, link or menu row around an icon plays it." },
          { title: "Motions finish", text: "One-shot motions land at rest even when the pointer leaves halfway." },
          { title: "Ready for Next.js and screen readers", text: "Ships with a “use client” directive and hides icons from screen readers by default." },
          {
            title: "3D across the site",
            text: "The playground, search, docs and examples all work with 3D, and 3D icons show a still image while they load.",
            href: "/playground",
          },
        ],
      },
    ],
  },
  {
    version: "0.1.0",
    date: "August 22, 2026",
    title: "The first motion set",
    summary: "328 React icons, each with a hand-built animation, plus a playground and a page for every icon.",
    visual: "flat",
    changes: [
      {
        kind: "New",
        items: [
          { title: "328 hand-animated React icons", href: "/icons" },
          { title: "Hover and tap interaction mechanics" },
          { title: "TypeScript props and tree-shakeable exports" },
          { title: "Reduced-motion support" },
          { title: "Interactive playground and icon detail pages", href: "/playground" },
        ],
      },
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        <header className="flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Changelog</p>
            <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-6xl">What&rsquo;s new</h1>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
              New icons, new motion and the refinements in between, newest first.
            </p>
          </div>
          <dl className="flex gap-8 text-sm">
            <div>
              <dt className="text-faint">Latest</dt>
              <dd className="mt-1 font-semibold">{RELEASES[0].date}</dd>
            </div>
            <div>
              <dt className="text-faint">Releases</dt>
              <dd className="num mt-1 font-semibold">{RELEASES.length}</dd>
            </div>
          </dl>
        </header>

        <ol className="mt-4">
          {RELEASES.map((release, index) => (
            <ReleaseEntry key={release.version} release={release} last={index === RELEASES.length - 1} />
          ))}
        </ol>

        <section className="card mt-16 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-xl font-bold tracking-[-0.02em]">Get the latest</p>
            <code className="mt-2 block font-mono text-sm text-muted">{INSTALL_COMMAND}</code>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/docs" className="btn btn-primary">
              Read the docs
            </Link>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn btn-secondary">
              GitHub
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ReleaseEntry({ release, last }: { release: Release; last: boolean }) {
  const unreleased = release.version === "Unreleased";
  const counts = release.changes.map((group) => `${group.items.length} ${group.kind.toLowerCase()}`).join(" · ");
  const id = unreleased ? "unreleased" : `v${release.version}`;

  return (
    <li id={id} className="grid scroll-mt-24 gap-6 pt-12 md:grid-cols-[190px_minmax(0,1fr)] md:gap-10">
      {/* When: stays in view while its release scrolls past */}
      <div className="md:sticky md:top-24 md:self-start">
        <a href={`#${id}`} className="inline-flex">
          <span
            className={`num inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold ${
              unreleased ? "bg-accent-dim text-accent" : "border border-border bg-surface text-foreground"
            }`}
          >
            {unreleased ? "Unreleased" : `v${release.version}`}
          </span>
        </a>
        <p className="mt-3 text-sm font-medium text-foreground">{release.date}</p>
        <p className="mt-1 text-xs text-faint">{counts}</p>
      </div>

      {/* What: a timeline rail with a dot on each release */}
      <div className={`relative min-w-0 border-l border-border pl-6 sm:pl-10 ${last ? "pb-2" : "pb-12"}`}>
        <span
          aria-hidden
          className={`absolute -left-[5px] top-2.5 h-[9px] w-[9px] rounded-full ring-4 ring-background ${
            unreleased ? "bg-accent" : "bg-faint"
          }`}
        />
        <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{release.title}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{release.summary}</p>

        <div className="mt-7">{release.visual === "3d" ? <ThreeDRelease /> : <FlatRelease />}</div>

        <div className="mt-8 space-y-8">
          {release.changes.map((group) => (
            <section key={group.kind}>
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-faint">
                <span className={`h-1.5 w-1.5 rounded-full ${group.kind === "New" ? "bg-accent" : "bg-muted"}`} />
                {group.kind}
              </h3>
              <ul className="mt-3 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <ChangeRow item={item} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </li>
  );
}

function ChangeRow({ item }: { item: Change }) {
  const body = (
    <>
      <span className="min-w-0">
        <span className="block text-[15px] font-medium text-foreground">{item.title}</span>
        {item.text && <span className="mt-0.5 block text-sm leading-6 text-muted">{item.text}</span>}
      </span>
      {item.href && (
        <span aria-hidden className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-foreground">
          →
        </span>
      )}
    </>
  );
  const row = "flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5";
  return item.href ? (
    <Link href={item.href} className={`group ${row} transition-colors hover:bg-surface-raised`}>
      {body}
    </Link>
  ) : (
    <div className={row}>{body}</div>
  );
}
