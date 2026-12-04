"use client";

import type { CSSProperties, ReactNode } from "react";
import { Check, Plus } from "@moticon/react";

/**
 * The icon page's editor settings: a background shape, padding, a turn and a
 * small badge. They render around the live icon and come out as plain JSX
 * in the copied code, so nothing has to be downloaded.
 */
export interface FrameSettings {
  shape: "none" | "circle" | "rounded" | "square";
  background: string;
  /** Space around the icon, in the icon's own 24-unit grid. */
  padding: number;
  rotate: 0 | 90 | 180 | 270;
  badge: "none" | "dot" | "count" | "plus" | "check";
  badgeColor: string;
}

export const DEFAULT_FRAME: FrameSettings = {
  shape: "none",
  background: "#e8f5ee",
  padding: 6,
  rotate: 0,
  badge: "none",
  badgeColor: "#ef4444",
};

export const isPlainFrame = (f: FrameSettings) => f.shape === "none" && f.rotate === 0 && f.badge === "none";

const radius = (shape: FrameSettings["shape"], box: number) =>
  shape === "circle" ? "50%" : shape === "rounded" ? `${Math.round(box * 0.28)}px` : shape === "square" ? `${Math.round(box * 0.08)}px` : undefined;

function layout(f: FrameSettings, size: number) {
  const pad = f.shape === "none" ? 0 : Math.round((size * f.padding) / 24);
  const box = size + pad * 2;
  const badge = Math.max(8, Math.round(box * (f.badge === "dot" ? 0.26 : 0.4)));
  return { pad, box, badge };
}

const wrapStyle = (f: FrameSettings, size: number): CSSProperties => {
  const { pad, box } = layout(f, size);
  return {
    position: "relative",
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: box,
    height: box,
    ...(f.shape !== "none" ? { padding: pad, background: f.background, borderRadius: radius(f.shape, box) } : {}),
  };
};

const badgeStyle = (f: FrameSettings, size: number): CSSProperties => {
  const { badge } = layout(f, size);
  return {
    position: "absolute",
    top: f.badge === "dot" ? 0 : -badge * 0.25,
    right: f.badge === "dot" ? 0 : -badge * 0.25,
    width: badge,
    height: badge,
    borderRadius: "50%",
    background: f.badgeColor,
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: Math.round(badge * 0.6),
    fontWeight: 700,
    lineHeight: 1,
    boxShadow: "0 0 0 2px var(--background, #fff)",
  };
};

export function IconFrame({ settings: f, size, children }: { settings: FrameSettings; size: number; children: ReactNode }) {
  if (isPlainFrame(f)) return <>{children}</>;
  const { badge } = layout(f, size);
  return (
    <span style={wrapStyle(f, size)}>
      <span style={{ display: "inline-flex", rotate: f.rotate ? `${f.rotate}deg` : undefined }}>{children}</span>
      {f.badge !== "none" && (
        <span style={badgeStyle(f, size)} aria-hidden="true">
          {f.badge === "count" && "3"}
          {f.badge === "plus" && <Plus size={badge * 0.7} strokeWidth={3} trigger="none" />}
          {f.badge === "check" && <Check size={badge * 0.7} strokeWidth={3} trigger="none" />}
        </span>
      )}
    </span>
  );
}

const css = (style: CSSProperties) =>
  `{{ ${Object.entries(style)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${typeof v === "number" ? v : JSON.stringify(v)}`)
    .join(", ")} }}`;

/** The same frame as JSX for the copied code. `icon` is the icon's own JSX. */
export function frameCode(f: FrameSettings, size: number, icon: string) {
  if (isPlainFrame(f)) return icon;
  const { badge } = layout(f, size);
  const lines = [`<span style=${css(wrapStyle(f, size))}>`];
  lines.push(f.rotate ? `  <span style={{ display: "inline-flex", rotate: "${f.rotate}deg" }}>${icon}</span>` : `  ${icon}`);
  if (f.badge !== "none") {
    const inner =
      f.badge === "count"
        ? "3"
        : f.badge === "plus"
          ? `<Plus size={${Math.round(badge * 0.7)}} strokeWidth={3} trigger="none" />`
          : f.badge === "check"
            ? `<Check size={${Math.round(badge * 0.7)}} strokeWidth={3} trigger="none" />`
            : "";
    const style = css({ ...badgeStyle(f, size), boxShadow: "0 0 0 2px #fff" });
    lines.push(inner ? `  <span style=${style}>${inner}</span>` : `  <span style=${style} />`);
  }
  lines.push("</span>");
  return lines.join("\n");
}

/** Extra icons the badge uses, for the copied import line. */
export const frameImports = (f: FrameSettings) => (f.badge === "plus" ? ["Plus"] : f.badge === "check" ? ["Check"] : []);
