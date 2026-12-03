/**
 * A moticon icon (its SVG nodes + motion parts) -> a Lottie animation.
 *
 * Mirrors packages/moticon/src/core/createIcon.tsx:
 *   - parts that move transforms become nested shape groups, built in the same
 *     order createIcon nests its <g> elements, each pivoting on the part's origin
 *   - parts that change a shape itself (pathLength, width, cx) act on that
 *     node: pathLength becomes a trim path, geometry changes become path keys
 *   - timing: duration, delay, stagger, times, per-segment ease and per-value
 *     overrides, with the same defaults (0.7 s, soft in-out curve)
 *   - "hold" icons get two segments, marked "in" (bounce into the pose) and
 *     "out" (settle back), using createIcon's pose curves
 *
 * Exact keyframes with bezier easing are written wherever one value drives a
 * property. When two values with different timing drive one property (x and y
 * into a position, scale and scaleY into a scale), that property is baked at
 * the frame rate instead, so the result still matches frame for frame.
 */
import { nodeContours } from "./geometry.mjs";

export const FPS = 60;
const SIZE = 24;
const SOFT = [0.45, 0, 0.25, 1];
const POSE_IN = { duration: 0.35, ease: [0.42, 1.67, 0.21, 0.9] };
const POSE_OUT = { duration: 0.35, ease: [0.27, 1.06, 0.18, 1] };
const DEFAULT_DURATION = 0.7;
const NAMED = {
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
const REST = { x: 0, y: 0, rotate: 0, skewX: 0, skewY: 0, scale: 1, scaleX: 1, scaleY: 1, opacity: 1, pathLength: 1 };
const SHAPE_KEYS = new Set(["pathLength", "pathOffset", "pathSpacing", "d", "cx", "cy", "r", "rx", "ry", "x1", "x2", "y1", "y2", "width", "height", "points"]);
const TRANSFORM_KEYS = ["x", "y", "rotate", "scale", "scaleX", "scaleY", "skewX", "skewY", "opacity"];

const num = (v) => (typeof v === "number" ? v : Number(v));
const r4 = (v) => Math.round(v * 10000) / 10000;
const toFrame = (seconds) => r4(seconds * FPS);
/**
 * Frame 0 shows the icon at rest, the way it sits before anyone plays it, so a
 * player that shows the first frame shows the icon. The motion starts a frame later.
 */
const LEAD = 1 / FPS;
/** A segment that holds its start value (Lottie `h: 1`). */
const HOLD = "hold";
const easeOf = (e) => (Array.isArray(e) ? e : NAMED[e] ?? SOFT);

/* ----------------------------------------------------------------------- */
/* timing                                                                  */
/* ----------------------------------------------------------------------- */

function bezierEase([x1, y1, x2, y2]) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t;
  const sy = (t) => ((ay * t + by) * t + cy) * t;
  const dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - x;
      const d = dx(t);
      if (Math.abs(err) < 1e-6 || Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    t = Math.min(1, Math.max(0, t));
    // Newton can stall on flat curves; fall back to bisection.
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

/**
 * A track: keyframes { t (seconds), v } and the ease of each segment.
 * Before the first key it holds the first value, after the last the last.
 */
function sample(track, t) {
  const k = track.keys;
  if (t <= k[0].t) return k[0].v;
  if (t >= k[k.length - 1].t) return k[k.length - 1].v;
  let i = 1;
  while (k[i].t <= t) i++;
  const a = k[i - 1];
  const b = k[i];
  if (track.eases[i - 1] === HOLD) return a.v;
  const u = (t - a.t) / (b.t - a.t || 1);
  return a.v + (b.v - a.v) * bezierEase(track.eases[i - 1])(u);
}

function restValue(key, part, node) {
  if (part.from && key in part.from) return num(part.from[key]);
  if (key in REST) return REST[key];
  if (node && node[1][key] !== undefined) return num(node[1][key]);
  const v = part.to[key];
  return num(Array.isArray(v) ? v[0] : v);
}

/** The keyframes one value of one part plays, for the node at `order` in a stagger. */
function partTrack(part, key, mode, node, order) {
  const delay = LEAD + (part.delay ?? 0) + (part.stagger ?? 0) * order;
  const raw = part.to[key];
  const keyframed = mode === "once" || part.duration !== undefined || Object.values(part.to).some((v) => Array.isArray(v));
  // createIcon gives a value with its own settings a keyframed transition even in a pose.
  const override = part.values?.[key];
  if (!keyframed && !override) {
    return {
      keys: [
        { t: delay, v: restValue(key, part, node) },
        { t: delay + POSE_IN.duration, v: num(raw) },
      ],
      eases: [POSE_IN.ease],
    };
  }
  const values = (Array.isArray(raw) ? raw : [restValue(key, part, node), raw]).map(num);
  const duration = override?.duration ?? part.duration ?? DEFAULT_DURATION;
  const start = delay + (override?.delay ?? 0);
  const evenly = values.map((_, i) => (values.length > 1 ? i / (values.length - 1) : 0));
  // A value with its own settings only uses its own `times`, never the part's.
  const times = (override ? override.times : keyframed ? part.times : undefined) ?? evenly;
  const ease = override?.ease ?? part.ease ?? SOFT;
  const perSegment = Array.isArray(ease) && typeof ease[0] !== "number";
  return {
    keys: values.map((v, i) => ({ t: start + times[i] * duration, v })),
    eases: values.slice(1).map((_, i) => easeOf(perSegment ? ease[i] : ease)),
  };
}

/** A "hold" icon settles back: every value returns to rest together at `at`. */
function withSettle(track, rest, at) {
  const last = track.keys[track.keys.length - 1];
  const wait = at > last.t + 1e-9;
  const from = wait ? at : last.t;
  return {
    keys: [...track.keys, ...(wait ? [{ t: at, v: last.v }] : []), { t: from + POSE_OUT.duration, v: rest }],
    eases: [...track.eases, ...(wait ? [HOLD] : []), POSE_OUT.ease],
  };
}

const trackEnd = (track) => track.keys[track.keys.length - 1].t;

/* ----------------------------------------------------------------------- */
/* Lottie properties                                                       */
/* ----------------------------------------------------------------------- */

const still = (k) => ({ a: 0, k });

/** One track mapped linearly into a property (scalar or vector) -> exact Lottie keys. */
function exactProperty(track, map) {
  const k = track.keys.map((key, i) => {
    const value = map(key.v);
    const frame = { t: toFrame(key.t), s: Array.isArray(value) ? value.map(r4) : [r4(value)] };
    if (i < track.keys.length - 1 && track.eases[i] === HOLD) frame.h = 1;
    else if (i < track.keys.length - 1) {
      const [x1, y1, x2, y2] = track.eases[i];
      const dims = frame.s.length;
      frame.o = { x: Array(dims).fill(x1), y: Array(dims).fill(y1) };
      frame.i = { x: Array(dims).fill(x2), y: Array(dims).fill(y2) };
    }
    return frame;
  });
  // Lottie needs strictly increasing times: drop a key that lands on its neighbour.
  const deduped = k.filter((f, i) => i === 0 || f.t > k[i - 1].t);
  return deduped.length > 1 ? { a: 1, k: deduped } : still(deduped[0].s.length === 1 ? deduped[0].s[0] : deduped[0].s);
}

/** Several tracks with their own timing -> one property baked every frame. */
function bakedProperty(tracks, compute) {
  const list = Object.values(tracks).filter(Boolean);
  const from = Math.min(...list.map((t) => t.keys[0].t));
  const to = Math.max(...list.map(trackEnd));
  const first = Math.floor(from * FPS);
  const last = Math.ceil(to * FPS);
  const k = [];
  for (let f = first; f <= last; f++) {
    const t = f / FPS;
    const values = {};
    for (const [name, track] of Object.entries(tracks)) values[name] = track ? sample(track, t) : undefined;
    const value = compute(values);
    const frame = { t: f, s: Array.isArray(value) ? value.map(r4) : [r4(value)] };
    if (f < last) {
      const dims = frame.s.length;
      frame.o = { x: Array(dims).fill(0), y: Array(dims).fill(0) };
      frame.i = { x: Array(dims).fill(1), y: Array(dims).fill(1) };
    }
    k.push(frame);
  }
  return { a: 1, k };
}

const sameTiming = (a, b) =>
  a.keys.length === b.keys.length &&
  a.keys.every((k, i) => Math.abs(k.t - b.keys[i].t) < 1e-9) &&
  a.eases.every((e, i) => JSON.stringify(e) === JSON.stringify(b.eases[i]));

/**
 * A property fed by several named tracks. One track (or tracks sharing exact
 * timing) gives exact keyframes; otherwise it is baked per frame.
 */
function combinedProperty(tracks, rest, compute) {
  const active = Object.entries(tracks).filter(([, t]) => t);
  if (active.length === 0) return still(compute(rest));
  if (active.length === 1) {
    const [name, track] = active[0];
    return exactProperty(track, (v) => compute({ ...rest, [name]: v }));
  }
  const [, lead] = active[0];
  if (active.every(([, t]) => sameTiming(t, lead))) {
    const merged = {
      keys: lead.keys.map((key, i) => ({ t: key.t, values: Object.fromEntries(active.map(([n, t]) => [n, t.keys[i].v])) })),
      eases: lead.eases,
    };
    return exactProperty({ keys: merged.keys.map((k) => ({ t: k.t, v: k.values })), eases: merged.eases }, (values) =>
      compute({ ...rest, ...values })
    );
  }
  return bakedProperty(tracks, (values) => compute({ ...rest, ...Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined)) }));
}

