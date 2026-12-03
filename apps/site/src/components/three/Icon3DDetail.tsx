"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ArrowRight, Download, RefreshCw } from "@moticon/react";
import { iconComponents, iconMeta, type IconMeta } from "@/lib/icons";
import { colorsFor, PALETTE } from "@/lib/palette";
import { Breadcrumb } from "@/components/Breadcrumb";
import { MotionTimeline, motionLength } from "@/components/MotionTimeline";
import { Icon3D, type Icon3DHandle } from "@/components/three/Icon3D";
import { Tile3D } from "@/components/three/ThreeGallery";
import { code3D, downloadGlb, downloadPng } from "@/components/three/download";
import { useReplay3D } from "@/components/three/useReplay3D";
import { CodeBlock } from "@/components/CodeBlock";

const SWATCHES = Array.from(new Set(Object.values(PALETTE).map((p) => p.color))).slice(0, 10);

const SURFACES = [
  { value: "surface", label: "Page" },
  { value: "#0b0e14", label: "Ink" },
  { value: "#ffffff", label: "White" },
  { value: "#0f2a1d", label: "Forest" },
];


export function Icon3DDetail({ name }: { name: string }) {
  const meta = iconMeta.find((item) => item.name === name);
  const Flat = iconComponents[name];
  const base = colorsFor(meta?.category ?? "Miscellaneous");
  const [color, setColor] = useState(base.color);
  const [speed, setSpeed] = useState(1);
  const [surface, setSurface] = useState("surface");
  const [exporting, setExporting] = useState(false);
  const [built, setBuilt] = useState(false);
  const stage = useRef<Icon3DHandle>(null);
  const box = useRef<HTMLButtonElement>(null);
  const hold = Flat?.motion.mode === "hold";
  const replay = useReplay3D(stage, box, { hold, ready: built, key: speed });

  const sameCategory = useMemo(
    () => (meta ? iconMeta.filter((item) => item.category === meta.category && item.name !== name).slice(0, 12) : []),
    [meta, name]
  );
  const sameMotion = useMemo(
    () => (meta ? iconMeta.filter((item) => item.mechanic === meta.mechanic && item.name !== name).slice(0, 12) : []),
    [meta, name]
  );

  if (!meta || !Flat) return null;

  const once = Flat.motion.mode === "once";
  const toggle = Boolean(Flat.motion.toggle);
  const length = Math.round((motionLength(Flat.motion) / speed) * 1000);
  const label = meta.mechanic[0].toUpperCase() + meta.mechanic.slice(1);
  const accent = color === base.color ? base.accent : color;
  const stageBg = surface === "surface" ? undefined : surface;
  const swatches = [base.color, ...SWATCHES.filter((s) => s !== base.color)].slice(0, 9);

  async function exportGlb() {
    setExporting(true);
    try {
      await downloadGlb(stage.current, name);
    } finally {
      setExporting(false);
    }
  }

  return (
    <main className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-12">
      <Breadcrumb
        items={[
          { label: "3D", href: "/3d" },
          { label: meta.category, href: `/3d?category=${encodeURIComponent(meta.category)}` },
          { label: name },
        ]}
      />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">{name}</h1>
          <p className="mt-2 text-base text-muted">
            {label} in 3D ·{" "}
            {toggle ? "switches between two states" : once ? "plays once and lands at rest" : "leans into a pose while active"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => downloadPng(stage.current, name)} disabled={!built} className="btn btn-secondary">
            <Download size={16} /> PNG 1024
          </button>
          <button type="button" onClick={exportGlb} disabled={!built || exporting} className="btn btn-primary">
            <Download size={16} /> {exporting ? "Exporting…" : "GLB model"}
          </button>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        <section className="card min-w-0 overflow-hidden">
          <button
            ref={box}
            type="button"
            onClick={replay}
            aria-label={`Replay ${name}`}
            className={`relative flex min-h-[320px] w-full items-center justify-center sm:min-h-[460px] ${
              surface === "surface" ? "motion-preview-surface" : "preview-grid"
            }`}
            style={stageBg ? { backgroundColor: stageBg } : undefined}
          >
            <Icon3D
              ref={stage}
              name={name}
              color={color}
              accent={accent}
              speed={speed}
              trigger="none"
              fallbackSize={120}
              onBuilt={() => setBuilt(true)}
              className="aspect-square w-full max-w-[440px]"
            />
            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-lg bg-surface/85 px-2.5 py-1 text-xs text-muted backdrop-blur">
              <RefreshCw size={12} trigger="none" /> Click to replay
            </span>
          </button>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
            <span className="text-xs text-muted">Replays every few seconds while on screen · turns toward your pointer</span>
            <div className="flex gap-1.5" role="group" aria-label="Preview background">
              {SURFACES.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSurface(option.value)}
                  aria-label={`${option.label} background`}
                  aria-pressed={surface === option.value}
                  className={`h-7 w-7 rounded-lg border transition-transform hover:scale-105 ${
                    surface === option.value ? "border-foreground ring-2 ring-foreground/15" : "border-border-strong"
                  }`}
                  style={{ background: option.value === "surface" ? "var(--background)" : option.value }}
                />
              ))}
            </div>
          </div>
        </section>

        <aside className="card min-w-0 space-y-6 p-5 sm:p-6">
          <div className="grid grid-cols-3 gap-2">
            <Fact label="Motion" value={meta.mechanic} />
            <Fact label="Length" value={`${length} ms`} />
            <Fact label="Plays" value={toggle ? "Toggle" : once ? "Once" : "Pose"} />
          </div>

          <div>
            <span className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted">Color</span>
              <span className="num text-foreground">{color}</span>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {swatches.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => setColor(swatch)}
                  aria-label={`Color ${swatch}`}
                  aria-pressed={color === swatch}
                  className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                    color === swatch ? "border-foreground" : "border-transparent"
                  }`}
                  style={{ background: swatch }}
                />
              ))}
              <input
                id="color-3d"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                aria-label="Custom color"
                className="h-8 w-10 cursor-pointer rounded-lg border border-border bg-transparent p-0.5"
              />
              {color !== base.color && (
                <button type="button" onClick={() => setColor(base.color)} className="btn btn-ghost btn-sm">
                  Reset
                </button>
              )}
            </div>
          </div>

          <label className="block">
            <span className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted">Speed</span>
              <span className="num text-foreground">{speed.toFixed(2)}×</span>
            </span>
            <input
              id="speed-3d"
              type="range"
              min="0.5"
              max="2"
              step="0.25"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full"
            />
          </label>

          <div>
            <p className="mb-3 text-sm font-semibold">Timeline</p>
            <MotionTimeline motion={Flat.motion} speed={speed} />
          </div>

          <div className="space-y-3">
            <p className="text-xs leading-5 text-muted">
              PNG: a transparent 1024 px render at rest, for slides, posts and design files. GLB: the 3D model in your colors,
              ready to open in Blender, Spline or any glTF viewer.
            </p>
            <Link href={`/icons/${name}`} className="btn btn-secondary w-full">
              Flat icon <ArrowRight size={16} />
            </Link>
          </div>
        </aside>
      </div>

      <section className="mt-4">
        <CodeBlock code={code3D(name, { color: color === base.color ? undefined : color, speed })} />
        <p className="mt-2 text-xs text-muted">
          Install with <code className="font-mono">npm install @moticon/react motion three</code>. The code follows the color and speed
          you pick.
        </p>
      </section>

      <Related title={`More in ${meta.category}`} items={sameCategory} />
      <Related title={`Other icons that ${meta.mechanic}`} items={sameMotion} />
    </main>
  );
}

function Related({ title, items }: { title: string; items: IconMeta[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-16">
      <h2 className="font-display mb-5 text-2xl font-bold tracking-[-0.02em]">{title}</h2>
      <div className="grid grid-cols-2 gap-2 min-[480px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-6">
        {items.map((item) => (
          <Tile3D key={item.name} name={item.name} />
        ))}
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl bg-surface-raised px-3 py-2.5">
      <p className="text-[11px] uppercase tracking-[0.08em] text-muted">{label}</p>
      <p className="num mt-1 truncate text-sm font-semibold first-letter:uppercase">{value}</p>
    </div>
  );
}
