import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { Footer } from "@/components/Footer";
import { DocsDemo } from "@/components/DocsDemo";
import { LevelsDemo } from "@/components/LevelsDemo";
import { ThreeDocsDemo } from "@/components/three/ThreeDocsDemo";
import { iconMeta } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Docs",
  description: "Install moticon, use animated icons in React, control when they play and export the 3D set.",
};

const installVariants = `npm install @moticon/react motion
pnpm add @moticon/react motion
yarn add @moticon/react motion
bun add @moticon/react motion`;

const usageCode = `import { Bell } from "@moticon/react";

export function Notifications() {
  return (
    <button>
      <Bell size={20} /> Notifications
    </button>
  );
}`;

const propsCode = `interface MoticonIconProps {
  size?: number | string;             // default: 24
  color?: string;                     // default: currentColor
  strokeWidth?: number | string;      // default: 2
  trigger?: "auto" | "self" | "none"; // default: "auto"
  animate?: boolean;                  // play while true
  loop?: boolean;                     // repeat while active
  speed?: number;                     // 2 = twice as fast, default: 1
  value?: number;                     // 0..1 on Wifi, Signal, Volume2, Battery, BatteryFull, Gauge
  playOnView?: boolean | "always";    // play when scrolled into view
  className?: string;                 // plus any other SVG attribute
}`;

const levelsCode = `<Wifi value={signal} />          // 0.4 lights one of three arcs
<Battery value={charge / 100} />  // fills from the left
<Gauge value={0.75} />            // turns the needle`;

const viewCode = `// Plays once when 60% of it is on screen
<Sparkles size={28} playOnView />

// Plays every time it comes back into view
<Rocket size={28} playOnView="always" />`;

const stateCode = `<RefreshCw trigger="none" animate={isSyncing} loop />`;

const refCode = `import { useRef } from "react";
import { Check, type MoticonHandle } from "@moticon/react";

export function SaveButton({ onSave }: { onSave: () => Promise<void> }) {
  const check = useRef<MoticonHandle>(null);
  return (
    <button
      onClick={async () => {
        await onSave();
        check.current?.start();
        check.current?.stop();
      }}
    >
      <Check ref={check} trigger="none" /> Save
    </button>
  );
}`;

const toggleCode = `import { useState } from "react";
import { MenuToggle } from "@moticon/react";

export function MenuButton() {
  const [open, setOpen] = useState(false);
  return (
    <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
      <MenuToggle animate={open} />
    </button>
  );
}`;

const loaderCode = `// Spins for as long as the request runs
<LoaderCircle animate={isLoading} loop trigger="none" />

// A new message arrived: the badge pops in once
<BellDot animate={hasUnread} trigger="none" />`;

const stylingCode = `<Bell size={32} color="#0a8a55" strokeWidth={1.75} className="notification-icon" />`;

const nextCode = `// app/page.tsx — a Server Component is fine
import { Bell } from "@moticon/react";

export default function Page() {
  return (
    <button>
      <Bell size={20} /> Notifications
    </button>
  );
}`;

const typesCode = `import type { MoticonIconProps } from "@moticon/react";
import { Bell } from "@moticon/react";

export function AlertBell(props: MoticonIconProps) {
  return <Bell strokeWidth={1.75} {...props} />;
}`;

const registryCode = `import { iconRegistry } from "@moticon/react/registry";
import type { MoticonIconMeta } from "@moticon/react/registry";

// name, category, mechanic, trigger, tags, aliases — safe in Server Components
const bells = iconRegistry.filter((icon) => icon.tags.includes("bell"));`;

const treeShakeCode = `// one icon in your bundle, not the whole set
import { Bell } from "@moticon/react";`;

const accessibleCode = `<button aria-label="Open notifications">
  <Bell />
</button>`;

const install3dCode = `npm install @moticon/react motion three`;

