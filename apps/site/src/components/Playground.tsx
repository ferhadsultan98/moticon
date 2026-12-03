"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Download, RefreshCw, type MoticonHandle } from "@moticon/react";
import { iconComponents, iconMeta } from "@/lib/icons";
import { SelectMenu } from "@/components/SelectMenu";
import { SyntaxCode } from "@/components/SyntaxCode";
import { MotionTimeline } from "@/components/MotionTimeline";
import { useAutoReplay } from "@/components/useAutoReplay";
import { Icon3D, type Icon3DHandle } from "@/components/three/Icon3D";
import { code3D, downloadGlb, downloadPng } from "@/components/three/download";
import { downloadLottie } from "@/lib/lottie";
import { useReplay3D } from "@/components/three/useReplay3D";
import { colorsFor, PALETTE } from "@/lib/palette";

const SWATCHES = Array.from(new Set(Object.values(PALETTE).map((p) => p.color))).slice(0, 10);

const featuredNames = ["Bell", "CalendarClock", "Heart", "Rocket", "CloudRain", "Sparkles", "Settings", "Download", "Trash", "Box", "Wifi", "Gauge"];

const SURFACES = [
  { value: "surface", label: "Page" },
  { value: "#0b0e14", label: "Ink" },
  { value: "#ffffff", label: "White" },
  { value: "#0f2a1d", label: "Forest" },
];

