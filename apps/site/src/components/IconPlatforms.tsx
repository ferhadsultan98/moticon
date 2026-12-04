"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Roboto } from "next/font/google";
import { Check, Copy, type MoticonHandle, type MoticonIcon } from "@moticon/react";
import { iconComponents } from "@/lib/icons";
import { SyntaxCode } from "@/components/SyntaxCode";
import { useAutoReplay } from "@/components/useAutoReplay";
import { appFor, ROW_COLORS, type PlatformApp } from "@/components/platformApps";

// Android screens are set in Roboto, the platform's own typeface.
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap", preload: false });

type Platform = "apple" | "android" | "windows" | "web" | "graphic";

const TABS: { id: Platform; label: string }[] = [
  { id: "apple", label: "Apple" },
  { id: "android", label: "Android" },
  { id: "windows", label: "Windows" },
  { id: "web", label: "Web" },
  { id: "graphic", label: "Graphic" },
];

const IOS_FONT = `-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-geist-sans), system-ui, sans-serif`;
const WIN_FONT = `"Segoe UI Variable Text", "Segoe UI", var(--font-geist-sans), system-ui, sans-serif`;

/** Everything a screen needs to draw the icon the way the page is set. */
interface Ctx {
  name: string;
  title: string;
  category: string;
  app: PlatformApp;
  toggle: boolean;
  on: boolean;
  /** Props that make a control switch the icon (toggle icons only). */
  press: object;
  icon: (size: number, tint: string, extra?: object) => ReactNode;
  /** The one copy of the icon that replays on its own, so the screen shows it moving. */
  hero: (size: number, tint: string, extra?: object) => ReactNode;
}

/**
 * The icon inside real screens: an iPhone running an iOS app, a Pixel with
 * Material 3, a Windows 11 laptop, a website in a browser on a display and
 * framed prints. The devices are product photos; the screens are live and
 * follow each platform's own design system.
 * Next to each one, the code to ship it there.
 */
