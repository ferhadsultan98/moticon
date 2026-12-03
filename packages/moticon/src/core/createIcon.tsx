"use client";

import { TRIGGER_SELECTOR } from "./trigger";
import {
  createElement,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type ComponentType,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import type {
  IconLevels,
  IconMotion,
  IconNode,
  IconPart,
  MoticonHandle,
  MoticonIconProps,
} from "./types";

/**
 * Pose changes use Material 3's "expressive fast spatial" spring, written as
 * the curve Material publishes for the web: it overshoots and settles.
 */
const POSE_IN = { duration: 0.35, ease: [0.42, 1.67, 0.21, 0.9] } as const;
/** Coming back to rest uses "standard fast spatial": almost no bounce. */
const POSE_OUT = { duration: 0.35, ease: [0.27, 1.06, 0.18, 1] } as const;
/** In-out curve for each segment of keyframed motion. */
const SOFT_EASE = [0.45, 0, 0.25, 1] as const;
const DEFAULT_DURATION = 0.7;
/** How long a tap keeps a `"hold"` icon in its pose on touch screens. */
const TAP_HOLD_SECONDS = 0.9;

const REST_DEFAULTS: Record<string, number> = {
  x: 0,
  y: 0,
  rotate: 0,
  skewX: 0,
  skewY: 0,
  pathOffset: 0,
  scale: 1,
  scaleX: 1,
  scaleY: 1,
  opacity: 1,
  pathLength: 1,
};

/** Values that live on the shape itself, so the shape has to be the motion element. */
const SHAPE_KEYS = new Set([
  "pathLength",
  "pathOffset",
  "pathSpacing",
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x1",
  "x2",
  "y1",
  "y2",
  "width",
  "height",
  "points",
]);



type AnyProps = Record<string, unknown>;
const M = motion as unknown as Record<string, ComponentType<AnyProps>>;

function pose(curve: typeof POSE_IN | typeof POSE_OUT, speed: number) {
  return { duration: curve.duration / speed, ease: curve.ease };
}

function firstValue(v: unknown) {
  return Array.isArray(v) ? v[0] : v;
}

function restValues(part: IconPart, node: IconNode | undefined) {
  const rest: AnyProps = {};
  for (const key of Object.keys(part.to)) {
    if (part.from && key in part.from) rest[key] = part.from[key];
    else if (key in REST_DEFAULTS) rest[key] = REST_DEFAULTS[key];
    else if (node && node[1][key] !== undefined) {
      const raw = node[1][key];
      const num = typeof raw === "number" ? raw : Number(raw);
      rest[key] = Number.isNaN(num) ? raw : num;
    } else rest[key] = firstValue(part.to[key]);
  }
  return rest;
}

function buildVariants(
  part: IconPart,
  mode: IconMotion["mode"],
  speed: number,
  node: IconNode | undefined,
  order: number
) {
  const delay = ((part.delay ?? 0) + (part.stagger ?? 0) * order) / speed;
  const keyframed =
    mode === "once" ||
    part.duration !== undefined ||
    Object.values(part.to).some((v) => Array.isArray(v));
  const ease = part.ease ?? SOFT_EASE;
  const transition: AnyProps = keyframed
    ? {
        duration: (part.duration ?? DEFAULT_DURATION) / speed,
        delay,
        ease,
        ...(part.times ? { times: part.times } : {}),
      }
    : { ...pose(POSE_IN, speed), delay };
  if (part.values) {
    for (const [key, v] of Object.entries(part.values)) {
      transition[key] = {
        duration: (v.duration ?? part.duration ?? DEFAULT_DURATION) / speed,
        delay: delay + (v.delay ?? 0) / speed,
        ease: v.ease ?? ease,
        ...(v.times ? { times: v.times } : {}),
      };
    }
  }
  return {
    rest: { ...restValues(part, node), transition: pose(POSE_OUT, speed) },
    play: { ...part.to, transition },
  };
}

function originStyle(part: IconPart) {
  const [ox, oy] = part.origin ?? [12, 12];
  return { originX: `${ox}px`, originY: `${oy}px`, transformBox: "view-box" };
}

function isShapePart(part: IconPart) {
  return Object.keys(part.to).some((k) => SHAPE_KEYS.has(k));
}

const LEVEL_DIM = 0.22;
const LEVEL_EASE = "cubic-bezier(0.42, 1.67, 0.21, 0.9)";

/** CSS variables that place an icon's level parts for a given value. */
function levelVars(levels: IconLevels, value: number, reduced: boolean): Record<string, string> {
  const v = Math.min(1, Math.max(0, value));
  const vars: Record<string, string> = { "--mi-level-dur": reduced ? "0ms" : "280ms" };
  if (levels.kind === "steps") {
    const n = levels.nodes.length;
    levels.nodes.forEach((_, k) => {
      vars[`--mi-level-${k}`] = String(v > k / n + 1e-6 ? 1 : LEVEL_DIM);
    });
  } else if (levels.kind === "fill") {
    vars["--mi-fill"] = String(v);
  } else {
    vars["--mi-turn"] = `${levels.from + (levels.to - levels.from) * v - levels.drawn}deg`;
  }
  return vars;
}

/** Wraps a level node so CSS variables on the svg can light, fill or turn it. */
function wrapLevel(levels: IconLevels | undefined, i: number, node: ReactNode): ReactNode {
  if (!levels) return node;
  if (levels.kind === "steps") {
    const k = levels.nodes.indexOf(i);
    if (k < 0) return node;
    return createElement(
      "g",
      { key: `l${i}`, style: { opacity: `var(--mi-level-${k}, 1)`, transition: "opacity var(--mi-level-dur, 280ms) ease" } },
      node
    );
  }
  if (levels.node !== i) return node;
  const [ox, oy] = levels.origin;
  const transform = levels.kind === "fill" ? "scaleX(var(--mi-fill, 1))" : "rotate(var(--mi-turn, 0deg))";
  return createElement(
    "g",
    {
      key: `l${i}`,
      style: {
        transform,
        transformOrigin: `${ox}px ${oy}px`,
        transformBox: "view-box",
        transition: `transform calc(var(--mi-level-dur, 280ms) * 1.5) ${LEVEL_EASE}`,
      },
    },
    node
  );
}

function renderTree(
  nodes: readonly IconNode[],
  spec: IconMotion,
  speed: number,
  levels?: IconLevels
): ReactNode[] {
  const all = nodes.map((_, i) => i);
  const covers = (part: IconPart, i: number) => part.nodes === "all" || part.nodes.includes(i);
  const groupParts = spec.parts.filter((p) => !isShapePart(p));
  const shapeParts = spec.parts.filter(isShapePart);

  const renderNode = (i: number): ReactNode => {
    const [tag, baseAttrs] = nodes[i];
    // A filling node is drawn at full size and scaled down to the value.
    const attrs = levels?.kind === "fill" && levels.node === i ? { ...baseAttrs, width: levels.max } : baseAttrs;
    const part = shapeParts.find((p) => covers(p, i));
    if (!part) return wrapLevel(levels, i, createElement(tag, { key: `n${i}`, ...attrs }));
    const order = part.nodes === "all" ? i : part.nodes.indexOf(i);
    return wrapLevel(
      levels,
      i,
      createElement(M[tag], {
        key: `n${i}`,
        ...attrs,
        style: originStyle(part),
        variants: buildVariants(part, spec.mode, speed, [tag, attrs], order),
      })
    );
  };

  const build = (indices: number[], parts: IconPart[]): ReactNode[] => {
    const out: ReactNode[] = [];
    const used = new Set<number>();
    for (const i of indices) {
      if (used.has(i)) continue;
      const part = parts.find((p) => covers(p, i));
      if (!part) {
        used.add(i);
        out.push(renderNode(i));
        continue;
      }
      const members = indices.filter((j) => covers(part, j));
      members.forEach((j) => used.add(j));
      const single = members.length === 1 ? nodes[members[0]] : undefined;
      out.push(
        createElement(
          M.g,
          {
            key: `g${spec.parts.indexOf(part)}-${i}`,
            style: originStyle(part),
            variants: buildVariants(part, spec.mode, speed, single, 0),
          },
          build(
            members,
            parts.filter((p) => p !== part)
          )
        )
      );
    }
    return out;
  };

  return build(all, groupParts);
}

/**
 * Builds a moticon icon component from its SVG nodes and its motion.
 */
export function createIcon(
  displayName: string,
  nodes: readonly IconNode[],
  spec: IconMotion,
  levels?: IconLevels
): MoticonIcon {
  const Icon = forwardRef<MoticonHandle, MoticonIconProps>(function MoticonIcon(
    {
      size = 24,
      color = "currentColor",
      strokeWidth = 2,
      trigger = spec.toggle ? "none" : "auto",
      animate: animateProp,
      force,
      loop = false,
      speed = 1,
      value,
      playOnView = false,
      style,
      children,
      ...rest
    },
    ref
  ) {
    // `force` is the name the 0.2 previews used for `animate`; both work.
    const animate = animateProp ?? force;
    const svgRef = useRef<SVGSVGElement>(null);
    const controls = useAnimationControls();
    const reduced = useReducedMotion();
    const rate = speed > 0 ? speed : 1;

    const sources = useRef(new Set<string>());
    const running = useRef(false);
    const alive = useRef(true);
    const settings = useRef({ loop, reduced, rate });
    settings.current = { loop, reduced, rate };

    useEffect(() => {
      alive.current = true;
      return () => {
        alive.current = false;
      };
    }, []);

    const active = () => sources.current.size > 0;

    const runOnce = useCallback(async () => {
      if (running.current) return;
      running.current = true;
      try {
        for (;;) {
          await controls.start("play");
          if (!alive.current) return;
          // Looping: every keyframe list starts from its first value again, so
          // the next round begins on the very next frame with no pause at rest.
          if (settings.current.loop && active()) continue;
          // Reset a frame later: a busy page can still flush the last frame
          // after the promise resolves, which would undo an immediate reset.
          await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
          if (!alive.current) return;
          controls.set("rest");
          break;
        }
      } catch {
        // The icon unmounted (or remounted) mid-play; there is nothing left to reset.
      } finally {
        running.current = false;
      }
    }, [controls]);

    const runHold = useCallback(async () => {
      if (!settings.current.loop) {
        controls.start("play");
        return;
      }
      if (running.current) return;
      running.current = true;
      try {
        while (active() && alive.current) {
          await controls.start("play");
          if (!active() || !alive.current) break;
          await controls.start("rest");
        }
      } catch {
        // The icon unmounted mid-loop.
      } finally {
        running.current = false;
        if (alive.current && !active()) {
          try {
            controls.start("rest");
          } catch {
            // Not mounted any more.
          }
        }
      }
    }, [controls]);

    const activate = useCallback(
      (source: string) => {
        const wasActive = active();
        sources.current.add(source);
        if (settings.current.reduced) return;
        if (spec.mode === "once") runOnce();
        else if (!wasActive) runHold();
      },
      [runOnce, runHold]
    );

    const deactivate = useCallback(
      (source: string) => {
        if (!sources.current.delete(source)) return;
        if (spec.mode === "hold" && !active() && !running.current) controls.start("rest");
      },
      [controls]
    );

    const tap = useCallback(() => {
      if (spec.mode === "once") {
        activate("tap");
        deactivate("tap");
        return;
      }
      activate("tap");
      window.setTimeout(() => deactivate("tap"), (TAP_HOLD_SECONDS * 1000) / settings.current.rate);
    }, [activate, deactivate]);

    useImperativeHandle(
      ref,
      () => ({
        start: () => activate("ref"),
        stop: () => deactivate("ref"),
        get element() {
          return svgRef.current;
        },
      }),
      [activate, deactivate]
    );

    useEffect(() => {
      if (animate) activate("prop");
      else deactivate("prop");
    }, [animate, activate, deactivate]);

    useEffect(() => {
      const svg = svgRef.current;
      const liveSources = sources.current;
      if (!svg || trigger === "none") return;
      const host =
        trigger === "auto"
          ? (svg.parentElement?.closest(TRIGGER_SELECTOR) as HTMLElement | null)
          : null;
      const outer: Element = host ?? svg;
      const cleanups: (() => void)[] = [];
      const on = <K extends keyof HTMLElementEventMap>(
        el: Element,
        type: K,
        fn: (e: HTMLElementEventMap[K]) => void
      ) => {
        el.addEventListener(type, fn as EventListener);
        cleanups.push(() => el.removeEventListener(type, fn as EventListener));
      };

      for (const el of host ? [host, svg] : [svg]) {
        const source = el === svg ? "pointer-icon" : "pointer-host";
        on(el, "pointerenter", (e) => {
          if (e.pointerType !== "touch") activate(source);
        });
        on(el, "pointerleave", (e) => {
          if (e.pointerType !== "touch") deactivate(source);
        });
      }
      on(outer, "pointerdown", (e) => {
        if (e.pointerType === "mouse") {
          if (spec.mode === "once" && !running.current) tap();
          return;
        }
        tap();
      });
      if (host) {
        on(host, "focusin", (e) => {
          let visible = true;
          try {
            visible = host.matches(":focus-visible") || (e.target as Element).matches(":focus-visible");
          } catch {
            visible = true;
          }
          if (visible) activate("focus");
        });
        on(host, "focusout", (e) => {
          if (!host.contains(e.relatedTarget as Node | null)) deactivate("focus");
        });
      }
      return () => {
        cleanups.forEach((fn) => fn());
        ["pointer-icon", "pointer-host", "focus"].forEach((s) => liveSources.delete(s));
      };
    }, [trigger, activate, deactivate, tap]);

    useEffect(() => {
      const svg = svgRef.current;
      if (!svg || !playOnView || typeof IntersectionObserver === "undefined") return;
      let played = false;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting || (played && playOnView !== "always")) return;
          played = true;
          activate("view");
          if (spec.mode === "once") deactivate("view");
          else window.setTimeout(() => deactivate("view"), 1100 / settings.current.rate);
          if (playOnView !== "always") observer.disconnect();
        },
        { threshold: 0.6 }
      );
      observer.observe(svg);
      return () => observer.disconnect();
    }, [playOnView, activate, deactivate]);

    const hasLevels = Boolean(levels) && value !== undefined;
    const tree = useMemo(() => renderTree(nodes, spec, rate, hasLevels ? levels : undefined), [rate, hasLevels]);
    const vars = hasLevels && levels ? levelVars(levels, value as number, Boolean(reduced)) : null;

    const labelled =
      rest["aria-label"] !== undefined ||
      rest["aria-labelledby"] !== undefined ||
      rest.role !== undefined;

    return (
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={labelled ? undefined : true}
        style={{ overflow: "visible", ...vars, ...style }}
        {...rest}
      >
        {children}
        <motion.g initial="rest" animate={controls}>
          {tree}
        </motion.g>
      </svg>
    );
  });
  Icon.displayName = displayName;
  return Object.assign(Icon, { nodes, motion: spec, levels });
}

/** An icon component, with its shapes and motion readable for docs and tooling. */
export type MoticonIcon = ForwardRefExoticComponent<MoticonIconProps & RefAttributes<MoticonHandle>> & {
  readonly nodes: readonly IconNode[];
  readonly motion: IconMotion;
  /** Present on icons that can show a `value`. */
  readonly levels?: IconLevels;
};