export function Playground() {
  const [mode, setMode] = useState<"flat" | "3d">("flat");
  const [name, setName] = useState("CalendarClock");
  const [size, setSize] = useState(128);
  const [strokeWidth, setStrokeWidth] = useState(1.75);
  const [color, setColor] = useState("");
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(false);
  const [level, setLevel] = useState(0.6);
  const [surface, setSurface] = useState("surface");
  const [copied, setCopied] = useState(false);
  const stage = useRef<MoticonHandle>(null);
  const stage3d = useRef<Icon3DHandle>(null);
  const box = useRef<HTMLButtonElement>(null);
  // 3D color per icon: starts at the icon's category color, like the 3D pages.
  const [color3d, setColor3d] = useState<string | null>(null);
  const [built, setBuilt] = useState(false);
  const [exporting, setExporting] = useState(false);

  const meta = useMemo(() => iconMeta.find((item) => item.name === name) ?? iconMeta[0], [name]);
  const Icon = iconComponents[meta.name];
  const is3d = mode === "3d";
  const replayFlat = useAutoReplay(stage, Icon.motion.mode, is3d || loop ? null : 2600, `${name}-${speed}-${loop}-${mode}`);
  const replay3d = useReplay3D(stage3d, box, { hold: Icon.motion.mode === "hold", ready: is3d && built, key: `${name}-${speed}` });
  const replay = is3d ? replay3d : replayFlat;
  const base = colorsFor(meta.category);
  const shapeColor = color3d ?? base.color;

  function pick(next: string) {
    setName(next);
    setColor3d(null);
    setBuilt(false);
  }

  function switchMode(next: "flat" | "3d") {
    setMode(next);
    setBuilt(false);
  }

  async function exportGlb() {
    setExporting(true);
    try {
      await downloadGlb(stage3d.current, meta.name);
    } finally {
      setExporting(false);
    }
  }

  const props = [
    Icon.motion.toggle && !loop ? "animate={isOn}" : null,
    `size={${size}}`,
    `strokeWidth={${strokeWidth}}`,
    color ? `color="${color}"` : null,
    speed !== 1 ? `speed={${speed}}` : null,
    Icon.levels ? `value={${level}}` : null,
    loop ? "animate loop" : null,
  ].filter(Boolean);
  const code = is3d
    ? code3D(meta.name, { color: color3d && color3d !== base.color ? color3d : undefined, speed })
    : `import { ${meta.name} } from "@moticon/react";\n\n<${meta.name}\n  ${props.join("\n  ")}\n/>`;
  const darkStage = surface === "#0b0e14" || surface === "#0f2a1d";

  function copyCode() {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <main className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Playground</p>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Tune it, then copy it.</h1>
        <p className="mt-3 text-base leading-7 text-muted">
          Try any icon, flat or in 3D, at real sizes, colors, speeds and backgrounds. The code below follows every change.
        </p>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        <section className="card min-w-0 overflow-hidden">
          <button
            ref={box}
            type="button"
            onClick={replay}
            aria-label={`Replay ${meta.name}`}
            className={`relative flex min-h-[340px] w-full items-center justify-center sm:min-h-[480px] ${
              surface === "surface" ? "motion-preview-surface text-foreground" : `preview-grid ${darkStage ? "text-white" : "text-[#0b0e14]"}`
            }`}
            style={surface === "surface" ? undefined : { backgroundColor: surface }}
          >
            {is3d ? (
              <Icon3D
                key={meta.name}
                ref={stage3d}
                name={meta.name}
                color={shapeColor}
                accent={shapeColor === base.color ? base.accent : shapeColor}
                speed={speed}
                trigger="none"
                fallbackSize={120}
                onBuilt={() => setBuilt(true)}
                className="aspect-square w-full max-w-[460px]"
              />
            ) : (
              <Icon
                key={meta.name}
                ref={stage}
                size={size}
                strokeWidth={strokeWidth}
                color={color || undefined}
                speed={speed}
                animate={loop}
                value={Icon.levels ? level : undefined}
                loop={loop}
                trigger="none"
              />
            )}
            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-lg bg-surface/85 px-2.5 py-1 text-xs text-muted backdrop-blur">
              <RefreshCw size={12} trigger="none" /> Click to replay
            </span>
          </button>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
            <Link href={`${is3d ? "/3d" : "/icons"}/${meta.name}`} className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground">
              Open {meta.name} <ArrowRight size={14} />
            </Link>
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

        <aside className="card min-w-0 space-y-5 p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface-raised p-1" role="group" aria-label="Icon style">
            {(["flat", "3d"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => switchMode(value)}
                aria-pressed={mode === value}
                className={`h-9 rounded-lg text-sm font-medium transition-colors ${
                  mode === value ? "bg-surface text-foreground shadow-[var(--shadow)]" : "text-muted hover:text-foreground"
                }`}
              >
                {value === "flat" ? "Flat" : "3D"}
              </button>
            ))}
          </div>
          <div>
            <span className="mb-2 block text-sm text-muted">Icon</span>
            <SelectMenu
              value={name}
              onChange={pick}
              ariaLabel="Select an icon"
              options={iconMeta.map((item) => ({ value: item.name, label: item.name }))}
            />
          </div>
          {!is3d && <Range label="Size" value={`${size}px`} min={24} max={200} step={2} current={size} onChange={setSize} />}
          {!is3d && (
            <Range label="Stroke" value={strokeWidth.toFixed(2)} min={0.75} max={3} step={0.25} current={strokeWidth} onChange={setStrokeWidth} />
          )}
          <Range label="Speed" value={`${speed.toFixed(2)}×`} min={0.5} max={2} step={0.25} current={speed} onChange={setSpeed} />
          {is3d && (
            <div>
              <span className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted">Color</span>
                <span className="num">{shapeColor}</span>
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {[base.color, ...SWATCHES.filter((s) => s !== base.color)].slice(0, 9).map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => setColor3d(swatch)}
                    aria-label={`Color ${swatch}`}
                    aria-pressed={shapeColor === swatch}
                    className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                      shapeColor === swatch ? "border-foreground" : "border-transparent"
                    }`}
                    style={{ background: swatch }}
                  />
                ))}
                <input
                  id="playground-color-3d"
                  type="color"
                  value={shapeColor}
                  onChange={(event) => setColor3d(event.target.value)}
                  aria-label="Custom 3D color"
                  className="h-8 w-10 cursor-pointer rounded-lg border border-border bg-transparent p-0.5"
                />
              </div>
            </div>
          )}
          {!is3d && Icon.levels && (
            <Range label="Level (value)" value={level.toFixed(2)} min={0} max={1} step={0.01} current={level} onChange={setLevel} />
          )}
          {!is3d && (
          <>
          <div>
            <span className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted">Color</span>
              <span className="num">{color || "currentColor"}</span>
            </span>
            <div className="flex items-center gap-2">
              <input
                id="playground-color"
                type="color"
                value={/^#[0-9a-f]{6}$/i.test(color) ? color : "#0a8a55"}
                onChange={(event) => setColor(event.target.value)}
                aria-label="Pick icon color"
                className="h-10 w-12 cursor-pointer rounded-xl border border-border bg-transparent p-1"
              />
              <input
                id="playground-color-text"
                value={color}
                placeholder="currentColor"
                onChange={(event) => setColor(event.target.value)}
                aria-label="Icon color value"
                className="h-10 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 font-mono text-sm focus:border-accent"
              />
            </div>
          </div>
          <label className="flex items-center justify-between gap-3 rounded-xl bg-surface-raised px-3 py-2.5 text-sm">
            <span>
              <span className="block font-medium">Loop</span>
              <span className="block text-xs text-muted">Keeps playing, like a status icon</span>
            </span>
            <input id="playground-loop" type="checkbox" checked={loop} onChange={(event) => setLoop(event.target.checked)} className="h-5 w-5 accent-[var(--accent)]" />
          </label>
          </>
          )}
          <div>
            <p className="mb-3 text-sm font-semibold">Timeline</p>
            <MotionTimeline motion={Icon.motion} speed={speed} />
          </div>
        </aside>
      </div>

      <section className="code-editor mt-4 min-w-0 overflow-hidden">
        <div className="code-editor-toolbar flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <span className="font-mono text-xs text-muted">{meta.name}.tsx</span>
          <div className="flex items-center gap-4">
            {is3d && (
              <>
                <button
                  type="button"
                  onClick={() => downloadPng(stage3d.current, meta.name)}
                  disabled={!built}
                  className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground disabled:opacity-40"
                >
                  <Download size={13} /> PNG
                </button>
                <button
                  type="button"
                  onClick={exportGlb}
                  disabled={!built || exporting}
                  className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground disabled:opacity-40"
                >
                  <Download size={13} /> {exporting ? "Exporting…" : "GLB"}
                </button>
              </>
            )}
            {!is3d && (
              <button
                type="button"
                onClick={() => downloadLottie(meta.name, { color, strokeWidth }).catch(() => {})}
                title="Lottie JSON for iOS, Android, Flutter and React Native, in this color and stroke"
                className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground"
              >
                <Download size={13} /> Lottie
              </button>
            )}
            <button type="button" onClick={copyCode} className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground">
              {copied ? <Check size={13} trigger="none" /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy code"}
            </button>
          </div>
        </div>
        <pre className="custom-scrollbar max-w-full overflow-x-auto p-5 font-mono text-[13px] leading-7">
          <SyntaxCode code={code} language="tsx" />
        </pre>
        {is3d && (
          <p className="border-t border-border px-5 py-3 text-xs text-muted">
            3D icons come from <code className="font-mono">@moticon/react/3d</code> and need three.js:{" "}
            <code className="font-mono">npm install @moticon/react motion three</code>. The PNG and GLB buttons export this icon as files.
          </p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="font-display mb-4 text-2xl font-bold tracking-[-0.02em]">Quick picks</h2>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {featuredNames.map((featured) => {
            const FeaturedIcon = iconComponents[featured];
            const active = name === featured;
            return (
              <button
                key={featured}
                type="button"
                onClick={() => pick(featured)}
                aria-pressed={active}
                className={`icon-tile ${active ? "border-foreground bg-surface" : "border-border bg-surface"}`}
              >
                <span className="icon-tile-glyph">
                  {is3d ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/3d/${featured}.webp`} alt="" width={40} height={40} className="h-10 w-10" />
                  ) : (
                    <FeaturedIcon size={26} strokeWidth={1.75} trigger="auto" />
                  )}
                </span>
                <span className="w-full truncate text-center text-xs text-muted">{featured}</span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step,
  current,
  onChange,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  current: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="num">{value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={current} onChange={(event) => onChange(Number(event.target.value))} className="w-full" />
    </label>
  );
}