export function IconPlatforms({
  name,
  category,
  Icon,
  color,
  strokeWidth,
  speed,
}: {
  name: string;
  category: string;
  Icon: MoticonIcon;
  color?: string;
  strokeWidth: number;
  speed: number;
}) {
  const [tab, setTab] = useState<Platform>("apple");
  const [on, setOn] = useState(false);
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<MoticonHandle>(null);
  const toggle = Boolean(Icon.motion.toggle);
  const hold = Icon.motion.mode === "hold";
  const title = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  const app = appFor(category);

  // A plain icon replays every few seconds; a toggle flips its state until someone clicks it.
  useAutoReplay(heroRef, Icon.motion.mode, toggle ? null : 2800, `${tab}-${name}-${speed}`);
  useEffect(() => {
    if (!toggle || touched) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setOn((v) => !v);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [toggle, touched]);

  const state = toggle ? { animate: on } : {};
  const press = toggle
    ? {
        "aria-pressed": on,
        onClick: () => {
          setTouched(true);
          setOn((v) => !v);
        },
      }
    : {};
  const icon = (size: number, tint: string, extra: object = {}) => (
    <Icon size={size} color={color ?? tint} strokeWidth={strokeWidth} speed={speed} {...state} {...extra} />
  );
  const hero = (size: number, tint: string, extra: object = {}) => (
    <Icon ref={toggle ? undefined : heroRef} size={size} color={color ?? tint} strokeWidth={strokeWidth} speed={speed} {...state} {...extra} />
  );
  const ctx: Ctx = { name, title, category, app, toggle, on, press, icon, hero };

  const play = hold ? `"in"` : `"play"`;
  const playNote = hold ? `// "in" on press, "out" on release` : "";
  const code: Record<Platform, { label: string; text: string }> = {
    apple: {
      label: "SwiftUI",
      text: `// ${name}.json from @moticon/lottie, in the app bundle
import DotLottie

let icon = DotLottieAnimation(fileName: "${name}", config: AnimationConfig(autoplay: false, loop: false))

Button {
  icon.setMarker(marker: ${play}) ${playNote}
  icon.play()
} label: {
  icon.view().frame(width: 24, height: 24)
}`,
    },
    android: {
      label: "Jetpack Compose",
      text: `// ${name}.json from @moticon/lottie, in src/main/assets
val controller = remember { DotLottieController() }

IconButton(onClick = {
  controller.setMarker(${play}) ${playNote}
  controller.play()
}) {
  DotLottieAnimation(
    source = DotLottieSource.Asset("${name}.json"),
    autoplay = false,
    loop = false,
    controller = controller,
    modifier = Modifier.size(24.dp),
  )
}`,
    },
    windows: {
      label: "Desktop (web component)",
      text: `<!-- Electron, Tauri and WebView2 apps: the web component -->
<script type="module">
  import { register, ${name} } from "@moticon/web";
  register(${name});
</script>

<button class="command">
  <moticon-icon name="${name}"></moticon-icon>
  ${title}
</button>`,
    },
    web: {
      label: "React",
      text: `import { ${name} } from "@moticon/react";

<button className="btn">
  <${name}${toggle ? " animate={isOn}" : ""} size={18} /> ${title}
</button>

// Vue, Svelte, Angular, plain HTML: <moticon-icon name="${name}"></moticon-icon>`,
    },
    graphic: {
      label: "Graphic",
      text: `// Big sizes stay crisp: the icon is a vector.
<${name} size={240} strokeWidth={1.25} color="#0b0e14" />

// For slides, posters and design files, the Figma plugin
// drops ${name} into a file as a vector in your color.`,
    },
  };

  return (
    <section className="mt-4 card min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
        <h2 className="text-sm font-semibold">On every platform</h2>
        <div className="grid w-full grid-cols-5 rounded-xl bg-surface-raised p-0.5 text-[11px] sm:flex sm:text-xs sm:w-auto sm:gap-1 sm:p-1" role="tablist" aria-label="Platform">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`min-w-0 whitespace-nowrap rounded-lg px-0.5 py-1.5 transition-colors sm:px-3 ${
                tab === t.id ? "bg-surface text-foreground shadow-[var(--shadow)]" : "text-muted hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 items-center justify-center bg-background px-4 py-8 sm:px-6 lg:min-h-[840px]" role="tabpanel" aria-label={`${title} on ${tab}`}>
          {tab === "apple" && <IosPhone ctx={ctx} />}
          {tab === "android" && <AndroidPhone ctx={ctx} />}
          {tab === "windows" && <WindowsLaptop ctx={ctx} />}
          {tab === "web" && <WebMonitor ctx={ctx} />}
          {tab === "graphic" && <Prints ctx={ctx} />}
        </div>

        <div className="flex min-w-0 flex-col border-t border-border lg:border-l lg:border-t-0">
          <div className="code-editor-toolbar flex items-center justify-between px-4 py-2.5 text-xs">
            <span className="text-xs text-muted">{code[tab].label}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(code[tab].text).catch(() => {});
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1200);
              }}
              className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground"
            >
              {copied ? <Check size={13} trigger="none" /> : <Copy size={13} />} {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="custom-scrollbar max-w-full flex-1 overflow-x-auto p-5 font-mono text-[12.5px] leading-6">
            <SyntaxCode code={code[tab].text} language="tsx" />
          </pre>
          <p className="border-t border-border px-5 py-3 text-xs text-muted">
            {tab === "apple" || tab === "android" ? (
              <>
                Mobile apps use the icon&rsquo;s Lottie file from <Code>@moticon/lottie</Code>.{" "}
                <Link href="/docs#lottie" className="text-foreground underline underline-offset-4">Mobile docs</Link>
              </>
            ) : tab === "windows" ? (
              <>
                Desktop apps built on web tech use <Code>@moticon/web</Code>.{" "}
                <Link href="/docs#web" className="text-foreground underline underline-offset-4">Web component docs</Link>
              </>
            ) : tab === "web" ? (
              <>React gets typed components; every other framework gets <Code>&lt;moticon-icon&gt;</Code>.</>
            ) : (
              <>The Figma plugin is in the repository under packages/figma.</>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── shared pieces ───────────────────────── */

/** Draws a fixed-size device and scales it down to fit narrow columns. */
function Fit({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / w)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [w]);
  return (
    <div ref={box} className="w-full min-w-0">
      <div className="relative mx-auto" style={{ width: w * scale, height: h * scale }}>
        <div className="absolute left-0 top-0" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Another catalog icon, drawn still until hovered. */
function Glyph({ name, size, color, stroke = 2 }: { name: string; size: number; color?: string; stroke?: number }) {
  const I = iconComponents[name];
  return I ? <I size={size} color={color} strokeWidth={stroke} trigger="self" /> : null;
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-surface-raised px-1 py-0.5 font-mono text-[11px] text-foreground">{children}</code>;
}

/**
 * Real device photos with an empty screen (public/mockups). `screen` is where
 * the screen sits in the photo, as fractions of its width and height; the
 * matching *-screen.png mask cuts the live screen to the glass, round
 * corners and camera cut-outs included.
 */
// `base` is the width each screen is laid out at, in the device's own points
// (iPhone 18 Pro: 402 pt, Pixel 11 Pro: 410 dp); it is scaled to the glass.
const DEVICES = {
  iphone: { w: 372, h: 761, base: 402, screen: [0.05333, 0.025, 0.89333, 0.95] },
  pixel: { w: 360, h: 760, base: 410, screen: [0.04222, 0.02, 0.91029, 0.96] },
  laptop: { w: 727, h: 598, base: 596, screen: [0.09, 0.0228, 0.82, 0.6231] },
  display: { w: 633, h: 488, base: 600, screen: [0.02593, 0.03365, 0.94815, 0.69231] },
} as const;

function Device({ kind, children }: { kind: keyof typeof DEVICES; children: ReactNode }) {
  const { w, h, base, screen } = DEVICES[kind];
  const mask = `url(/mockups/${kind}-screen.png)`;
  const sw = screen[2] * w;
  const sh = screen[3] * h;
  const k = sw / base;
  return (
    <Fit w={w} h={h}>
      <div className="relative" style={{ width: w, height: h, filter: "drop-shadow(0 24px 30px rgba(15,18,30,.22))" }}>
        <div
          className="absolute overflow-hidden"
          style={{
            left: screen[0] * w,
            top: screen[1] * h,
            width: sw,
            height: sh,
            maskImage: mask,
            WebkitMaskImage: mask,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
          }}
        >
          <div style={{ width: base, height: sh / k, transform: `scale(${k})`, transformOrigin: "top left" }}>{children}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/mockups/${kind}.webp`} alt="" width={w} height={h} draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none" />
      </div>
    </Fit>
  );
}