const usage3dCode = `import { Bell, Rocket } from "@moticon/react/3d";

export function EmptyInbox() {
  return (
    <button>
      <Bell size={120} /> Turn on notifications
    </button>
  );
}

<Rocket size={200} color="#8b5cf6" speed={1.25} />`;

const props3dCode = `interface Moticon3DProps {
  size?: number | string;             // default: 96
  color?: string;                     // main color, default: the icon's own
  accent?: string;                    // its smallest part, like a bell's clapper
  speed?: number;                     // 2 = twice as fast, default: 1
  trigger?: "auto" | "self" | "none"; // default: "auto"
  animate?: boolean;                  // play and hold a pose while true
  playOnView?: boolean | "always";    // play when scrolled into view
  poster?: string;                    // image shown until the shape is drawn
  onReady?: () => void;               // the shape has been drawn
}`;

const export3dCode = `import { Bell, render3DImage, export3DModel } from "@moticon/react/3d";

// A transparent PNG as a data URL
const png = render3DImage(Bell, { size: 1024, color: "#ffb21f" });

// A binary glTF model, ready to save as bell.glb
const glb = await export3DModel(Bell, { color: "#ffb21f" });`;

const scenesCode = `import { SceneEmptyInbox } from "@moticon/react/scenes";

export function EmptyInbox() {
  return (
    <div className="empty-state">
      <SceneEmptyInbox size={160} accent="#18c37a" />
      <p>No messages yet</p>
    </div>
  );
}`;

const lottieInstallCode = `npm install @moticon/lottie`;

const lottieWebCode = `import { DotLottie } from "@lottiefiles/dotlottie-web";
import bell from "@moticon/lottie/Bell.json";

const icon = new DotLottie({
  canvas: document.querySelector("#bell"),
  data: bell,
  autoplay: false,
  loop: false,
});

icon.setColorSlot("color", [0.15, 0.39, 0.92, 1]);
button.addEventListener("click", () => {
  icon.setMarker("play");
  icon.play();
});`;

const lottieAndroidCode = `// Bell.json in src/main/assets, player: com.lottiefiles:dotlottie-android
val controller = remember { DotLottieController() }

DotLottieAnimation(
    source = DotLottieSource.Asset("Bell.json"),
    autoplay = false,
    loop = false,
    controller = controller,
    modifier = Modifier.size(24.dp),
)

// on tap
controller.setMarker("play")
controller.play()`;

const lottieIosCode = `// Bell.json in the app bundle, package: github.com/LottieFiles/dotlottie-ios
import DotLottie

let bell = DotLottieAnimation(fileName: "Bell", config: AnimationConfig(autoplay: false, loop: false))

bell.view().frame(width: 24, height: 24)

// on tap
bell.setMarker(marker: "play")
bell.play()`;

const lottieFlutterCode = `// flutter pub add dotlottie_flutter, and list the file under assets in pubspec.yaml
DotLottieView(
  source: 'assets/moticon/Bell.json',
  sourceType: 'asset',
  autoplay: false,
  loop: false,
  onViewCreated: (controller) => _bell = controller,
)

// on tap
await _bell?.setMarker('play');
await _bell?.play();`;

const lottieRnCode = `// npm install @lottiefiles/dotlottie-react-native
import { DotLottie, type Dotlottie } from "@lottiefiles/dotlottie-react-native";

const bell = useRef<Dotlottie>(null);

<DotLottie
  ref={bell}
  source={{ uri: "https://unpkg.com/@moticon/lottie/lottie/Bell.json" }}
  autoplay={false}
  loop={false}
  style={{ width: 24, height: 24 }}
/>

// on press
bell.current?.setMarker("play");
bell.current?.play();`;

const lottieHoldCode = `// pressed or turned on
icon.setMarker("in");
icon.play();

// released or turned off
icon.setMarker("out");
icon.play();`;

const webInstallCode = `npm install @moticon/web`;

