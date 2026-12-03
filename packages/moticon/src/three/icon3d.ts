// A 3D version of one moticon icon: the same shapes as tubes, the same
// motion parts mapped onto pivot groups, plus a turn in depth.
import * as THREE from "three";
import type { IconMotion, IconNode, IconPart } from "../core/types";
import { iconGeometry, toScene } from "./geometry";

type Easing = string | readonly number[];

const SOFT: readonly number[] = [0.45, 0, 0.25, 1];
const POSE_IN = { duration: 0.35, ease: [0.42, 1.67, 0.21, 0.9] as const };
const POSE_OUT = { duration: 0.35, ease: [0.27, 1.06, 0.18, 1] as const };
const NAMED: Record<string, readonly number[]> = {
  linear: [0, 0, 1, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
};
const SHAPE_KEYS = new Set(["pathLength", "pathOffset", "width", "cx", "cy", "r", "x1", "x2", "y1", "y2", "height"]);
const REST: Record<string, number> = { x: 0, y: 0, rotate: 0, skewX: 0, skewY: 0, scale: 1, scaleX: 1, scaleY: 1, opacity: 1, pathLength: 1 };

function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sx(t) - x;
      const d = dx(t);
      if (Math.abs(err) < 1e-4 || Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    t = Math.min(1, Math.max(0, t));
    return sy(t);
  };
}

const easeCache = new Map<string, (x: number) => number>();
function easing(e: Easing | undefined) {
  const arr = (typeof e === "string" ? NAMED[e] : e) ?? SOFT;
  const key = arr.join(",");
  let fn = easeCache.get(key);
  if (!fn) {
    fn = bezier(arr[0], arr[1], arr[2], arr[3]);
    easeCache.set(key, fn);
  }
  return fn;
}

function sampleKeys(keys: number[], times: readonly number[] | undefined, ease: Easing | readonly Easing[] | undefined, u: number) {
  if (keys.length === 1) return keys[0];
  const ts = times ?? keys.map((_, i) => i / (keys.length - 1));
  if (u <= ts[0]) return keys[0];
  if (u >= ts[ts.length - 1]) return keys[keys.length - 1];
  let i = 1;
  while (ts[i] < u) i++;
  const local = (u - ts[i - 1]) / (ts[i] - ts[i - 1] || 1);
  const segEase = Array.isArray(ease) && typeof ease[0] !== "number" ? (ease as Easing[])[i - 1] : (ease as Easing | undefined);
  return keys[i - 1] + (keys[i] - keys[i - 1]) * easing(segEase)(local);
}

/** One animated value: what it drives, its rest value and how it moves. */
interface Channel {
  key: string;
  rest: number;
  current: number;
  apply: (v: number) => void;
  // once mode
  keys?: number[];
  times?: readonly number[];
  ease?: Easing | readonly Easing[];
  delay: number;
  duration: number;
  // hold mode
  target?: number;
  from?: number;
  poseStart?: number;
  posing?: "in" | "out";
}

function numeric(v: unknown) {
  return typeof v === "number" ? v : Number(v);
}

export interface Icon3DOptions {
  color: string;
  accent: string;
}

function makeMaterial(color: string) {
  // A soft, satin clearcoat. A mirror-sharp coat reflected the room's edges as
  // thin bright and dark lines along every tube's outline.
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.35 });
}

/**
 * Shapes are shared by every copy of an icon, so a partly drawn line keeps its
 * own draw range on the mesh and applies it only while that mesh renders.
 */
function ownDrawRange(mesh: THREE.Mesh) {
  mesh.userData.drawCount = Infinity;
  mesh.onBeforeRender = (_r, _s, _c, geometry) => geometry.setDrawRange(0, mesh.userData.drawCount as number);
  mesh.onAfterRender = (_r, _s, _c, geometry) => geometry.setDrawRange(0, Infinity);
  return mesh;
}

export class Icon3D {
  root = new THREE.Group();
  spin = new THREE.Group();
  channels: Channel[] = [];
  mode: IconMotion["mode"];
  total: number;
  playStart: number | null = null;
  active = false;
  materials: THREE.MeshPhysicalMaterial[] = [];
  private accentMaterial: THREE.MeshPhysicalMaterial;
  private mainMaterial: THREE.MeshPhysicalMaterial;