function Chevron({ color = "#c4c4c7" }: { color?: string }) {
  return (
    <svg width="8" height="13" viewBox="0 0 8 13" fill="none" aria-hidden="true">
      <path d="M1.5 1.5 6.5 6.5 1.5 11.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dots({ color, vertical }: { color: string; vertical?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill={color} aria-hidden="true" style={vertical ? { transform: "rotate(90deg)" } : undefined}>
      <circle cx="3.5" cy="9" r="1.6" />
      <circle cx="9" cy="9" r="1.6" />
      <circle cx="14.5" cy="9" r="1.6" />
    </svg>
  );
}

function SignalBars({ color }: { color: string }) {
  return (
    <svg width="17" height="11" viewBox="0 0 17 11" fill={color} aria-hidden="true">
      <rect x="0" y="7" width="3" height="4" rx="0.8" />
      <rect x="4.6" y="5" width="3" height="6" rx="0.8" />
      <rect x="9.2" y="2.6" width="3" height="8.4" rx="0.8" />
      <rect x="13.8" y="0" width="3" height="11" rx="0.8" />
    </svg>
  );
}

function WifiFan({ color }: { color: string }) {
  return (
    <svg width="15" height="11" viewBox="0 0 15 11" fill={color} aria-hidden="true">
      <path d="M7.5 2.3c2.2 0 4.2.8 5.7 2.2l1.2-1.3C12.6 1.5 10.2.5 7.5.5S2.4 1.5.6 3.2l1.2 1.3c1.5-1.4 3.5-2.2 5.7-2.2Z" />
      <path d="M7.5 5.4c1.4 0 2.6.5 3.6 1.4l1.2-1.3C11 4.3 9.3 3.6 7.5 3.6S4 4.3 2.7 5.5l1.2 1.3c1-.9 2.2-1.4 3.6-1.4Z" />
      <path d="M7.5 8.4c.6 0 1.1.2 1.5.6L7.5 10.6 6 9c.4-.4.9-.6 1.5-.6Z" />
    </svg>
  );
}

function BatteryH({ color, level = 0.8 }: { color: string; level?: number }) {
  return (
    <svg width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="22" height="11" rx="3.4" stroke={color} strokeOpacity=".4" />
      <rect x="2" y="2" width={19 * level} height="8" rx="2" fill={color} />
      <path d="M24 4v4c.8-.3 1.3-1.1 1.3-2S24.8 4.3 24 4Z" fill={color} fillOpacity=".45" />
    </svg>
  );
}

/** iOS-style switch, drawn to Apple's proportions (51 × 31). */
function IosSwitch({ on }: { on: boolean }) {
  return (
    <span className={`relative inline-block h-[28px] w-[46px] shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-[#34c759]" : "bg-[#e9e9eb]"}`}>
      <span
        className="absolute top-[2px] h-[24px] w-[24px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,.18),0_0_1px_rgba(0,0,0,.2)] transition-[left] duration-200"
        style={{ left: on ? 20 : 2 }}
      />
    </span>
  );
}

/* ───────────────────────── Apple: iOS ───────────────────────── */

