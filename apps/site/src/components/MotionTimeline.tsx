"use client";

import type { IconMotion, IconPart } from "@moticon/react";

function partEnd(part: IconPart) {
  const count = part.nodes === "all" ? 1 : part.nodes.length;
  return (part.delay ?? 0) + (part.stagger ?? 0) * (count - 1) + (part.duration ?? 0.35);
}

function partLabel(part: IconPart) {
  if (part.nodes === "all") return "Whole icon";
  if (part.nodes.length === 1) return `Shape ${part.nodes[0] + 1}`;
  return `Shapes ${part.nodes.map((n) => n + 1).join(", ")}`;
}

const VERBS: Record<string, string> = {
  rotate: "turns",
  x: "slides",
  y: "lifts",
  scale: "scales",
  scaleX: "stretches",
  scaleY: "squashes",
  opacity: "fades",
  pathLength: "draws",
  skewX: "leans",
  skewY: "waves",
  width: "fills",
  cx: "slides",
};

function describe(part: IconPart) {
  return [...new Set(Object.keys(part.to).map((key) => VERBS[key] ?? key))].join(" + ");
}

export function motionLength(motion: IconMotion) {
  return Math.max(...motion.parts.map(partEnd));
}

export function MotionTimeline({ motion, speed = 1 }: { motion: IconMotion; speed?: number }) {
  const end = motionLength(motion);
  const scale = Math.max(0.4, Math.ceil(end * 5) / 5);
  const step = scale <= 0.6 ? 0.1 : 0.2;
  const ticks: number[] = [];
  for (let t = 0; t <= scale + 1e-6; t += step) ticks.push(Math.round(t * 100) / 100);

  return (
    <div className="space-y-2">
      <div className="relative ml-[40%] h-4">
        {ticks.map((t) => (
          <span
            key={t}
            className="num absolute -translate-x-1/2 text-[10px] text-faint first:translate-x-0"
            style={{ left: `${(t / scale) * 100}%` }}
          >
            {t === 0 ? "0" : `${(t / speed).toFixed(1)}s`}
          </span>
        ))}
      </div>
      {motion.parts.map((part, index) => {
        const start = (part.delay ?? 0) / scale;
        const width = (partEnd(part) - (part.delay ?? 0)) / scale;
        return (
          <div key={index} className="grid grid-cols-[40%_minmax(0,1fr)] items-center">
            <div className="min-w-0 pr-3">
              <p className="truncate text-xs text-foreground">{partLabel(part)}</p>
              <p className="truncate text-[11px] text-muted">{describe(part)}</p>
            </div>
            <div className="relative h-5 rounded-md bg-surface-raised">
              {ticks.map((t) => (
                <i key={t} className="absolute inset-y-0 w-px bg-border" style={{ left: `${(t / scale) * 100}%` }} />
              ))}
              <b
                className="absolute inset-y-1 rounded bg-accent"
                style={{ left: `${start * 100}%`, width: `${Math.max(width * 100, 2)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