  constructor(nodes: readonly IconNode[], motion: IconMotion, options: Icon3DOptions) {
    this.mode = motion.mode;
    this.mainMaterial = makeMaterial(options.color);
    this.accentMaterial = makeMaterial(options.accent);
    this.root.add(this.spin);

    const geos = iconGeometry(nodes);
    // The smallest separate shape gets the accent color, like a clapper or a flame.
    const sizes = geos.map((g) => {
      const s = g.bounds.getSize(new THREE.Vector3());
      return s.x * s.y;
    });
    const accentIndex = nodes.length > 1 ? sizes.indexOf(Math.min(...sizes)) : -1;

    const covers = (part: IconPart, i: number) => part.nodes === "all" || part.nodes.includes(i);
    const isShape = (part: IconPart) => Object.keys(part.to).some((k) => SHAPE_KEYS.has(k));
    const groupParts = motion.parts.filter((p) => !isShape(p));
    const shapeParts = motion.parts.filter(isShape);

    const nodeObjects = new Map<number, THREE.Object3D>();

    const addNode = (i: number, parent: THREE.Object3D, parentAbs: THREE.Vector3) => {
      const g = geos[i];
      const material = i === accentIndex ? this.accentMaterial.clone() : this.mainMaterial.clone();
      material.userData.accent = i === accentIndex;
      this.materials.push(material);
      const holder = new THREE.Group();
      holder.position.copy(parentAbs).multiplyScalar(-1);
      const body = ownDrawRange(new THREE.Mesh(g.body, material));
      holder.add(body);
      let caps: THREE.Mesh | null = null;
      if (g.caps) {
        caps = new THREE.Mesh(g.caps, material);
        holder.add(caps);
      }
      holder.userData = { body, caps, material };
      parent.add(holder);
      nodeObjects.set(i, holder);

      // Shape parts drive this node directly.
      const part = shapeParts.find((p) => covers(p, i));
      if (part) this.addShapeChannels(part, nodes[i], holder, part.nodes === "all" ? i : part.nodes.indexOf(i), parentAbs);
    };

    const build = (indices: number[], parts: IconPart[], parent: THREE.Object3D, parentAbs: THREE.Vector3) => {
      const used = new Set<number>();
      for (const i of indices) {
        if (used.has(i)) continue;
        const part = parts.find((p) => covers(p, i));
        if (!part) {
          used.add(i);
          addNode(i, parent, parentAbs);
          continue;
        }
        const members = indices.filter((j) => covers(part, j));
        members.forEach((j) => used.add(j));
        const [ox, oy] = part.origin ?? [12, 12];
        const abs = toScene(ox, oy);
        const pivot = new THREE.Group();
        pivot.position.copy(abs).sub(parentAbs);
        parent.add(pivot);
        this.addGroupChannels(part, pivot, pivot.position.clone());
        build(members, parts.filter((p) => p !== part), pivot, abs);
      }
    };
    build(nodes.map((_, i) => i), groupParts, this.spin, new THREE.Vector3());
    // Resting values again, now that every mesh exists: a group's opacity reaches
    // only the meshes inside it, and a toggle's second state starts hidden.
    for (const c of this.channels) c.apply(c.current);

    const ends = motion.parts.map((p) => {
      const count = p.nodes === "all" ? 1 : p.nodes.length;
      return (p.delay ?? 0) + (p.stagger ?? 0) * (count - 1) + (p.duration ?? 0.7);
    });
    this.total = motion.mode === "once" ? Math.max(0.5, ...ends) : POSE_IN.duration;

    // The 3D touch: every motion also turns a little in depth.
    if (motion.mode === "once") {
      this.channels.push({
        key: "spin",
        rest: 0,
        current: 0,
        apply: (v) => (this.spin.rotation.y = v),
        keys: [0, 0.38, -0.22, 0.09, 0],
        times: [0, 0.3, 0.6, 0.82, 1],
        delay: 0,
        duration: Math.min(1.1, Math.max(0.8, this.total)),
      });
    } else {
      this.channels.push({ key: "spin", rest: 0, current: 0, target: 0.32, apply: (v) => (this.spin.rotation.y = v), delay: 0, duration: 0 });
    }
  }

  private timing(part: IconPart, order: number) {
    return {
      delay: (part.delay ?? 0) + (part.stagger ?? 0) * order,
      duration: part.duration ?? 0.7,
    };
  }

  private push(part: IconPart, key: string, rest: number, apply: (v: number) => void, order = 0, map: (v: number) => number = (v) => v) {
    const value = part.to[key];
    const { delay, duration } = this.timing(part, order);
    const override = part.values?.[key];
    const channel: Channel = {
      key,
      rest: map(rest),
      current: map(rest),
      apply,
      delay: delay + (override?.delay ?? 0),
      duration: override?.duration ?? duration,
    };
    if (Array.isArray(value)) {
      channel.keys = value.map((v) => map(numeric(v)));
      channel.times = override?.times ?? part.times;
      channel.ease = override?.ease ?? part.ease;
    } else {
      channel.target = map(numeric(value));
    }
    this.channels.push(channel);
    apply(channel.rest);
  }