function IosPhone({ ctx }: { ctx: Ctx }) {
  const { app, title, toggle, on, press, icon, hero } = ctx;
  const ink = "#000000";
  return (
    <Device kind="iphone">
      <div className="relative h-full w-full bg-[#f2f2f7] text-black" style={{ fontFamily: IOS_FONT }}>
        {/* status bar */}
        <div className="flex h-[54px] items-center justify-between px-[38px] pt-[4px]">
          <span className="w-[60px] text-center text-[17px] font-semibold tracking-[-0.01em]">9:41</span>
          <span className="flex items-center gap-[6px]">
            <SignalBars color={ink} />
            <WifiFan color={ink} />
            <BatteryH color={ink} />
          </span>
        </div>

        {/* toolbar: glass capsule with the icon as an action */}
        <div className="flex h-[48px] items-center justify-end px-4">
          <div className="flex items-center rounded-full border border-white/80 bg-white/75 shadow-[0_2px_10px_rgba(0,0,0,.08)] backdrop-blur-md">
            <button type="button" className="flex h-[44px] w-[46px] items-center justify-center" aria-label={title} {...press}>
              {icon(21, "#1c1c1e")}
            </button>
            <span className="flex h-[44px] w-[44px] items-center justify-center">
              <Dots color="#1c1c1e" />
            </span>
          </div>
        </div>

        <h3 className="truncate px-5 pb-3 text-[34px] font-bold leading-[41px] tracking-[-0.02em]">{app.screen}</h3>

        {/* inset grouped list */}
        <ul className="mx-4 overflow-hidden rounded-[26px] bg-white">
          {app.rows.map(([glyph, label, detail], i) => (
            <li key={label} className="relative flex h-[52px] items-center gap-3 px-4">
              <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px]" style={{ background: ROW_COLORS[(i + 1) % ROW_COLORS.length] }}>
                <Glyph name={glyph} size={18} color="#ffffff" stroke={2.2} />
              </span>
              <span className="max-w-[62%] shrink-0 truncate text-[17px] tracking-[-0.02em]">{label}</span>
              <span className="min-w-0 flex-1 truncate text-right text-[17px] text-[#8a8a8e]">{detail}</span>
              <Chevron />
              {i > 0 && <span className="absolute left-[58px] right-0 top-0 h-px scale-y-50 bg-[#c6c6c8]" />}
            </li>
          ))}
        </ul>

        <p className="px-9 pb-1.5 pt-6 text-[13px] text-[#6d6d72]">Quick action</p>
        <button type="button" className="mx-4 flex h-[52px] w-[calc(100%-2rem)] items-center gap-3 rounded-[26px] bg-white px-4 text-left" {...press}>
          <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[#007aff]">
            {hero(19, "#ffffff", { strokeWidth: 2.2 })}
          </span>
          <span className="min-w-0 flex-1 truncate text-[17px] tracking-[-0.02em]">{title}</span>
          {toggle ? <IosSwitch on={on} /> : <Chevron />}
        </button>

        {/* floating tab bar */}
        <nav className="absolute inset-x-[20px] bottom-[28px] flex h-[62px] items-center justify-between rounded-full border border-white/80 bg-white/80 px-[5px] shadow-[0_6px_24px_rgba(0,0,0,.12)] backdrop-blur-xl">
          {app.tabs.map(([glyph, label], i) => (
            <span
              key={label}
              className={`flex h-[52px] flex-1 flex-col items-center justify-center gap-[2px] rounded-full text-[10px] font-medium ${
                i === 0 ? "bg-black/[0.06] text-[#007aff]" : "text-[#1c1c1e]"
              }`}
            >
              <Glyph name={glyph} size={22} color={i === 0 ? "#007aff" : "#1c1c1e"} />
              <span className="max-w-[60px] truncate">{label}</span>
            </span>
          ))}
        </nav>
        <span className="absolute bottom-[8px] left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </Device>
  );
}

/* ───────────────────────── Android: Material 3 ───────────────────────── */

// Material 3 baseline light scheme.
const M3 = {
  surface: "#fef7ff",
  container: "#f3edf7",
  containerHigh: "#ece6f0",
  onSurface: "#1d1b20",
  onVariant: "#49454f",
  primary: "#6750a4",
  primaryContainer: "#eaddff",
  onPrimaryContainer: "#4f378b",
  secondaryContainer: "#e8def8",
  onSecondaryContainer: "#4a4458",
};

