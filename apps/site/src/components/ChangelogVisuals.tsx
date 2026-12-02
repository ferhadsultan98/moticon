"use client";

import Link from "next/link";
import { iconComponents } from "@/lib/icons";
import { Icon3D } from "@/components/three/Icon3D";

const THREE_D = ["Bell", "Rocket", "Heart", "Settings", "Trash"];
const FLAT = ["Bell", "Heart", "Download", "Send", "Trash", "Settings", "Mail", "Search", "Rocket", "CloudRain", "Lock", "Sparkles"];

/** The latest release: the 3D set, live. Hover a shape to play it, click to open its page. */
export function ThreeDRelease() {
  return (
    <div className="motion-preview-surface grid grid-cols-3 gap-2 rounded-2xl border border-border p-3 sm:grid-cols-5">
      {THREE_D.map((name, i) => (
        <Link
          key={name}
          href={`/3d/${name}`}
          aria-label={`${name} in 3D`}
          className={`rounded-xl transition-colors hover:bg-surface/70 ${i > 2 ? "hidden sm:block" : ""}`}
        >
          <Icon3D name={name} className="aspect-square w-full" />
        </Link>
      ))}
    </div>
  );
}

/** The first release: a wall of flat icons that play as they scroll in, and again on hover. */
export function FlatRelease() {
  return (
    <div className="motion-preview-surface grid grid-cols-4 gap-1 rounded-2xl border border-border p-3 sm:grid-cols-6">
      {FLAT.map((name) => {
        const Icon = iconComponents[name];
        return (
          <span
            key={name}
            data-moticon-trigger
            className="flex aspect-square items-center justify-center rounded-xl text-foreground transition-colors hover:bg-surface/70"
          >
            <Icon size={30} strokeWidth={1.75} playOnView />
          </span>
        );
      })}
    </div>
  );
}
