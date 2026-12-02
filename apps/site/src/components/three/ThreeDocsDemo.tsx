"use client";

import Link from "next/link";
import { Bell, Heart, Rocket } from "@moticon/react/3d";

// The package's own 3D components, used exactly as the docs show them.
const ICONS = [
  { name: "Bell", Icon: Bell },
  { name: "Rocket", Icon: Rocket },
  { name: "Heart", Icon: Heart },
];

/** Three live 3D icons for the docs: hover one to play it, click to open its page. */
export function ThreeDocsDemo() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {ICONS.map(({ name, Icon }) => (
        <Link
          key={name}
          href={`/3d/${name}`}
          className="card-raised overflow-hidden transition-transform hover:-translate-y-0.5"
        >
          <Icon
            size="100%"
            poster={`/3d/${name}.webp`}
            style={{ display: "block", height: "auto", aspectRatio: "1" }}
          />
          <span className="block border-t border-border px-3 py-2 text-center text-xs text-muted">{name}</span>
        </Link>
      ))}
    </div>
  );
}