const webUsageCode = `<script type="module">
  import { register, Bell, MenuToggle } from "@moticon/web";
  register(Bell, MenuToggle);
</script>

<button>
  <moticon-icon name="Bell"></moticon-icon>
  Notifications
</button>`;

const webCdnCode = `<script type="module" src="https://unpkg.com/@moticon/web/dist/all.js"></script>

<moticon-icon name="Rocket" size="32"></moticon-icon>`;

const webFrameworksCode = `<!-- Vue (with isCustomElement set for tags with a dash) -->
<moticon-icon name="MenuToggle" :active="open" />

<!-- Svelte -->
<moticon-icon name="MenuToggle" active={open} />

<!-- Angular (CUSTOM_ELEMENTS_SCHEMA in the component's schemas) -->
<moticon-icon name="MenuToggle" [active]="open"></moticon-icon>`;

// Two parts, the way multi-product docs (Tabler, Lucide) group their menus:
// the npm package first, then the 3D set, which ships as files.
const GROUPS = [
  {
    id: "react",
    title: "React icons",
    sections: [
      { id: "install", label: "Install" },
      { id: "usage", label: "Usage" },
      { id: "props", label: "Props" },
      { id: "triggers", label: "When icons play" },
      { id: "from-code", label: "Playing from code" },
      { id: "toggles", label: "Toggle icons" },
      { id: "loaders", label: "Loaders and reactions" },
      { id: "scenes", label: "Scenes" },
      { id: "levels", label: "Showing a level" },
      { id: "on-view", label: "Playing on scroll" },
      { id: "styling", label: "Styling" },
      { id: "nextjs", label: "Next.js" },
      { id: "typescript", label: "TypeScript & metadata" },
      { id: "tree-shaking", label: "Bundle size" },
      { id: "accessibility", label: "Accessibility" },
      { id: "reduced-motion", label: "Reduced motion" },
    ],
  },
  {
    id: "3d",
    title: "3D icons",
    sections: [
      { id: "3d-overview", label: "Overview" },
      { id: "3d-install", label: "Install" },
      { id: "3d-usage", label: "Usage" },
      { id: "3d-props", label: "Props" },
      { id: "3d-export", label: "PNG and GLB" },
    ],
  },
  {
    id: "web",
    title: "Other frameworks",
    sections: [
      { id: "web-install", label: "Install" },
      { id: "web-usage", label: "Usage" },
      { id: "web-attributes", label: "Attributes" },
      { id: "web-frameworks", label: "Vue, Svelte, Angular" },
    ],
  },
  {
    id: "lottie",
    title: "Mobile (Lottie)",
    sections: [
      { id: "lottie-overview", label: "Overview" },
      { id: "lottie-markers", label: "Markers and color" },
      { id: "lottie-android", label: "Android" },
      { id: "lottie-ios", label: "iOS" },
      { id: "lottie-flutter", label: "Flutter" },
      { id: "lottie-react-native", label: "React Native" },
      { id: "lottie-web", label: "Web" },
    ],
  },
];

