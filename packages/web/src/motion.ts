/**
 * The motion of one icon, as Web Animations keyframes. It follows the same
 * rules as createIcon in @moticon/react, so an icon moves the same in both:
 * duration, delay, stagger, times, per-segment and per-value easing, and the
 * bouncy pose timing of "hold" icons.
 *
 * Each value becomes a track (times in ms, values, one easing per segment).
 * Values that land on one CSS property (x and y on `translate`) share exact
 * keyframes when their timing matches, and are sampled every frame otherwise.
 */
import type { Easing, IconNode, IconPart } from "./types.js";

export const POSE_IN = { duration: 350, ease: [0.42, 1.67, 0.21, 0.9] as const };
export const POSE_OUT = { duration: 350, ease: [0.27, 1.06, 0.18, 1] as const };
const SOFT = [0.45, 0, 0.25, 1] as const;
const DEFAULT_DURATION = 700;
const NAMED: Record<string, readonly number[]> = {
  linear: [0, 0, 1, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  circIn: [0.55, 0, 1, 0.45],
  circOut: [0, 0.55, 0.45, 1],
  circInOut: [0.85, 0, 0.15, 1],
  backIn: [0.31, 0.01, 0.66, -0.59],
  backOut: [0.33, 1.53, 0.69, 0.99],
  backInOut: [0.68, -0.6, 0.32, 1.6],
  anticipate: [0.38, -0.4, 0.88, 0.65],
};
const REST: Record<string, number> = { x: 0, y: 0, rotate: 0, skewX: 0, skewY: 0, scale: 1, scaleX: 1, scaleY: 1, opacity: 1, pathLength: 1 };

/** Values that live on the shape itself, so the shape is what moves. */
export const SHAPE_KEYS = new Set(["pathLength", "pathOffset", "pathSpacing", "d", "cx", "cy", "r", "rx", "ry", "x1", "x2", "y1", "y2", "width", "height", "points"]);
export const isShapePart = (part: IconPart) => Object.keys(part.to).some((k) => SHAPE_KEYS.has(k));

type Curve = readonly number[];
export interface Track {
  keys: { t: number; v: number }[];
  eases: Curve[];
}

const num = (v: unknown) => (typeof v === "number" ? v : Number(v));
const curveOf = (e: Easing | undefined): Curve => (Array.isArray(e) ? (e as Curve) : NAMED[e as string] ?? SOFT);
export const cssEase = (c: Curve) => (c[0] === 0 && c[1] === 0 && c[2] === 1 && c[3] === 1 ? "linear" : `cubic-bezier(${c.join(", ")})`);

export function restValue(key: string, part: IconPart, node: IconNode | undefined) {
  if (part.from && key in part.from) return num(part.from[key]);
  if (key in REST) return REST[key];
  if (node && node[1][key] !== undefined) return num(node[1][key]);
  const v = part.to[key];
  return num(Array.isArray(v) ? v[0] : v);
}

/** The keyframes one value of one part plays when the icon is activated. */
export function partTrack(part: IconPart, key: string, mode: "once" | "hold", node: IconNode | undefined, order: number, speed: number): Track {
  const delay = (((part.delay ?? 0) + (part.stagger ?? 0) * order) * 1000) / speed;
  const raw = part.to[key];
  const keyframed = mode === "once" || part.duration !== undefined || Object.values(part.to).some((v) => Array.isArray(v));
  const override = part.values?.[key];
  if (!keyframed && !override) {
    return {
      keys: [
        { t: delay, v: restValue(key, part, node) },
        { t: delay + POSE_IN.duration / speed, v: num(raw) },
      ],
      eases: [POSE_IN.ease],
    };
  }
  const values = (Array.isArray(raw) ? raw : [restValue(key, part, node), raw]).map(num);
  const duration = ((override?.duration ?? part.duration ?? DEFAULT_DURATION / 1000) * 1000) / speed;
  const start = delay + ((override?.delay ?? 0) * 1000) / speed;
  const evenly = values.map((_, i) => (values.length > 1 ? i / (values.length - 1) : 0));
  const times = (override ? override.times : keyframed ? part.times : undefined) ?? evenly;
  const ease = override?.ease ?? part.ease ?? (SOFT as unknown as Easing);
  const perSegment = Array.isArray(ease) && typeof ease[0] !== "number";
  return {
    keys: values.map((v, i) => ({ t: start + times[i] * duration, v })),
    eases: values.slice(1).map((_, i) => curveOf(perSegment ? (ease as readonly Easing[])[i] : (ease as Easing))),
  };
}

/* ------------------------------------------------------------------------- */
/* sampling                                                                  */
/* ------------------------------------------------------------------------- */

function bezier([x1, y1, x2, y2]: Curve) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - x;
      const d = dx(t);
      if (Math.abs(err) < 1e-6 || Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    t = Math.min(1, Math.max(0, t));
    if (Math.abs(sx(t) - x) > 1e-4) {
      let lo = 0, hi = 1;
      for (let i = 0; i < 40; i++) {
        t = (lo + hi) / 2;
        if (sx(t) < x) lo = t;
        else hi = t;
      }
    }
    return sy(t);
  };
}

