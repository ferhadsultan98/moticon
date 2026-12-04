"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Check, Copy, Home, Search, User, type MoticonIcon } from "@moticon/react";
import { SyntaxCode } from "@/components/SyntaxCode";

type Platform = "apple" | "android" | "windows" | "web" | "graphic";

const TABS: { id: Platform; label: string }[] = [
  { id: "apple", label: "Apple" },
  { id: "android", label: "Android" },
  { id: "windows", label: "Windows" },
  { id: "web", label: "Web" },
  { id: "graphic", label: "Graphic" },
];

/**
 * The icon on each platform: a phone, a desktop window, a website and a
 * printed graphic, each drawn the way that platform lays out icons, with the
 * code to use it there.
 */
export function IconPlatforms({
  name,
  label,
  category,
  Icon,
  color,
  strokeWidth,
  speed,
}: {
  name: string;
  label: string;
  category: string;
  Icon: MoticonIcon;
  color?: string;
  strokeWidth: number;
  speed: number;
}) {
  const [tab, setTab] = useState<Platform>("apple");
  const [on, setOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const toggle = Boolean(Icon.motion.toggle);
  const hold = Icon.motion.mode === "hold";
  const title = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  // A toggle follows a click; every other icon plays from its control (hover, focus or tap).
  const state = toggle ? { animate: on } : {};
  const press = toggle ? { "aria-pressed": on, onClick: () => setOn((v) => !v) } : {};
  const icon = (size: number, tint?: string, extra: object = {}) => (
    <Icon size={size} color={tint ?? color} strokeWidth={strokeWidth} speed={speed} {...state} {...extra} />
  );

  const play = hold ? `"in"` : `"play"`;
  const playNote = hold ? `// "in" on press, "out" on release` : "";
  const code: Record<Platform, { lang: string; text: string }> = {
    apple: {
      lang: "swift",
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
      lang: "kotlin",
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
      lang: "html",
      text: `<!-- Electron, Tauri and WebView2 apps: the web component -->
<script type="module">
  import { register, ${name} } from "@moticon/web";
  register(${name});
</script>

<button class="command">
  <moticon-icon name="${name}"></moticon-icon>
  ${label}
</button>`,
    },
    web: {
      lang: "tsx",
      text: `import { ${name} } from "@moticon/react";

<button className="btn">
  <${name}${toggle ? " animate={isOn}" : ""} size={18} /> ${label}
</button>

// Vue, Svelte, Angular, plain HTML: <moticon-icon name="${name}"></moticon-icon>`,
    },
    graphic: {
      lang: "tsx",
      text: `// Big sizes stay crisp: the icon is a vector.
<${name} size={240} strokeWidth={1.25} color="#0b0e14" />

// For slides, posters and design files, the Figma plugin
// drops ${name} into a file as a vector in your color.`,
    },
  };

  return (
    <section className="mt-4 card min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold">On every platform</h2>
        <div className="flex gap-1 rounded-xl bg-surface-raised p-1" role="tablist" aria-label="Platform">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                tab === t.id ? "bg-surface text-foreground shadow-[var(--shadow)]" : "text-muted hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex min-h-[420px] items-center justify-center bg-background p-6" role="tabpanel">
          {tab === "apple" && (
            <Phone tone="ios">
              <div className="flex items-center justify-between px-4 pt-3 text-[11px] font-semibold text-[#0b0e14]">
                <span>9:41</span>
                <span className="h-2.5 w-6 rounded-sm border border-[#0b0e14]/60" />
              </div>
              <div className="flex items-center justify-between px-4 pt-4">
                <span className="min-w-0 truncate pr-2 text-[19px] font-bold tracking-tight text-[#0b0e14]">{category.split(" ")[0]}</span>
                <button type="button" className="text-[#007aff]" aria-label={label} {...press}>
                  {icon(22, "#007aff")}
                </button>
              </div>
              <div className="mx-4 mt-3 space-y-px overflow-hidden rounded-xl bg-white">
                {[title, "Settings", "Help"].map((row, i) => (
                  <button key={row} type="button" className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-[13px] text-[#0b0e14]" {...(i === 0 ? press : {})}>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#007aff] text-white">
                      {i === 0 ? icon(16, "#ffffff") : <span className="h-3 w-3 rounded-sm bg-white/70" />}
                    </span>
                    {row}
                  </button>
                ))}
              </div>
              <nav className="absolute inset-x-0 bottom-0 flex justify-around border-t border-black/10 bg-white/90 pb-5 pt-2 text-[10px]">
                <TabItem label="Home"><Home size={22} color="#8e8e93" trigger="self" /></TabItem>
                <TabItem label={label} active tint="#007aff" press={press}>{icon(22, "#007aff")}</TabItem>
                <TabItem label="Search"><Search size={22} color="#8e8e93" trigger="self" /></TabItem>
                <TabItem label="Profile"><User size={22} color="#8e8e93" trigger="self" /></TabItem>
              </nav>
            </Phone>
          )}

          {tab === "android" && (
            <Phone tone="android">
              <div className="flex items-center gap-4 bg-[#f3edf7] px-4 pb-3 pt-8 text-[#1d1b20]">
                <span className="text-[18px]">☰</span>
                <span className="min-w-0 flex-1 truncate text-[16px]">{category.split(" ")[0]}</span>
                <button type="button" aria-label={label} {...press}>{icon(22, "#1d1b20")}</button>
              </div>
              <div className="space-y-2 p-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-12 rounded-xl bg-[#f7f2fa]" />
                ))}
              </div>
              <button
                type="button"
                aria-label={label}
                className="absolute bottom-24 right-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaddff] shadow-md"
                {...press}
              >
                {icon(24, "#21005d")}
              </button>
              <nav className="absolute inset-x-0 bottom-0 flex justify-around bg-[#f3edf7] pb-4 pt-3 text-[11px] text-[#49454f]">
                <TabItem label="Home"><Home size={22} color="#49454f" trigger="self" /></TabItem>
                <TabItem label={label} active pill press={press}>{icon(22, "#21005d")}</TabItem>
                <TabItem label="Profile"><User size={22} color="#49454f" trigger="self" /></TabItem>
              </nav>
            </Phone>
          )}

          {tab === "windows" && (
            <div className="w-full max-w-[460px] overflow-hidden rounded-lg border border-black/10 bg-[#f3f3f3] text-[12px] text-[#1b1b1b] shadow-xl">
              <div className="flex items-center justify-between bg-[#eeeeee] pl-3">
                <span className="text-[11px]">{title} — App</span>
                <span className="flex">
                  {["—", "▢", "✕"].map((c) => (
                    <span key={c} className="flex h-8 w-11 items-center justify-center text-[11px]">{c}</span>
                  ))}
                </span>
              </div>
              <div className="flex items-center gap-1 border-b border-black/5 bg-white/70 px-2 py-1.5">
                <button type="button" className="flex items-center gap-2 rounded px-2 py-1 hover:bg-black/5" {...press}>
                  {icon(16, "#005fb8")} {label}
                </button>
                <span className="h-6 w-px bg-black/10" />
                <span className="h-5 w-16 rounded bg-black/5" />
              </div>
              <div className="flex">
                <nav className="w-40 space-y-0.5 p-2">
                  <button type="button" className="flex w-full items-center gap-2.5 rounded bg-black/5 px-2.5 py-1.5" {...press}>
                    <span className="h-4 w-[3px] rounded bg-[#005fb8]" />
                    {icon(16, "#1b1b1b")} {title}
                  </button>
                  <span className="flex items-center gap-2.5 px-2.5 py-1.5 text-black/60"><Home size={16} color="#1b1b1b" trigger="self" /> Home</span>
                </nav>
                <div className="m-2 flex-1 rounded-md bg-white p-4">
                  <div className="mb-2 h-3 w-24 rounded bg-black/10" />
                  <div className="h-3 w-40 rounded bg-black/5" />
                </div>
              </div>
            </div>
          )}

          {tab === "web" && (
            <div className="w-full max-w-[460px] overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow)]">
              <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
                ))}
                <span className="ml-3 h-5 flex-1 rounded-md bg-surface-raised" />
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="font-semibold">acme</span>
                <span className="flex items-center gap-4 text-muted">
                  <span>Docs</span>
                  <button type="button" className="text-foreground" aria-label={label} {...press}>{icon(18)}</button>
                </span>
              </div>
              <div className="px-6 pb-8 pt-4">
                <div className="h-4 w-48 rounded bg-surface-raised" />
                <div className="mt-2 h-3 w-64 rounded bg-surface-raised/70" />
                <button type="button" className="btn btn-primary mt-5" {...press}>
                  {icon(17, "currentColor")} {label}
                </button>
              </div>
            </div>
          )}

          {tab === "graphic" && (
            <div className="flex w-full max-w-[360px] flex-col items-center gap-4 rounded-2xl bg-[#0b0e14] px-6 py-10 text-center text-white" data-moticon-trigger {...press}>
              {icon(140, "#ffffff", { strokeWidth: 1.25, playOnView: "always" })}
              <span className="font-display text-3xl font-bold tracking-tight">{title}</span>
              <span className="text-sm text-white/60">Posters, slides and infographics: a vector at any size.</span>
            </div>
          )}
        </div>

        <div className="min-w-0 border-t border-border lg:border-l lg:border-t-0">
          <div className="code-editor-toolbar flex items-center justify-between px-4 py-2.5">
            <span className="text-xs text-muted">
              {tab === "apple" ? "SwiftUI" : tab === "android" ? "Jetpack Compose" : tab === "windows" ? "Desktop (web component)" : tab === "web" ? "React" : "Graphic"}
            </span>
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
          <pre className="custom-scrollbar max-w-full overflow-x-auto p-5 font-mono text-[12.5px] leading-6">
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
              <>
                React gets typed components; every other framework gets <Code>&lt;moticon-icon&gt;</Code>.
              </>
            ) : (
              <>The Figma plugin is in the repository under packages/figma.</>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

function Phone({ tone, children }: { tone: "ios" | "android"; children: ReactNode }) {
  return (
    <div
      className={`relative h-[400px] w-[220px] overflow-hidden border-[6px] border-[#1b1b1f] shadow-2xl ${
        tone === "ios" ? "rounded-[38px] bg-[#f2f2f7]" : "rounded-[28px] bg-[#fef7ff]"
      }`}
    >
      {tone === "ios" ? (
        <span className="absolute left-1/2 top-1.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#1b1b1f]" />
      ) : (
        <span className="absolute left-1/2 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-[#1b1b1f]" />
      )}
      {children}
    </div>
  );
}

function TabItem({
  label,
  active,
  tint,
  pill,
  press,
  children,
}: {
  label: string;
  active?: boolean;
  tint?: string;
  pill?: boolean;
  press?: object;
  children: ReactNode;
}) {
  return (
    <button type="button" className="flex flex-col items-center gap-1" style={active && tint ? { color: tint } : undefined} {...(press ?? {})}>
      <span className={`flex items-center justify-center ${pill ? `h-8 w-14 rounded-full ${active ? "bg-[#e8def8]" : ""}` : ""}`}>{children}</span>
      <span className={`max-w-[64px] truncate ${active ? "font-semibold" : ""}`}>{label}</span>
    </button>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-surface-raised px-1 py-0.5 font-mono text-[11px] text-foreground">{children}</code>;
}