/** Shape-group transform for a part's tracks around its origin. */
function groupTransform(origin, tracks) {
  const [ox, oy] = origin;
  const rest = { x: 0, y: 0, rotate: 0, scale: 1, scaleX: 1, scaleY: 1, skewX: 0, skewY: 0, opacity: 1 };
  const skewTracks = { skewX: tracks.skewX, skewY: tracks.skewY };
  return {
    ty: "tr",
    a: still([ox, oy]),
    p: combinedProperty({ x: tracks.x, y: tracks.y }, rest, (v) => [ox + v.x, oy + v.y]),
    s: combinedProperty({ scale: tracks.scale, scaleX: tracks.scaleX, scaleY: tracks.scaleY }, rest, (v) => [
      100 * v.scale * v.scaleX,
      100 * v.scale * v.scaleY,
    ]),
    r: combinedProperty({ rotate: tracks.rotate }, rest, (v) => v.rotate),
    o: combinedProperty({ opacity: tracks.opacity }, rest, (v) => 100 * v.opacity),
    // CSS skewX(θ) shears along x; skewY(θ) along y (Lottie: skew -θ about a 0° or 90° axis).
    sk: combinedProperty(skewTracks, rest, (v) => (v.skewY ? v.skewY : -v.skewX)),
    sa: still(tracks.skewY ? 90 : 0),
    nm: "Transform",
  };
}

