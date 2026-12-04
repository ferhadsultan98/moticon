"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Box, Check, Copy, Download, RefreshCw, type MoticonHandle } from "@moticon/react";
import { iconComponents, iconMeta, type IconMeta } from "@/lib/icons";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SyntaxCode } from "@/components/SyntaxCode";
import { MotionTimeline, motionLength } from "@/components/MotionTimeline";
import { useAutoReplay } from "@/components/useAutoReplay";
import { trackEvent } from "@/lib/analytics";
import { downloadLottie } from "@/lib/lottie";
import { IconShowcase } from "@/components/IconShowcase";
import { IconPlatforms } from "@/components/IconPlatforms";
import { DEFAULT_FRAME, IconFrame, frameCode, frameImports, type FrameSettings } from "@/components/IconFrame";

const SURFACES = [
  { value: "surface", label: "Page" },
  { value: "#0b0e14", label: "Ink" },
  { value: "#ffffff", label: "White" },
  { value: "#0f2a1d", label: "Forest" },
];

export function IconDetail({ name }: { name: string }) {
  const meta = iconMeta.find((item) => item.name === name);
  const Icon = iconComponents[name];
  const [size, setSize] = useState(120);
  const [strokeWidth, setStrokeWidth] = useState(1.75);
  const [color, setColor] = useState("");
  const [speed, setSpeed] = useState(1);
  const [surface, setSurface] = useState("surface");
  const [level, setLevel] = useState(0.6);
  const [copied, setCopied] = useState<string | null>(null);
  const [on, setOn] = useState(false);
  const [frame, setFrame] = useState<FrameSettings>(DEFAULT_FRAME);
  const setFrameValue = <K extends keyof FrameSettings>(key: K, value: FrameSettings[K]) => setFrame((f) => ({ ...f, [key]: value }));
  const stage = useRef<MoticonHandle>(null);
  const replay = useAutoReplay(stage, Icon?.motion.mode ?? "once", 2600, `${name}-${speed}`);

  const sameCategory = useMemo(
    () => (meta ? iconMeta.filter((item) => item.category === meta.category && item.name !== name).slice(0, 10) : []),
    [meta, name]
  );
  const sameMotion = useMemo(
    () => (meta ? iconMeta.filter((item) => item.mechanic === meta.mechanic && item.name !== name).slice(0, 10) : []),
    [meta, name]
  );
  // Icons that share the most tags (category words left out): "visually similar" in practice.
  const similar = useMemo(() => {
    if (!meta) return [];
    const own = new Set(meta.tags.filter((t) => !meta.category.toLowerCase().includes(t)));
    const stem = name.replace(/(Toggle|Off|Plus|Minus|Check|X|Dot|Ring)$/, "");
    return iconMeta
      .filter((item) => item.name !== name)
      .map((item) => ({
        item,
        score:
          item.tags.filter((t) => own.has(t)).length * 2 +
          (stem.length > 2 && (item.name.startsWith(stem) || name.startsWith(item.name)) ? 3 : 0),
      }))
      .filter((r) => r.score >= 2)
      .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
      .slice(0, 10)
      .map((r) => r.item);
  }, [meta, name]);

  if (!meta || !Icon) return null;

  const once = Icon.motion.mode === "once";
  const toggle = Boolean(Icon.motion.toggle);
  const length = Math.round((motionLength(Icon.motion) / speed) * 1000);
  const colorProp = color ? ` color="${color}"` : "";
  const speedProp = speed !== 1 ? ` speed={${speed}}` : "";
  const hasLevels = Boolean(Icon.levels);
  const levelProp = hasLevels ? ` value={${level}}` : "";
  const importCode = `import { ${[name, ...frameImports(frame).filter((n) => n !== name)].join(", ")} } from "@moticon/react";`;
  const stateProp = toggle ? " animate={isOn}" : "";
  const jsxCode = frameCode(
    frame,
    size,
    `<${name}${stateProp} size={${size}} strokeWidth={${strokeWidth}}${colorProp}${speedProp}${levelProp} />`
  );
  const stageBg = surface === "surface" ? undefined : surface;
  const darkStage = surface === "#0b0e14" || surface === "#0f2a1d";
  const label = meta.mechanic[0].toUpperCase() + meta.mechanic.slice(1);

  function copy(value: string, key: string) {
    navigator.clipboard.writeText(value).catch(() => {});
    trackEvent("icon_import_copied", { from: "icon-page" });
    setCopied(key);
    window.setTimeout(() => setCopied(null), 1200);
  }

  return (
    <main className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-12">
      <Breadcrumb
        items={[
          { label: "Icons", href: "/icons" },
          { label: meta.category, href: `/icons?category=${encodeURIComponent(meta.category)}` },
          { label: name },
        ]}
      />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">{name}</h1>
          <p className="mt-2 text-base text-muted">
            {label} ·{" "}
            {toggle ? "switches between two states" : once ? "plays once and lands at rest" : "leans into a pose while active"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/3d/${name}`} className="btn btn-secondary">
            <Box size={16} /> View in 3D
          </Link>
          <button
            type="button"
            onClick={() => {
              downloadLottie(name, { color, strokeWidth }).catch(() => {});
              trackEvent("icon_lottie_downloaded", { from: "icon-page" });
            }}
            className="btn btn-secondary"
            title="Lottie JSON for iOS, Android, Flutter and React Native, in the color and stroke set here"
          >
            <Download size={16} /> Lottie
          </button>
          <button type="button" onClick={() => copy(importCode, "import")} className="btn btn-secondary">
            {copied === "import" ? <Check size={16} trigger="none" /> : <Copy size={16} />}
            {copied === "import" ? "Copied" : "Copy import"}
          </button>
          <button type="button" onClick={() => copy(`${importCode}\n\n${jsxCode}`, "jsx")} className="btn btn-primary">
            {copied === "jsx" ? <Check size={16} trigger="none" /> : <Copy size={16} />}
            {copied === "jsx" ? "Copied" : "Copy JSX"}
          </button>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,1fr)]">
        {/* The stage grows with the controls beside it, so the card never ends in an empty strip. */}
        <section className="card flex min-w-0 flex-col overflow-hidden lg:sticky lg:top-24 lg:self-start lg:h-[calc(100vh-7rem)] lg:max-h-[860px]">
          <button
            type="button"
            onClick={replay}
            aria-label={`Replay ${name}`}
            className={`relative flex min-h-[320px] w-full flex-1 items-center justify-center sm:min-h-[440px] ${
              surface === "surface" ? "motion-preview-surface text-foreground" : `preview-grid ${darkStage ? "text-white" : "text-[#0b0e14]"}`
            }`}
            style={stageBg ? { backgroundColor: stageBg } : undefined}
          >
            <IconFrame settings={frame} size={size}>
              <Icon
                ref={stage}
                size={size}
                strokeWidth={strokeWidth}
                color={color || undefined}
                speed={speed}
                value={hasLevels ? level : undefined}
                trigger="none"
              />
            </IconFrame>
            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-lg bg-surface/85 px-2.5 py-1 text-xs text-muted backdrop-blur">
              <RefreshCw size={12} trigger="none" /> Click to replay
            </span>
          </button>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
            <span className="text-xs text-muted">Replays every few seconds while on screen</span>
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

          <div className="space-y-4">
            <Range label="Size" value={`${size}px`} min={24} max={200} step={2} current={size} onChange={setSize} />
            <Range label="Stroke" value={strokeWidth.toFixed(2)} min={0.75} max={3} step={0.25} current={strokeWidth} onChange={setStrokeWidth} />
            <Range label="Speed" value={`${speed.toFixed(2)}×`} min={0.5} max={2} step={0.25} current={speed} onChange={setSpeed} />
            {hasLevels && (
              <Range label="Level (value)" value={level.toFixed(2)} min={0} max={1} step={0.01} current={level} onChange={setLevel} />
            )}
            <div>
              <span className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted">Color</span>
                <span className="num text-foreground">{color || "currentColor"}</span>
              </span>
              <div className="flex items-center gap-2">
                <input
                  id="icon-color"
                  type="color"
                  value={/^#[0-9a-f]{6}$/i.test(color) ? color : "#0a8a55"}
                  onChange={(event) => setColor(event.target.value)}
                  className="h-10 w-12 cursor-pointer rounded-xl border border-border bg-transparent p-1"
                  aria-label="Pick icon color"
                />
                <input
                  id="icon-color-text"
                  value={color}
                  placeholder="currentColor"
                  onChange={(event) => setColor(event.target.value)}
                  aria-label="Icon color value"
                  className="h-10 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 font-mono text-sm focus:border-accent"
                />
                {color && (
                  <button type="button" onClick={() => setColor("")} className="btn btn-ghost btn-sm">
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">Frame and badge</p>
            <div className="space-y-3 text-sm">
              <Choice
                label="Background"
                value={frame.shape}
                options={[
                  ["none", "None"],
                  ["circle", "Circle"],
                  ["rounded", "Rounded"],
                  ["square", "Square"],
                ]}
                onChange={(v) => setFrameValue("shape", v as FrameSettings["shape"])}
              />
              {frame.shape !== "none" && (
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={frame.background}
                    onChange={(event) => setFrameValue("background", event.target.value)}
                    aria-label="Background color"
                    className="h-9 w-11 cursor-pointer rounded-lg border border-border bg-transparent p-1"
                  />
                  <div className="flex-1">
                    <Range
                      label="Padding"
                      value={`${frame.padding}`}
                      min={0}
                      max={12}
                      step={1}
                      current={frame.padding}
                      onChange={(v) => setFrameValue("padding", v)}
                    />
                  </div>
                </div>
              )}
              <Choice
                label="Turn"
                value={String(frame.rotate)}
                options={[
                  ["0", "0°"],
                  ["90", "90°"],
                  ["180", "180°"],
                  ["270", "270°"],
                ]}
                onChange={(v) => setFrameValue("rotate", Number(v) as FrameSettings["rotate"])}
              />
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <Choice
                    label="Badge"
                    value={frame.badge}
                    options={[
                      ["none", "None"],
                      ["dot", "Dot"],
                      ["count", "3"],
                      ["plus", "+"],
                      ["check", "✓"],
                    ]}
                    onChange={(v) => setFrameValue("badge", v as FrameSettings["badge"])}
                  />
                </div>
                {frame.badge !== "none" && (
                  <input
                    type="color"
                    value={frame.badgeColor}
                    onChange={(event) => setFrameValue("badgeColor", event.target.value)}
                    aria-label="Badge color"
                    className="h-9 w-11 cursor-pointer rounded-lg border border-border bg-transparent p-1"
                  />
                )}
              </div>
              <p className="text-xs text-muted">Shows in the preview and in the copied code.</p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">Timeline</p>
            <MotionTimeline motion={Icon.motion} speed={speed} />
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">In a button</p>
            {toggle ? (
              <>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn btn-primary" aria-pressed={on} onClick={() => setOn((v) => !v)}>
                    <Icon size={17} speed={speed} animate={on} /> {on ? "On" : "Off"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary px-3"
                    aria-label={name}
                    aria-pressed={on}
                    onClick={() => setOn((v) => !v)}
                  >
                    <Icon size={17} speed={speed} animate={on} />
                  </button>
                </div>
                <p className="mt-2 text-xs text-muted">Click the button: the icon follows your state.</p>
              </>
            ) : (
              <>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn btn-primary">
                    <Icon size={17} speed={speed} /> {name.replace(/([a-z0-9])([A-Z])/g, "$1 $2")}
                  </button>
                  <button type="button" className="btn btn-secondary px-3" aria-label={name}>
                    <Icon size={17} speed={speed} />
                  </button>
                </div>
                <p className="mt-2 text-xs text-muted">Hover or tab to the button, the icon follows.</p>
              </>
            )}
          </div>
        </aside>
      </div>

      <section className="code-editor mt-4 min-w-0 overflow-hidden">
        <div className="code-editor-toolbar flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <span className="font-mono text-xs text-muted">{name}.tsx</span>
          <button
            type="button"
            onClick={() => copy(`${importCode}\n\n${jsxCode}`, "code")}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground"
          >
            {copied === "code" ? <Check size={13} trigger="none" /> : <Copy size={13} />}
            {copied === "code" ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="custom-scrollbar max-w-full overflow-x-auto p-5 font-mono text-[13px] leading-7">
          <SyntaxCode code={`${importCode}\n\n${jsxCode}`} language="tsx" />
        </pre>
      </section>

      <IconShowcase
        name={name}
        category={meta.category}
        Icon={Icon}
        color={color || undefined}
        strokeWidth={strokeWidth}
        speed={speed}
      />

      <IconPlatforms
        name={name}
        category={meta.category}
        Icon={Icon}
        color={color || undefined}
        strokeWidth={strokeWidth}
        speed={speed}
      />

      <section className="mt-16">
        <h2 className="font-display mb-5 text-2xl font-bold tracking-[-0.02em]">{name} in other forms</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Link href={`/3d/${name}`} className="card group flex items-center gap-4 p-4 transition-shadow hover:shadow-[var(--shadow)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/3d/${name}.webp`} alt="" width={64} height={64} className="h-16 w-16 shrink-0" />
            <span>
              <span className="block font-semibold">3D</span>
              <span className="mt-0.5 block text-sm text-muted">The same motion as a lit 3D shape.</span>
            </span>
          </Link>
          <Link href="/docs#web" className="card group flex items-center gap-4 p-4 transition-shadow hover:shadow-[var(--shadow)]">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-surface-raised font-mono text-[11px] text-muted">
              &lt;/&gt;
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">Vue, Svelte, HTML</span>
              <code className="mt-0.5 block truncate font-mono text-[12px] text-muted">{`<moticon-icon name="${name}">`}</code>
            </span>
          </Link>
          <Link href="/docs#lottie" className="card group flex items-center gap-4 p-4 transition-shadow hover:shadow-[var(--shadow)]">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-surface-raised text-foreground">
              <Icon size={30} strokeWidth={1.75} trigger="auto" />
            </span>
            <span>
              <span className="block font-semibold">iOS, Android, Flutter</span>
              <span className="mt-0.5 block text-sm text-muted">As a Lottie animation for mobile apps.</span>
            </span>
          </Link>
        </div>
      </section>

      <Related title="Similar icons" items={similar} />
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
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-10">
        {items.map((item) => {
          const RelatedIcon = iconComponents[item.name];
          return (
            <Link key={item.name} href={`/icons/${item.name}`} className="icon-tile border-border bg-surface">
              <span className="icon-tile-glyph">
                <RelatedIcon size={26} strokeWidth={1.75} trigger="auto" />
              </span>
              <span className="w-full truncate text-center text-xs text-muted">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-muted">{label}</span>
      <div className="flex flex-wrap gap-1 rounded-xl bg-surface-raised p-1" role="group" aria-label={label}>
        {options.map(([v, text]) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            aria-pressed={value === v}
            className={`flex-1 rounded-lg px-2 py-1 text-xs transition-colors ${
              value === v ? "bg-surface text-foreground shadow-[var(--shadow)]" : "text-muted hover:text-foreground"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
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
        <span className="num text-foreground">{value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={current} onChange={(event) => onChange(Number(event.target.value))} className="w-full" />
    </label>
  );
}
