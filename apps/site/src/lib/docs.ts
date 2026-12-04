/**
 * Sections of the docs page that the sitemap, llms.txt and redirects point at.
 * The docs are one page with two parts (React icons, 3D icons); each entry is
 * an anchor on /docs. `from` lists the old /docs/<slug> pages that now land on it.
 */
export interface DocSection {
  anchor: string;
  title: string;
  from?: string[];
}

export const DOC_SECTIONS: DocSection[] = [
  { anchor: "install", title: "Install moticon", from: ["installation"] },
  { anchor: "usage", title: "Using moticon in React", from: ["react"] },
  { anchor: "props", title: "Props" },
  { anchor: "triggers", title: "When icons play" },
  { anchor: "from-code", title: "Playing icons from code" },
  { anchor: "toggles", title: "Toggle icons (menu, play, mute, theme)" },
  { anchor: "loaders", title: "Loaders and reaction icons" },
  { anchor: "scenes", title: "Animated empty-state scenes" },
  { anchor: "levels", title: "Showing a level" },
  { anchor: "on-view", title: "Playing on scroll" },
  { anchor: "styling", title: "Styling animated icons", from: ["styling"] },
  { anchor: "nextjs", title: "Next.js, Server Components & SSR", from: ["nextjs", "server-components"] },
  { anchor: "typescript", title: "TypeScript & metadata", from: ["typescript"] },
  { anchor: "tree-shaking", title: "Tree-shaking & bundle size", from: ["tree-shaking"] },
  { anchor: "accessibility", title: "Accessible animated icons", from: ["accessibility"] },
  { anchor: "reduced-motion", title: "Reduced motion" },
  { anchor: "3d-overview", title: "3D icons" },
  { anchor: "3d-install", title: "Install the 3D set" },
  { anchor: "3d-usage", title: "Using 3D icons" },
  { anchor: "3d-props", title: "3D icon props" },
  { anchor: "3d-export", title: "Export 3D icons as PNG and GLB" },
  { anchor: "web-install", title: "Animated icons for Vue, Svelte, Angular and HTML" },
  { anchor: "web-usage", title: "Using the <moticon-icon> element" },
  { anchor: "web-attributes", title: "<moticon-icon> attributes" },
  { anchor: "web-frameworks", title: "moticon in Vue, Svelte and Angular" },
  { anchor: "lottie-overview", title: "Lottie icons for mobile apps" },
  { anchor: "lottie-markers", title: "Lottie markers and color" },
  { anchor: "lottie-android", title: "Lottie icons on Android" },
  { anchor: "lottie-ios", title: "Lottie icons on iOS" },
  { anchor: "lottie-flutter", title: "Lottie icons in Flutter" },
  { anchor: "lottie-react-native", title: "Lottie icons in React Native" },
  { anchor: "lottie-web", title: "Lottie icons on the web" },
];

/** Old per-page docs URLs and the section each one now redirects to. */
export const DOC_REDIRECTS = DOC_SECTIONS.flatMap((section) =>
  (section.from ?? []).map((slug) => ({ slug, anchor: section.anchor }))
);
