"use client";

import Link from "next/link";
import { ArrowRight } from "@moticon/react";
import { iconMeta } from "@/lib/icons";
import { Icon3D } from "@/components/three/Icon3D";

const FEATURED = ["Bell", "Heart", "Rocket", "Trash", "Settings"];

export function ThreeShowcase() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">New · 3D set</p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              The same icons, with real depth.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              All {iconMeta.length} icons are also available as glossy, lit 3D shapes. They keep their motion, turn toward your
              pointer and export as transparent PNGs.
            </p>
          </div>
          <Link href="/3d" className="btn btn-primary w-fit">
            Explore 3D icons <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-6 lg:grid-cols-5">
          {FEATURED.map((name, i) => (
            <Link
              key={name}
              href={`/3d/${name}`}
              className={`card-raised overflow-hidden transition-transform hover:-translate-y-1 ${i === 0 ? "col-span-2" : ""} ${
                i < 2 ? "sm:col-span-3" : "sm:col-span-2"
              } lg:col-span-1`}
            >
              <Icon3D name={name} className="aspect-square w-full" fallbackSize={72} />
              <span className="block border-t border-border px-4 py-3 text-sm font-semibold">{name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