function AndroidPhone({ ctx }: { ctx: Ctx }) {
  const { app, title, press, icon, hero } = ctx;
  return (
    <Device kind="pixel">
      <div className={`${roboto.className} relative h-full w-full`} style={{ background: M3.surface, color: M3.onSurface }}>
        {/* status bar */}
        <div className="flex h-[44px] items-center justify-between px-[26px] pt-[4px] text-[14px] font-medium">
          <span>9:41</span>
          <span className="flex items-center gap-[5px]">
            <WifiFan color={M3.onSurface} />
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M12 0v12H0Z" fill={M3.onSurface} />
            </svg>
            <svg width="8" height="13" viewBox="0 0 8 13" aria-hidden="true">
              <rect x="0" y="1.5" width="8" height="11.5" rx="1.6" fill={M3.onSurface} />
              <rect x="2.5" y="0" width="3" height="2" rx="0.6" fill={M3.onSurface} />
            </svg>
          </span>
        </div>

        {/* search bar with the icon as its trailing action */}
        <div className="mx-3 mt-1.5 flex h-[52px] items-center gap-3 rounded-full px-4" style={{ background: M3.containerHigh }}>
          <Glyph name="Menu" size={22} color={M3.onSurface} />
          <span className="min-w-0 flex-1 truncate text-[15px]" style={{ color: M3.onVariant }}>
            Search {app.app.toLowerCase()}
          </span>
          <button type="button" className="flex h-[32px] w-[32px] items-center justify-center rounded-full" aria-label={title} {...press}>
            {icon(22, M3.onVariant)}
          </button>
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full text-[13px] font-medium text-white" style={{ background: M3.primary }}>
            A
          </span>
        </div>

        <h3 className="truncate px-5 pb-3 pt-5 text-[22px] leading-7">{app.screen}</h3>

        {/* segmented list */}
        <ul className="mx-3 space-y-[2px] overflow-hidden rounded-[22px]">
          {app.rows.map(([glyph, label, detail], i) => (
            <li key={label} className={`flex h-[68px] items-center gap-4 px-4 ${i === 0 ? "rounded-t-[22px]" : "rounded-[4px]"} ${i === app.rows.length - 1 ? "rounded-b-[22px]" : ""}`} style={{ background: M3.container }}>
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full" style={{ background: M3.primaryContainer }}>
                <Glyph name={glyph} size={20} color={M3.onPrimaryContainer} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[16px] leading-6">{label}</span>
                <span className="block truncate text-[14px] leading-5" style={{ color: M3.onVariant }}>{detail}</span>
              </span>
            </li>
          ))}
        </ul>

        {/* extended FAB: the icon as the screen's main action */}
        <button
          type="button"
          className="absolute bottom-[100px] right-4 flex h-[56px] max-w-[210px] items-center gap-3 rounded-[16px] px-4 shadow-[0_4px_8px_3px_rgba(0,0,0,.15),0_1px_3px_rgba(0,0,0,.3)]"
          style={{ background: M3.primaryContainer, color: M3.onPrimaryContainer }}
          {...press}
        >
          {hero(24, M3.onPrimaryContainer)}
          <span className="truncate text-[15px] font-medium">{title}</span>
        </button>

        {/* flexible navigation bar */}
        <nav className="absolute inset-x-0 bottom-0 flex justify-around pb-[22px] pt-[10px]" style={{ background: M3.container }}>
          {app.tabs.map(([glyph, label], i) => (
            <span key={label} className="flex w-[64px] flex-col items-center gap-1 text-[12px] font-medium" style={{ color: i === 0 ? M3.onSecondaryContainer : M3.onVariant }}>
              <span className="flex h-[32px] w-[56px] items-center justify-center rounded-full" style={i === 0 ? { background: M3.secondaryContainer } : undefined}>
                <Glyph name={glyph} size={22} color={i === 0 ? M3.onSecondaryContainer : M3.onVariant} />
              </span>
              <span className={`max-w-[64px] truncate ${i === 0 ? "font-bold" : ""}`}>{label}</span>
            </span>
          ))}
        </nav>
        <span className="absolute bottom-[7px] left-1/2 h-[4px] w-[100px] -translate-x-1/2 rounded-full" style={{ background: M3.onSurface }} />
      </div>
    </Device>
  );
}

/* ───────────────────────── Windows 11: Fluent ───────────────────────── */

const ACCENT = "#005fb8";

function CaptionButtons({ color }: { color: string }) {
  return (
    <span className="flex">
      <span className="flex h-[30px] w-[40px] items-center justify-center">
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M0 5.5h10" stroke={color} /></svg>
      </span>
      <span className="flex h-[30px] w-[40px] items-center justify-center">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><rect x="0.5" y="0.5" width="9" height="9" rx="1.5" stroke={color} /></svg>
      </span>
      <span className="flex h-[30px] w-[40px] items-center justify-center">
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M.5.5l9 9m0-9-9 9" stroke={color} /></svg>
      </span>
    </span>
  );
}

