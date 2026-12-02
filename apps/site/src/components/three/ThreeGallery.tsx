"use client";

import Link from "next/link";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { Search } from "@moticon/react";
import { iconMeta } from "@/lib/icons";
import { colorsFor } from "@/lib/palette";
import { Icon3D } from "@/components/three/Icon3D";

const FEATURED = ["Bell", "Heart", "Rocket", "Trash", "Settings"];
const CATEGORIES = [...new Set(iconMeta.map((item) => item.category))].sort();

export function ThreeGallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  // /3d?category=… (from a detail page's breadcrumb) opens on that category.
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("category");
    if (!initial || !CATEGORIES.includes(initial)) return;
    const frame = window.requestAnimationFrame(() => setCategory(initial));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return iconMeta.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (!q || item.name.toLowerCase().includes(q) || item.mechanic.includes(q) || item.tags.some((t) => t.includes(q)))
    );
  }, [query, category]);
  const shown = useMemo(() => new Set(filtered.map((item) => item.name)), [filtered]);

  return (
    <>
      <section className="hero-glow">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16">
          <div className="max-w-3xl">
            <p className="eyebrow">New · 3D set</p>
            <h1 className="font-display mt-4 text-[40px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[68px]">
              Every icon, <span className="text-faint">now in real 3D.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-7 text-muted">
              All {iconMeta.length} icons rebuilt as glossy, lit 3D shapes that keep their motion and turn toward your pointer.
              Made for hero sections, empty states and feature cards, where an icon has room to be the star.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-6 lg:grid-cols-5">
            {FEATURED.map((name, i) => {
              const meta = iconMeta.find((m) => m.name === name)!;
              return (
                <Link
                  key={name}
                  href={`/3d/${name}`}
                  className={`card-raised group overflow-hidden text-left transition-transform hover:-translate-y-1 ${
                    i === 0 ? "col-span-2" : ""
                  } ${i < 2 ? "sm:col-span-3" : "sm:col-span-2"} lg:col-span-1`}
                >
                  <Icon3D name={name} className="aspect-square w-full" fallbackSize={72} />
                  <span className="block border-t border-border px-4 py-3">
                    <span className="block text-base font-semibold">{name}</span>
                    <span className="block text-sm capitalize text-muted">{meta.mechanic}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6" aria-label="All 3D icons">
        <div className="sticky top-16 z-20 -mx-4 bg-background/85 px-4 pb-3 pt-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
          <label className="flex h-14 items-center gap-3 rounded-2xl border border-border-strong bg-surface px-4 shadow-[var(--shadow)] focus-within:border-accent">
            <Search size={20} className="shrink-0 text-muted" trigger="none" />
            <input
              id="search-3d"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${iconMeta.length} 3D icons`}
              className="focus-shell-input min-w-0 flex-1 bg-transparent text-[16px] placeholder:text-faint"
            />
            <span className="num hidden text-sm text-faint sm:inline">{filtered.length} icons</span>
          </label>
          <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto" role="group" aria-label="Categories">
            <button type="button" className="chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
              All
            </button>
            {CATEGORIES.map((value) => (
              <button key={value} type="button" className="chip" aria-pressed={category === value} onClick={() => setCategory(value)}>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colorsFor(value).color }} />
                {value}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 rounded-3xl border border-dashed border-border-strong px-6 py-20 text-center text-muted">
            No 3D icon matches &ldquo;{query}&rdquo;.
          </div>
        )}
        {/* Every tile stays mounted; filtering only hides tiles, so nothing is rebuilt. */}
        <div className="mt-4 grid grid-cols-2 gap-2 min-[480px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {iconMeta.map((item) => (
            <Tile3D key={item.name} name={item.name} hidden={!shown.has(item.name)} />
          ))}
        </div>
      </section>
    </>
  );
}

/**
 * A grid tile shows a pre-rendered image. Only while it is hovered or focused
 * does a live 3D view replace it, so the page draws at most one or two live icons.
 */
export const Tile3D = memo(function Tile3D({ name, hidden = false }: { name: string; hidden?: boolean }) {
  const [live, setLive] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const wake = () => {
    window.clearTimeout(timer.current);
    setLive(true);
  };
  const sleep = () => {
    window.clearTimeout(timer.current);
    // Let the motion finish before going back to the still image.
    timer.current = window.setTimeout(() => {
      setLive(false);
      setDrawn(false);
    }, 1500);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <Link
      href={`/3d/${name}`}
      hidden={hidden}
      onPointerEnter={(e) => e.pointerType !== "touch" && wake()}
      onPointerLeave={(e) => e.pointerType !== "touch" && sleep()}
      onFocus={wake}
      onBlur={sleep}
      className="group rounded-2xl border border-transparent text-left transition-colors hover:border-border hover:bg-surface hover:shadow-[var(--shadow)] [content-visibility:auto] [contain-intrinsic-size:auto_220px]"
    >
      <span className="relative block aspect-square w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/3d/${name}.webp`}
          alt=""
          width={320}
          height={320}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={`absolute inset-0 h-full w-full select-none transition-opacity duration-150 ${drawn ? "opacity-0" : "opacity-100"}`}
        />
        {/* Mounted on the first hover, which it plays right away; while it stays
            mounted it listens to the tile itself, so every later hover plays too. */}
        {live && (
          <span className="absolute inset-0">
            <Icon3D
              name={name}
              className="h-full w-full"
              fallback={false}
              playOnMount
              onBuilt={() => setDrawn(true)}
            />
          </span>
        )}
      </span>
      <span className="block truncate px-3 pb-3 text-center text-[13px] text-muted group-hover:text-foreground">{name}</span>
    </Link>
  );
});