export function sample(track: Track, t: number) {
  const k = track.keys;
  if (t <= k[0].t) return k[0].v;
  if (t >= k[k.length - 1].t) return k[k.length - 1].v;
  let i = 1;
  while (k[i].t <= t) i++;
  const a = k[i - 1];
  const b = k[i];
  return a.v + (b.v - a.v) * bezier(track.eases[i - 1])((t - a.t) / (b.t - a.t || 1));
}

const sameTiming = (a: Track, b: Track) =>
  a.keys.length === b.keys.length &&
  a.keys.every((k, i) => Math.abs(k.t - b.keys[i].t) < 1e-6) &&
  a.eases.every((e, i) => e.join() === b.eases[i].join());

export interface PropertyAnimation {
  keyframes: Keyframe[];
  options: KeyframeAnimationOptions;
}

/**
 * One CSS property fed by several named tracks: `format` turns their values
 * into the property's text. Exact keyframes when the tracks share timing,
 * otherwise sampled at 60 fps.
 */
export function propertyAnimation(
  property: string,
  tracks: Record<string, Track | undefined>,
  rest: Record<string, number>,
  format: (v: Record<string, number>) => string
): PropertyAnimation | null {
  const active = Object.entries(tracks).filter((e): e is [string, Track] => Boolean(e[1]));
  if (!active.length) return null;
  const [, lead] = active[0];
  const valueAt = (i: number) => format({ ...rest, ...Object.fromEntries(active.map(([n, t]) => [n, t.keys[i].v])) });

  if (active.every(([, t]) => sameTiming(t, lead))) {
    const start = lead.keys[0].t;
    const end = lead.keys[lead.keys.length - 1].t;
    const span = end - start || 1;
    return {
      keyframes: lead.keys.map((k, i) => ({
        [property]: valueAt(i),
        offset: (k.t - start) / span,
        ...(i < lead.eases.length ? { easing: cssEase(lead.eases[i]) } : {}),
      })),
      options: { delay: start, duration: span, fill: "both", easing: "linear" },
    };
  }

  const start = Math.min(...active.map(([, t]) => t.keys[0].t));
  const end = Math.max(...active.map(([, t]) => t.keys[t.keys.length - 1].t));
  const span = end - start || 1;
  const steps = Math.max(1, Math.ceil(span / (1000 / 60)));
  const keyframes: Keyframe[] = [];
  for (let s = 0; s <= steps; s++) {
    const t = start + (span * s) / steps;
    keyframes.push({ [property]: format({ ...rest, ...Object.fromEntries(active.map(([n, tr]) => [n, sample(tr, t)])) }), offset: s / steps });
  }
  return { keyframes, options: { delay: start, duration: span, fill: "both", easing: "linear" } };
}