function WinToggle({ on }: { on: boolean }) {
  return (
    <span
      className="relative inline-block h-[18px] w-[36px] shrink-0 rounded-full border transition-colors"
      style={on ? { background: ACCENT, borderColor: ACCENT } : { background: "transparent", borderColor: "rgba(0,0,0,.6)" }}
    >
      <span
        className="absolute top-1/2 rounded-full transition-all duration-150"
        style={{
          width: on ? 12 : 10,
          height: on ? 12 : 10,
          left: on ? 20 : 3,
          transform: "translateY(-50%)",
          background: on ? "#ffffff" : "rgba(0,0,0,.6)",
        }}
      />
    </span>
  );
}

function WindowsLaptop({ ctx }: { ctx: Ctx }) {
  const { app, title, toggle, on, press, icon, hero } = ctx;
  const text = "#1b1b1b";
  const sub = "#5d5d5d";
  return (
    <Device kind="laptop">
          <div className="relative h-full w-full overflow-hidden" style={{ fontFamily: WIN_FONT, color: text }}>
            {/* wallpaper */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 90% at 15% 10%, #cfe0ff 0%, transparent 55%), radial-gradient(90% 80% at 85% 30%, #e8d9ff 0%, transparent 60%), radial-gradient(100% 90% at 50% 100%, #b9d3f7 0%, transparent 60%), #dde7f6",
              }}
            />

            {/* app window with Mica */}
            <div className="absolute inset-x-[22px] bottom-[48px] top-[12px] flex flex-col overflow-hidden rounded-[8px] border border-black/10 bg-[#eef1f6] shadow-[0_8px_28px_rgba(0,0,0,.26),0_1px_3px_rgba(0,0,0,.12)]">
              <div className="flex h-[30px] shrink-0 items-center justify-between pl-3">
                <span className="flex items-center gap-2.5 text-[11px]">
                  <Glyph name="ArrowLeft" size={12} color={sub} />
                  <Glyph name={app.tabs[0][0]} size={13} color={ACCENT} />
                  {app.app}
                </span>
                <CaptionButtons color={text} />
              </div>
              <div className="flex min-h-0 flex-1">
                {/* navigation pane */}
                <nav className="w-[148px] shrink-0 space-y-[2px] px-[5px] text-[11.5px]">
                  <span className="flex h-[28px] items-center px-2.5">
                    <Glyph name="Menu" size={14} color={text} />
                  </span>
                  <span className="mb-1.5 flex h-[26px] items-center justify-between rounded-[4px] border border-black/[0.06] border-b-black/25 bg-white/70 px-2 text-[10.5px] text-[#6e6e6e]">
                    Search
                    <Glyph name="Search" size={11} color={sub} />
                  </span>
                  {app.tabs.map(([glyph, label], i) => (
                    <span key={label} className={`relative flex h-[30px] items-center gap-2.5 rounded-[4px] px-2.5 ${i === 0 ? "bg-black/[0.055]" : ""}`}>
                      {i === 0 && <span className="absolute left-0 top-1/2 h-[14px] w-[3px] -translate-y-1/2 rounded-full" style={{ background: ACCENT }} />}
                      <Glyph name={glyph} size={14} color={text} stroke={1.75} />
                      <span className="truncate">{label}</span>
                    </span>
                  ))}
                </nav>

                {/* page */}
                <div className="min-w-0 flex-1 rounded-tl-[8px] border-l border-t border-black/[0.05] bg-white/55 px-5 pt-4">
                  <h3 className="truncate text-[20px] font-semibold leading-7" style={{ fontFamily: `"Segoe UI Variable Display", ${WIN_FONT}` }}>
                    {app.screen}
                  </h3>
                  {/* command bar */}
                  <div className="mt-2.5 flex items-center gap-1 text-[11.5px]">
                    <button type="button" className="flex h-[28px] max-w-[170px] items-center gap-2 rounded-[4px] px-3 text-white shadow-[inset_0_-1px_0_rgba(0,0,0,.25)]" style={{ background: ACCENT }} {...press}>
                      {hero(14, "#ffffff")}
                      <span className="truncate text-[11.5px]">{title}</span>
                    </button>
                    <span className="flex h-[28px] items-center gap-1.5 rounded-[4px] px-2.5">
                      <Glyph name="Share" size={14} color={text} stroke={1.75} /> Share
                    </span>
                    <span className="flex h-[28px] items-center rounded-[4px] px-2">
                      <Dots color={text} />
                    </span>
                  </div>
                  {/* setting cards */}
                  <div className="mt-3 space-y-[3px]">
                    {app.rows.map(([glyph, label, detail]) => (
                      <div key={label} className="flex h-[40px] items-center gap-3 rounded-[5px] border border-black/[0.06] bg-white/80 px-3.5">
                        <Glyph name={glyph} size={16} color={text} stroke={1.75} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11.5px] leading-4">{label}</span>
                          <span className="block truncate text-[10px] leading-4" style={{ color: sub }}>{detail}</span>
                        </span>
                        <Chevron color="#8a8a8a" />
                      </div>
                    ))}
                    <button type="button" className="flex h-[40px] w-full items-center gap-3 rounded-[5px] border border-black/[0.06] bg-white/80 px-3.5 text-left" {...press}>
                      {icon(16, text, { strokeWidth: 1.75 })}
                      <span className="min-w-0 flex-1 truncate text-[11.5px]">{title}</span>
                      {toggle ? (
                        <span className="flex items-center gap-2 text-[11px]">
                          {on ? "On" : "Off"} <WinToggle on={on} />
                        </span>
                      ) : (
                        <Chevron color="#8a8a8a" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* taskbar */}
            <div className="absolute inset-x-0 bottom-0 flex h-[38px] items-center border-t border-white/60 bg-[#eef1f6]/85 px-3 backdrop-blur-xl">
              <div className="flex flex-1 items-center justify-center gap-1.5">
                <span className="mr-1 flex h-[26px] w-[118px] items-center gap-2 rounded-full border border-black/[0.06] bg-white/80 px-2.5 text-[10px] text-[#6e6e6e]">
                  <Glyph name="Search" size={11} color={sub} /> Search
                </span>
                {["Folder", "Globe", "Mail", app.tabs[0][0]].map((glyph, i) => (
                  <span key={glyph + i} className={`relative flex h-[30px] w-[32px] items-center justify-center rounded-[4px] ${i === 3 ? "bg-white/70 shadow-[0_0_0_1px_rgba(0,0,0,.04)]" : ""}`}>
                    <Glyph name={glyph} size={16} color={i === 3 ? ACCENT : "#3b3b3b"} stroke={1.75} />
                    <span className={`absolute bottom-[1px] left-1/2 h-[3px] -translate-x-1/2 rounded-full ${i === 3 ? "w-[12px]" : "w-[5px] bg-[#8a8a8a]"}`} style={i === 3 ? { background: ACCENT } : undefined} />
                  </span>
                ))}
              </div>
              <span className="absolute right-3 flex items-center gap-2.5 text-[9.5px]">
                <span className="flex items-center gap-1.5">
                  <WifiFan color={text} />
                  <Glyph name="Volume2" size={12} color={text} />
                </span>
                <span className="text-right leading-[12px]">
                  9:41 AM
                  <br />
                  12/4/2026
                </span>
              </span>
            </div>
          </div>
    </Device>
  );
}