  private addGroupChannels(part: IconPart, pivot: THREE.Group, base: THREE.Vector3) {
    for (const key of Object.keys(part.to)) {
      const rest = numeric(part.from?.[key] ?? REST[key] ?? 0);
      switch (key) {
        case "x":
          this.push(part, key, rest, (v) => (pivot.position.x = base.x + v));
          break;
        case "y":
          this.push(part, key, rest, (v) => (pivot.position.y = base.y + v), 0, (v) => -v);
          break;
        case "rotate":
          this.push(part, key, rest, (v) => (pivot.rotation.z = v), 0, (v) => (-v * Math.PI) / 180);
          break;
        case "skewX":
        case "skewY":
          this.push(part, key, rest, (v) => (pivot.rotation.y = v), 0, (v) => (v * Math.PI) / 90);
          break;
        case "scale":
          this.push(part, key, rest, (v) => pivot.scale.setScalar(Math.max(0.001, v)));
          break;
        case "scaleX":
          this.push(part, key, rest, (v) => (pivot.scale.x = Math.abs(v) < 0.001 ? 0.001 : v));
          break;
        case "scaleY":
          this.push(part, key, rest, (v) => (pivot.scale.y = Math.abs(v) < 0.001 ? 0.001 : v));
          break;
        case "opacity":
          this.push(part, key, rest, (v) => {
            pivot.traverse((o) => {
              const m = (o as THREE.Mesh).material as THREE.MeshPhysicalMaterial | undefined;
              if (m && "opacity" in m) {
                m.transparent = v < 0.999;
                m.opacity = v;
              }
            });
          });
          break;
      }
    }
  }

  private addShapeChannels(part: IconPart, node: IconNode, holder: THREE.Group, order: number, parentAbs: THREE.Vector3) {
    const attrs = node[1];
    const restOf = (key: string, fallback: number) => numeric(part.from?.[key] ?? fallback);
    for (const key of Object.keys(part.to)) {
      if (key === "pathLength") {
        const { body, caps } = holder.userData as { body: THREE.Mesh; caps: THREE.Mesh | null };
        const count = (body.geometry.getAttribute("position")?.count ?? 0);
        this.push(part, key, restOf(key, 1), (v) => {
          const n = Math.floor(Math.min(1, Math.max(0, v)) * count / 3) * 3;
          body.userData.drawCount = v >= 0.999 ? Infinity : n;
          if (caps) caps.visible = v >= 0.98;
        }, order);
      } else if (key === "opacity") {
        const { material } = holder.userData as { material: THREE.MeshPhysicalMaterial };
        this.push(part, key, restOf(key, 1), (v) => {
          material.transparent = v < 0.999;
          material.opacity = v;
        }, order);
      } else if (key === "width") {
        const restWidth = numeric(attrs.width ?? 1) || 1;
        const left = toScene(numeric(attrs.x ?? 0), 0).x;
        const base = holder.position.clone();
        this.push(part, key, restWidth, (v) => {
          const s = v / restWidth;
          holder.scale.x = s;
          holder.position.x = base.x + (left + parentAbs.x) * (1 - s) - parentAbs.x * (1 - s);
        }, order);
      } else if (key === "cx") {
        const restCx = numeric(attrs.cx ?? 12);
        const base = holder.position.clone();
        this.push(part, key, restCx, (v) => (holder.position.x = base.x + (v - restCx)), order);
      }
    }
  }

  /** Plays a one-shot motion, or leans into the pose for hold icons. */
  play(now: number) {
    if (this.mode === "once") {
      if (this.playStart === null) this.playStart = now;
    } else {
      this.setActive(true, now);
    }
  }

  setActive(active: boolean, now: number) {
    if (this.mode === "once") {
      if (active) this.play(now);
      return;
    }
    if (this.active === active) return;
    this.active = active;
    for (const c of this.channels) {
      c.from = c.current;
      c.poseStart = now;
      c.posing = active ? "in" : "out";
    }
  }

  get animating() {
    return this.playStart !== null || this.channels.some((c) => c.posing);
  }

  update(now: number, speed: number) {
    if (this.mode === "once" && this.playStart !== null) {
      const t = ((now - this.playStart) / 1000) * speed;
      let done = true;
      for (const c of this.channels) {
        if (!c.keys) continue;
        const u = (t - c.delay) / c.duration;
        if (u < 1) done = false;
        const v = u <= 0 ? c.keys[0] : sampleKeys(c.keys, c.times, c.ease, Math.min(1, u));
        c.current = v;
        c.apply(v);
      }
      if (done) {
        this.playStart = null;
        for (const c of this.channels) {
          c.current = c.rest;
          c.apply(c.rest);
        }
      }
      return;
    }
    for (const c of this.channels) {
      if (!c.posing || c.poseStart === undefined) continue;
      const curve = c.posing === "in" ? POSE_IN : POSE_OUT;
      const u = Math.min(1, ((now - c.poseStart) / 1000) * speed / curve.duration);
      const to = c.posing === "in" ? (c.target ?? (c.keys ? c.keys[c.keys.length - 1] : c.rest)) : c.rest;
      const from = c.from ?? c.rest;
      const v = from + (to - from) * easing(curve.ease)(u);
      c.current = v;
      c.apply(v);
      if (u >= 1) c.posing = undefined;
    }
  }

  setColors(color: string, accent: string) {
    for (const m of this.materials) {
      const isAccent = m.userData.accent;
      m.color.set(isAccent ? accent : color);
    }
  }

  dispose() {
    for (const m of this.materials) m.dispose();
    this.mainMaterial.dispose();
    this.accentMaterial.dispose();
  }
}