/**
 * Wraps shape items in a group moved by `tracks`. CSS applies skew, then
 * rotate, then scale; a Lottie transform scales before it skews and rotates.
 * When those mix, each gets its own nested group so the order matches.
 */
function wrap(items, origin, tracks, nm) {
  const has = (keys) => keys.some((k) => tracks[k]);
  const scaling = has(["scale", "scaleX", "scaleY"]);
  const rotating = has(["rotate"]);
  const skewing = has(["skewX", "skewY"]);
  if ([scaling, rotating, skewing].filter(Boolean).length < 2) {
    return { ty: "gr", it: [...items, Object.keys(tracks).length ? groupTransform(origin, tracks) : IDENTITY], nm };
  }
  const only = (keys) => Object.fromEntries(keys.filter((k) => tracks[k]).map((k) => [k, tracks[k]]));
  let inner = { ty: "gr", it: [...items, groupTransform(origin, only(["skewX", "skewY"]))], nm: `${nm} skew` };
  inner = { ty: "gr", it: [inner, groupTransform(origin, only(["rotate"]))], nm: `${nm} rotate` };
  return { ty: "gr", it: [inner, groupTransform(origin, only(["x", "y", "scale", "scaleX", "scaleY", "opacity"]))], nm };
}

const IDENTITY = {
  ty: "tr",
  a: still([0, 0]),
  p: still([0, 0]),
  s: still([100, 100]),
  r: still(0),
  o: still(100),
  sk: still(0),
  sa: still(0),
  nm: "Transform",
};