/* ───────────────────────── Web: browser on a monitor ───────────────────────── */

function WebMonitor({ ctx }: { ctx: Ctx }) {
  const { app, title, press, icon, hero } = ctx;
  const path = app.screen.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <Device kind="display">
          <div className="h-full w-full overflow-hidden bg-white text-[#0f172a]" style={{ fontFamily: `var(--font-geist-sans), system-ui, sans-serif` }}>
            {/* tab strip */}
            <div className="flex h-[30px] items-end gap-1 bg-[#e3e6ea] pl-2 pr-1">
              <span className="relative flex h-[25px] w-[180px] items-center gap-2 rounded-t-[8px] bg-white px-2.5 text-[10.5px]">
                <Glyph name={app.tabs[0][0]} size={11} color="#0f172a" />
                <span className="min-w-0 flex-1 truncate">{app.screen} · {app.app}</span>
                <Glyph name="X" size={9} color="#64748b" />
              </span>
              <span className="mb-1.5 flex h-[18px] w-[18px] items-center justify-center">
                <Glyph name="Plus" size={11} color="#475569" />
              </span>
              <span className="ml-auto self-center">
                <CaptionButtons color="#334155" />
              </span>
            </div>
            {/* toolbar */}
            <div className="flex h-[32px] items-center gap-2.5 border-b border-[#e5e7eb] px-2.5">
              <Glyph name="ArrowLeft" size={13} color="#475569" />
              <Glyph name="ArrowRight" size={13} color="#94a3b8" />
              <Glyph name="RefreshCw" size={12} color="#475569" />
              <span className="flex h-[22px] flex-1 items-center gap-1.5 rounded-full bg-[#f1f3f4] px-3 text-[10.5px] text-[#334155]">
                <Glyph name="Lock" size={10} color="#475569" />
                example.com/<span className="text-[#64748b]">{path}</span>
              </span>
              <Dots color="#475569" vertical />
            </div>

            {/* the website */}
            <div className="h-[276px] bg-[#f8fafc]">
              <header className="flex h-[44px] items-center border-b border-[#e5e7eb] bg-white px-5">
                <span className="flex items-center gap-2 text-[13px] font-semibold">
                  <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] bg-[#0f172a]">
                    <Glyph name={app.tabs[0][0]} size={13} color="#ffffff" />
                  </span>
                  {app.app}
                </span>
                <span className="ml-7 flex gap-4 text-[11px] text-[#64748b]">
                  {app.tabs.slice(0, 3).map(([, label], i) => (
                    <span key={label} className={i === 0 ? "font-medium text-[#0f172a]" : ""}>{label}</span>
                  ))}
                </span>
                <span className="ml-auto flex items-center gap-2">
                  <button type="button" className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-[#e5e7eb] bg-white" aria-label={title} {...press}>
                    {icon(15, "#0f172a")}
                  </button>
                  <span className="h-[26px] w-[26px] rounded-full bg-gradient-to-br from-[#a5b4fc] to-[#f0abfc]" />
                </span>
              </header>
              <main className="px-5 pt-4">
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-[18px] font-semibold tracking-[-0.01em]">{app.screen}</h3>
                    <p className="text-[11px] text-[#64748b]">{app.rows.length} items · updated just now</p>
                  </div>
                  <button type="button" className="flex h-[30px] max-w-[200px] shrink-0 items-center gap-2 rounded-[8px] bg-[#0f172a] px-3 text-white shadow-[0_1px_2px_rgba(0,0,0,.2)]" {...press}>
                    {hero(14, "#ffffff")}
                    <span className="truncate text-[11.5px] font-medium">{title}</span>
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {app.rows.map(([glyph, label, detail]) => (
                    <div key={label} className="rounded-[10px] border border-[#e5e7eb] bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,.04)]">
                      <span className="flex items-center gap-1.5 text-[10.5px] text-[#64748b]">
                        <Glyph name={glyph} size={12} color="#64748b" />
                        <span className="truncate">{label}</span>
                      </span>
                      <span className="mt-1.5 block truncate text-[15px] font-semibold tracking-[-0.01em]">{detail}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-1.5 text-[10.5px]">
                  {[app.tabs[1], app.tabs[2]].map(([glyph, label], i) => (
                    <span key={label} className={`flex h-[22px] items-center gap-2 ${i ? "border-t border-[#f1f5f9]" : ""}`}>
                      <Glyph name={glyph} size={11} color="#64748b" />
                      <span className="min-w-0 flex-1 truncate">{label}</span>
                      <span className="text-[#94a3b8]">{i ? "Yesterday" : "Today"}</span>
                    </span>
                  ))}
                </div>
              </main>
            </div>
          </div>
    </Device>
  );
}

/* ───────────────────────── Graphic: framed prints ───────────────────────── */

function Prints({ ctx }: { ctx: Ctx }) {
  const { title, category, icon, hero, press } = ctx;
  return (
    <Fit w={580} h={440}>
      <div
        className="relative h-[440px] w-[580px] overflow-hidden rounded-[14px]"
        style={{ background: "radial-gradient(90% 70% at 25% 15%, #f6f2ec 0%, transparent 60%), linear-gradient(180deg, #ebe5dc 0%, #ddd5c9 100%)" }}
      >
        {/* poster */}
        <div className="absolute left-[62px] top-[44px] bg-[#1c1c1e] p-[7px] shadow-[0_22px_40px_-12px_rgba(40,30,20,.45),0_4px_10px_rgba(40,30,20,.18)]">
          <div className="bg-[#fbfaf7] p-[16px]">
            <button type="button" className="flex h-[294px] w-[214px] flex-col items-center justify-center gap-5 bg-[#0b0e14] px-4 text-center text-white" data-moticon-trigger aria-label={title} {...press}>
              {hero(116, "#ffffff", { strokeWidth: 1.25 })}
              <span className="font-display text-[24px] font-bold leading-7 tracking-[-0.02em]">{title}</span>
              <span className="text-[8.5px] uppercase tracking-[0.2em] text-white/55">{category}</span>
            </button>
          </div>
        </div>
        {/* small print */}
        <div className="absolute left-[352px] top-[108px] bg-[#c8a978] p-[5px] shadow-[0_16px_28px_-10px_rgba(40,30,20,.4),0_3px_8px_rgba(40,30,20,.15)]">
          <div className="bg-[#fbfaf7] p-[12px]">
            <span className="flex h-[176px] w-[132px] flex-col items-center justify-center gap-3 bg-[#f1ede5] text-[#0b0e14]" data-moticon-trigger>
              {icon(64, "#0b0e14", { strokeWidth: 1.5 })}
              <span className="font-display text-[13px] font-semibold tracking-[-0.01em]">{title}</span>
            </span>
          </div>
        </div>
        {/* shelf line */}
        <span className="absolute inset-x-0 bottom-[46px] h-px bg-black/10" />
        <span className="absolute inset-x-0 bottom-0 h-[46px] bg-gradient-to-b from-[#cfc6b8] to-[#c2b8a8]" />
      </div>
    </Fit>
  );
}