export default function DocsPage() {
  return (
    <>
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-7 text-sm" aria-label="On this page">
            {GROUPS.map((group) => (
              <div key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="mb-2 block px-2 text-xs font-semibold uppercase tracking-[0.08em] text-faint transition-colors hover:text-foreground"
                >
                  {group.title}
                </a>
                <div className="space-y-0.5 border-l border-border">
                  {group.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-muted transition-colors hover:border-foreground hover:text-foreground"
                    >
                      {section.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 max-w-3xl">
          <p className="eyebrow">Documentation</p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Get started with moticon</h1>
          <p className="mt-4 text-lg leading-8 text-muted">
            moticon comes in four parts: animated React icons, the same icons as glossy 3D shapes from{" "}
            <Code>@moticon/react/3d</Code>, a <Code>&lt;moticon-icon&gt;</Code> element for every other framework, and
            Lottie files of every icon for iOS, Android, Flutter and React Native.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href="#react" className="card group block p-5 transition-shadow hover:shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">Part 1</p>
              <p className="mt-2 text-base font-semibold text-foreground">React icons</p>
              <p className="mt-1 text-sm leading-6 text-muted">Typed SVG components that play from the button they sit in.</p>
            </a>
            <a href="#3d" className="card group block p-5 transition-shadow hover:shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">Part 2</p>
              <p className="mt-2 text-base font-semibold text-foreground">3D icons</p>
              <p className="mt-1 text-sm leading-6 text-muted">Every icon as a lit 3D shape with the same motion, drawn with three.js.</p>
            </a>
            <a href="#web" className="card group block p-5 transition-shadow hover:shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">Part 3</p>
              <p className="mt-2 text-base font-semibold text-foreground">Other frameworks</p>
              <p className="mt-1 text-sm leading-6 text-muted">The same icons as a web component for Vue, Svelte, Angular and HTML.</p>
            </a>
            <a href="#lottie" className="card group block p-5 transition-shadow hover:shadow-[var(--shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">Part 4</p>
              <p className="mt-2 text-base font-semibold text-foreground">Mobile (Lottie)</p>
              <p className="mt-1 text-sm leading-6 text-muted">Every icon as a Lottie file with the same motion, for native apps.</p>
            </a>
          </div>

          <PartHeader id="react" part="Part 1" title="React icons">
            Built on Motion. Fully typed, one module per icon, and they play from the button they sit in.
          </PartHeader>

          <Section id="install" title="Install">
            <p>moticon needs Motion for React next to it.</p>
            <CodeBlock code={installVariants} lang="bash" />
          </Section>

          <Section id="usage" title="Usage">
            <p>
              Import any icon by name and drop it in. It plays when someone hovers, focuses or taps the button or link it sits in,
              or the icon itself when there is none.
            </p>
            <CodeBlock code={usageCode} />
            <DocsDemo />
          </Section>

          <Section id="props" title="Props">
            <p>Every icon takes the same props. All of them are optional.</p>
            <CodeBlock code={propsCode} lang="ts" />
          </Section>

          <Section id="triggers" title="When icons play">
            <p>
              With the default <Code>trigger=&quot;auto&quot;</Code>, an icon listens to the nearest link, button, label, summary,
              element with a button-like role, or any element you mark with <Code>data-moticon-trigger</Code>.
            </p>
            <p>
              Most icons play once and land back at rest, even if the pointer leaves halfway. Arrows, chevrons and toggles lean
              into a pose while hovered and settle back after. Use <Code>trigger=&quot;self&quot;</Code> to listen to the icon only,
              or <Code>trigger=&quot;none&quot;</Code> to drive it from your own state:
            </p>
            <CodeBlock code={stateCode} />
          </Section>

          <Section id="from-code" title="Playing from code">
            <p>
              A ref gives you <Code>start()</Code> and <Code>stop()</Code>. <Code>stop()</Code> lets a one-shot motion finish and
              settles a pose back to rest.
            </p>
            <CodeBlock code={refCode} />
          </Section>

          <Section id="toggles" title="Toggle icons">
            <p>
              Thirty icons switch between two states: menu and close, play and pause, sound and mute, sun and moon, list
              and grid, an empty heart and a full one. They show your state instead of reacting to the pointer, so give them{" "}
              <Code>animate</Code> and they move into the second state and stay there until it turns false.
            </p>
            <CodeBlock code={toggleCode} />
            <p>
              Their names end in Toggle (MenuToggle, PlayToggle, ThemeToggle, SidebarToggle, ViewToggle and the rest);
              the <Link href="/icons?category=Toggles" className="text-foreground underline underline-offset-4">Toggles</Link>{" "}
              category lists them all. Pass <Code>trigger=&quot;auto&quot;</Code> if you want one to preview on hover instead.
            </p>
          </Section>

          <Section id="loaders" title="Loaders and reactions">
            <p>
              <Link href="/icons?category=Loaders" className="text-foreground underline underline-offset-4">Loaders</Link>{" "}
              (spinners, typing dots, an equalizer, a radar, syncing and transfer arrows) are drawn to repeat without a
              seam, so tie them to your loading state with <Code>animate</Code> and <Code>loop</Code>.{" "}
              <Link href="/icons?category=Reactions" className="text-foreground underline underline-offset-4">Reactions</Link>{" "}
              (likes, confetti, a notification badge, faces, a crown, read receipts) play once, for a like, a success or a
              new message.
            </p>
            <CodeBlock code={loaderCode} />
          </Section>

          <Section id="scenes" title="Scenes">
            <p>
              Scenes are small illustrations for empty, success and error states, built from moticon icons that keep their own
              motion: an empty inbox, no results, a success, an error, offline, uploading and more. They play when they scroll
              into view and again on hover, and take a <Code>size</Code>, a <Code>color</Code> and an <Code>accent</Code>. A ref
              gives you <Code>play()</Code>. All of them are on the{" "}
              <Link href="/scenes" className="text-foreground underline underline-offset-4">Scenes page</Link>.
            </p>
            <CodeBlock code={scenesCode} />
          </Section>

          <Section id="levels" title="Showing a level">
            <p>
              Six icons can show a value from 0 to 1, the way a phone shows signal and battery: Wifi and Signal light up
              their bars, Volume2 its waves, BatteryFull its cells, Battery fills and Gauge turns its needle. Unlit parts dim,
              and changes glide into place. Drag the slider.
            </p>
            <LevelsDemo />
            <CodeBlock code={levelsCode} />
          </Section>

          <Section id="on-view" title="Playing on scroll">
            <p>
              <Code>playOnView</Code> plays an icon once when it scrolls into view, which suits feature lists and empty
              states. Use <Code>playOnView=&quot;always&quot;</Code> to play it every time it comes back.
            </p>
            <CodeBlock code={viewCode} />
          </Section>

          <Section id="styling" title="Styling">
            <p>Icons inherit the current text color. Set size, color and stroke directly or with a class.</p>
            <CodeBlock code={stylingCode} />
          </Section>

          <Section id="nextjs" title="Next.js">
            <p>The package ships with a &ldquo;use client&rdquo; directive, so you can import icons straight into App Router Server Components.</p>
            <CodeBlock code={nextCode} />
          </Section>

          <Section id="typescript" title="TypeScript & metadata">
            <p>
              moticon is written in TypeScript and ships its own types. Every icon takes <Code>MoticonIconProps</Code>,
              so wrapping one keeps the same props:
            </p>
            <CodeBlock code={typesCode} />
            <p>
              Each icon&rsquo;s metadata (category, mechanic, trigger, tags, aliases) is a typed array from a separate,
              server-safe entry point:
            </p>
            <CodeBlock code={registryCode} lang="ts" />
          </Section>

          <Section id="tree-shaking" title="Bundle size">
            <p>
              The package is <Code>sideEffects: false</Code> and every icon is its own module, so a named import bundles
              only that icon plus the shared runtime. Every modern bundler (webpack, Turbopack, Vite, Rollup, esbuild)
              tree-shakes it; there are no deep imports to remember.
            </p>
            <CodeBlock code={treeShakeCode} />
            <p>
              The 3D set is a separate entry, <Code>@moticon/react/3d</Code>, so three.js only lands in pages that use it.
              To check, run your bundler&rsquo;s analyzer (for example <Code>@next/bundle-analyzer</Code>) and confirm
              only the icons you import appear.
            </p>
          </Section>

          <Section id="accessibility" title="Accessibility">
            <p>
              Label the control, not the icon inside it. Icons are hidden from screen readers unless you give them an{" "}
              <Code>aria-label</Code>, and they play when keyboard focus reaches the button around them.
            </p>
            <CodeBlock code={accessibleCode} />
          </Section>

          <Section id="reduced-motion" title="Reduced motion">
            <p>
              Icons respect <Code>prefers-reduced-motion</Code> automatically. People who turn motion off in their system settings
              see the still icon.
            </p>
          </Section>

          <PartHeader id="3d" part="Part 2" title="3D icons">
            Every icon again, as a glossy, lit 3D shape with the same motion. Same package, its own entry:{" "}
            <Code>@moticon/react/3d</Code>.
          </PartHeader>

          <Section id="3d-overview" title="Overview">
            <p>
              A 3D icon plays from the control around it, like the flat ones, and turns toward the pointer while it is hovered.
              Hover one below, or click it to open its page. All {iconMeta.length} are on the{" "}
              <Link href="/3d" className="text-foreground underline underline-offset-4">3D page</Link>.
            </p>
            <ThreeDocsDemo />
          </Section>

          <Section id="3d-install" title="Install">
            <p>The 3D set draws with three.js, so add it next to moticon and Motion:</p>
            <CodeBlock code={install3dCode} lang="bash" />
            <p>
              The flat icons never load three.js. Only pages that import from <Code>@moticon/react/3d</Code> do, and every 3D icon on a
              page shares one WebGL renderer.
            </p>
          </Section>

          <Section id="3d-usage" title="Usage">
            <p>Import a 3D icon by the same name as the flat one and give it a size. Each icon comes in its own colors.</p>
            <CodeBlock code={usage3dCode} />
          </Section>

          <Section id="3d-props" title="Props">
            <p>The same idea as the flat props, plus colors for the shape. All of them are optional.</p>
            <CodeBlock code={props3dCode} lang="ts" />
            <p>
              A ref gives you <Code>start()</Code> and <Code>stop()</Code>, like the flat icons.
            </p>
          </Section>

          <Section id="3d-export" title="PNG and GLB">
            <p>
              Turn any 3D icon into a transparent PNG or a GLB model, in your colors. The GLB keeps its glossy materials, stands
              about one unit tall and opens in Blender, Spline or any glTF viewer.
            </p>
            <CodeBlock code={export3dCode} />
            <p>
              No code needed for a one-off: every icon&rsquo;s page on the{" "}
              <Link href="/3d" className="text-foreground underline underline-offset-4">3D page</Link> has PNG and GLB buttons.
            </p>
          </Section>

          <PartHeader id="web" part="Part 3" title="Other frameworks">
            Every icon again as a <Code>&lt;moticon-icon&gt;</Code> custom element, with the same motion and no dependencies.
            Its own package: <Code>@moticon/web</Code>.
          </PartHeader>

          <Section id="web-install" title="Install">
            <CodeBlock code={webInstallCode} lang="bash" />
            <p>
              The element draws the same SVG as the React icon and plays its motion with the browser&rsquo;s Web Animations API.
              It works in plain HTML and in any framework that renders custom elements.
            </p>
          </Section>

          <Section id="web-usage" title="Usage">
            <p>Register the icons you use, then write the element. Only the icons you import end up in your bundle.</p>
            <CodeBlock code={webUsageCode} lang="html" />
            <p>Without a build step, one module from a CDN registers every icon:</p>
            <CodeBlock code={webCdnCode} lang="html" />
          </Section>

          <Section id="web-attributes" title="Attributes">
            <p>
              <Code>size</Code>, <Code>color</Code>, <Code>stroke-width</Code>, <Code>trigger</Code>, <Code>loop</Code>,{" "}
              <Code>speed</Code>, <Code>value</Code> and <Code>play-on-view</Code> work like the React props.{" "}
              <Code>active</Code> plays the icon while it is set and keeps a toggle in its second state; the element also has
              an <Code>active</Code> property and <Code>start()</Code> and <Code>stop()</Code> methods. It is called{" "}
              <Code>active</Code> because every element already has an <Code>animate()</Code> method.
            </p>
          </Section>

          <Section id="web-frameworks" title="Vue, Svelte, Angular">
            <CodeBlock code={webFrameworksCode} lang="html" />
            <p>
              In Vue, set the template compiler&rsquo;s <Code>isCustomElement</Code> option to{" "}
              <Code>(tag) =&gt; tag.includes(&quot;-&quot;)</Code>. In Angular, add <Code>CUSTOM_ELEMENTS_SCHEMA</Code> to the
              component&rsquo;s <Code>schemas</Code>.
            </p>
          </Section>

          <PartHeader id="lottie" part="Part 4" title="Mobile (Lottie)">
            Every icon again as a Lottie animation, for apps that don&rsquo;t run React. Its own package:{" "}
            <Code>@moticon/lottie</Code>.
          </PartHeader>

          <Section id="lottie-overview" title="Overview">
            <p>
              Lottie is the animation format iOS, Android, Flutter and React Native apps already play. Each moticon file is made
              from the same motion as the React icon and compared with it frame by frame, so a bell rings the same way in your
              app as it does here.
            </p>
            <CodeBlock code={lottieInstallCode} lang="bash" />
            <p>
              The package holds <Code>lottie/&lt;Name&gt;.json</Code> for every icon and an <Code>index.json</Code> listing them.
              For a single icon, use the Lottie button on its page: it saves the file in the color and stroke you set there.
            </p>
          </Section>

          <Section id="lottie-markers" title="Markers and color">
            <p>
              Each file is 24 &times; 24 at 60 fps, and its first frame is the icon at rest. Most icons have one marker,{" "}
              <Code>play</Code>, that runs the motion and lands back at rest. Icons that hold a pose (arrows, chevrons,
              toggles) have two: <Code>in</Code> for press or on, and <Code>out</Code> for release or off.
            </p>
            <CodeBlock code={lottieHoldCode} lang="js" />
            <p>
              Every stroke and fill reads one color slot, <Code>color</Code>. Players that support slots, like the dotLottie
              players below, can change it while the app runs.
            </p>
          </Section>

          <Section id="lottie-android" title="Android">
            <p>With the dotLottie player for Jetpack Compose:</p>
            <CodeBlock code={lottieAndroidCode} lang="kotlin" />
          </Section>

          <Section id="lottie-ios" title="iOS">
            <p>With the dotLottie player for SwiftUI (the same <Code>view()</Code> works in UIKit):</p>
            <CodeBlock code={lottieIosCode} lang="swift" />
          </Section>

          <Section id="lottie-flutter" title="Flutter">
            <CodeBlock code={lottieFlutterCode} lang="dart" />
          </Section>

          <Section id="lottie-react-native" title="React Native">
            <CodeBlock code={lottieRnCode} />
          </Section>

          <Section id="lottie-web" title="Web">
            <p>
              On the web, React apps are better off with <Code>@moticon/react</Code>. For other stacks, the dotLottie web player
              reads the files directly:
            </p>
            <CodeBlock code={lottieWebCode} lang="js" />
            <p>
              The files are plain Lottie JSON with no images or expressions, so other Lottie players play them too. Not every
              player reads slots; where one doesn&rsquo;t, recolor with that player&rsquo;s own color tools.
            </p>
          </Section>

          <div className="card mt-14 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold">Want to try before you install?</p>
              <p className="mt-1 text-sm text-muted">Tune size, stroke, color and speed, flat or in 3D, then copy the code.</p>
            </div>
            <Link href="/playground" className="btn btn-primary">
              Open playground
            </Link>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-14 scroll-mt-24 space-y-4 text-[15px] leading-7 text-muted">
      <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground">{title}</h2>
      {children}
    </section>
  );
}

function PartHeader({ id, part, title, children }: { id: string; part: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="mt-16 scroll-mt-24 border-t border-border pt-10">
      <p className="eyebrow">{part}</p>
      <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-7 text-muted">{children}</p>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-surface-raised px-1.5 py-0.5 font-mono text-[13px] text-foreground">{children}</code>;
}