/* ----------------------------------------------------------------------- */
/* building                                                                */
/* ----------------------------------------------------------------------- */

const isShapePart = (part) => Object.keys(part.to).some((k) => SHAPE_KEYS.has(k));
const covers = (part, i) => part.nodes === "all" || part.nodes.includes(i);

/**
 * Converts one icon. `icon` is a component from @moticon/react (it carries
 * `.nodes` and `.motion`); `name` is its export name.
 */
export function iconToLottie(name, icon, { color = [0, 0, 0, 1], strokeWidth = 2 } = {}) {
  const { nodes, motion } = icon;
  const mode = motion.mode;
  const groupParts = motion.parts.filter((p) => !isShapePart(p));
  const shapeParts = motion.parts.filter(isShapePart);

  // Collect every track first: the "hold" settle starts when all of them are in.
  const pending = [];
  const track = (part, key, node, order) => {
    const t = partTrack(part, key, mode, node, order);
    const entry = { t, rest: restValue(key, part, node) };
    pending.push(entry);
    return entry;
  };

  const plan = (indices, parts) => {
    const out = [];
    const used = new Set();
    for (const i of indices) {
      if (used.has(i)) continue;
      const part = parts.find((p) => covers(p, i));
      if (!part) {
        used.add(i);
        out.push({ kind: "node", i });
        continue;
      }
      const members = indices.filter((j) => covers(part, j));
      members.forEach((j) => used.add(j));
      const single = members.length === 1 ? nodes[members[0]] : undefined;
      const tracks = {};
      for (const key of Object.keys(part.to)) if (TRANSFORM_KEYS.includes(key)) tracks[key] = track(part, key, single, 0);
      out.push({ kind: "group", origin: part.origin ?? [12, 12], tracks, children: plan(members, parts.filter((p) => p !== part)) });
    }
    return out;
  };
  const tree = plan(
    nodes.map((_, i) => i),
    groupParts
  );

  // Shape parts act on their node directly.
  const nodePlans = nodes.map((node, i) => {
    const part = shapeParts.find((p) => covers(p, i));
    if (!part) return null;
    const order = part.nodes === "all" ? i : part.nodes.indexOf(i);
    const tracks = {};
    for (const key of Object.keys(part.to)) tracks[key] = track(part, key, node, order);
    return { part, tracks };
  });

  let inEnd = Math.max(0, ...pending.map((p) => trackEnd(p.t)));
  if (mode === "hold") {
    // The way back starts on a whole frame, where the "out" marker begins.
    inEnd = Math.ceil(inEnd * FPS - 1e-6) / FPS;
    for (const p of pending) p.t = withSettle(p.t, p.rest, inEnd);
  }
  // Frame 0: every value at rest.
  for (const p of pending) {
    const first = p.t.keys[0];
    // From frame 1 a delayed value already shows its first keyframe, as in createIcon.
    const waiting = first.t > LEAD + 1e-9 ? [{ t: LEAD, v: first.v }] : [];
    p.t = { keys: [{ t: 0, v: p.rest }, ...waiting, ...p.t.keys], eases: [HOLD, ...waiting.map(() => HOLD), ...p.t.eases] };
  }
  const total = Math.max(inEnd, ...pending.map((p) => trackEnd(p.t)));
  // `op` is exclusive: one frame past the last key, so the final pose is shown.
  const op = Math.max(1, Math.ceil(total * FPS - 1e-6)) + 1;

  const colorProp = { a: 0, k: color, sid: "color" };

  const nodeGroup = (i) => {
    const [tag, attrs] = nodes[i];
    const np = nodePlans[i];
    const items = [];
    const shapeTracks = np?.tracks ?? {};

    // Geometry: animated when a shape value (width, cx) changes the outline.
    // (`cx` on a circle is a move, handled by the transform below.)
    const geometryKeys = Object.keys(shapeTracks).filter(
      (k) => SHAPE_KEYS.has(k) && k !== "pathLength" && k !== "pathOffset" && !(k === "cx" && tag !== "rect")
    );
    const contoursAt = (overrides) => nodeContours(tag, { ...attrs, ...overrides });
    const restContours = contoursAt({});
    if (geometryKeys.length === 0) {
      restContours.forEach((ks, c) => items.push({ ty: "sh", ks: still(ks), nm: `Path ${c + 1}` }));
    } else {
      const lead = shapeTracks[geometryKeys[0]].t;
      restContours.forEach((_, c) => {
        const keys = lead.keys.map((key, k) => {
          const overrides = Object.fromEntries(geometryKeys.map((g) => [g, sample(shapeTracks[g].t, key.t)]));
          const frame = { t: toFrame(key.t), s: [contoursAt(overrides)[c]] };
          if (k < lead.keys.length - 1 && lead.eases[k] === HOLD) frame.h = 1;
          else if (k < lead.keys.length - 1) {
            const [x1, y1, x2, y2] = lead.eases[k];
            frame.o = { x: [x1], y: [y1] };
            frame.i = { x: [x2], y: [y2] };
          }
          return frame;
        });
        const increasing = keys.filter((f, k) => k === 0 || f.t > keys[k - 1].t);
        items.push({ ty: "sh", ks: { a: 1, k: increasing }, nm: `Path ${c + 1}` });
      });
    }

    if (shapeTracks.pathLength) {
      items.push({
        ty: "tm",
        s: still(0),
        e: exactProperty(shapeTracks.pathLength.t, (v) => 100 * Math.min(1, Math.max(0, v))),
        o: still(0),
        // SVG draws a multi-part path one subpath after another.
        m: restContours.length > 1 ? 2 : 1,
        nm: "Draw",
      });
    }

    // Lottie paints earlier items on top: the stroke goes above the fill, as in SVG.
    const filled = attrs.fill !== undefined && attrs.fill !== "none";
    const stroked = attrs.stroke !== "none";
    if (stroked) items.push({ ty: "st", c: colorProp, o: still(100), w: still(strokeWidth), lc: 2, lj: 2, ml: 4, nm: "Stroke" });
    if (filled) items.push({ ty: "fl", c: colorProp, o: still(100), r: 1, nm: "Fill" });

    const transformTracks = Object.fromEntries(
      Object.entries(shapeTracks)
        .filter(([k]) => TRANSFORM_KEYS.includes(k))
        .map(([k, v]) => [k, v.t])
    );
    // `cx` on a circle moves it: shift the group rather than reshape it.
    if (shapeTracks.cx && tag !== "rect") {
      const rest = shapeTracks.cx.rest;
      transformTracks.x = { keys: shapeTracks.cx.t.keys.map((k) => ({ t: k.t, v: k.v - rest })), eases: shapeTracks.cx.t.eases };
    }
    return wrap(items, np?.part.origin ?? [12, 12], transformTracks, `${tag} ${i + 1}`);
  };

  const render = (entries) => {
    // SVG paints later nodes on top; Lottie paints earlier items on top.
    const items = entries
      .map((entry) =>
        entry.kind === "node"
          ? nodeGroup(entry.i)
          : wrap(
              render(entry.children),
              entry.origin,
              Object.fromEntries(Object.entries(entry.tracks).map(([k, v]) => [k, v.t])),
              "Part"
            )
      )
      .reverse();
    return items;
  };

  const shapes = render(tree);
  const layer = {
    ddd: 0,
    ind: 1,
    ty: 4,
    nm: name,
    sr: 1,
    ks: { o: still(100), r: still(0), p: still([0, 0, 0]), a: still([0, 0, 0]), s: still([100, 100, 100]) },
    ao: 0,
    shapes,
    ip: 0,
    op,
    st: 0,
    bm: 0,
  };

  const inFrames = Math.ceil(inEnd * FPS - 1e-6);
  const markers =
    mode === "hold"
      ? [
          { cm: "in", tm: 0, dr: inFrames },
          { cm: "out", tm: inFrames, dr: op - inFrames },
        ]
      : [{ cm: "play", tm: 0, dr: op }];

  return {
    v: "5.12.0",
    fr: FPS,
    ip: 0,
    op,
    w: SIZE,
    h: SIZE,
    nm: name,
    ddd: 0,
    assets: [],
    layers: [layer],
    markers,
    slots: { color: { p: { a: 0, k: color } } },
    meta: { g: "moticon (@moticon/lottie)" },
  };
}
