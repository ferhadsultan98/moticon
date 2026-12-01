// Turns a 24 x 24 line icon into round, glossy 3D tubes.
//
// Every stroke becomes one continuous tube: corners bend through a small arc
// instead of being patched with a ball, and open ends get a rounded cap welded
// to the tube's last ring. No two surfaces of the same shape lie on top of each
// other, so the depth buffer has nothing to fight over (the cause of the dotted,
// zig-zag seams the first version showed at corners and T-junctions).
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { IconNode } from "../core/types";

export const TUBE_RADIUS = 1.1;
/** Sides around each tube: smooth outlines and clean crossings at 400 px. */
const RADIAL = 20;
/** Distance between rings along straight and gently curved stretches. */
const STEP = 0.25;
/** Bend radius of the tube's centre line at a sharp corner. */
const FILLET = 0.3;
/** Corners sharper than this (radians) get a bend; smoother joins are already continuous. */
const CORNER = 0.1;
/** A line that ends inside another tube gets a flatter cap that stays hidden inside it. */
const BURIED = 0.55;
const BURIED_DISTANCE = 0.5;

const loader = new SVGLoader();

/** SVG coordinates (y down, 0..24) to scene coordinates (y up, centered). */
export function toScene(x: number, y: number) {
  return new THREE.Vector3(x - 12, 12 - y, 0);
}

function nodeToSvg([tag, attrs]: IconNode, fill = false) {
  const list = Object.entries(attrs)
    .filter(([k]) => k !== "fill" && k !== "stroke")
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
  const paint = fill ? 'fill="#000"' : 'fill="none" stroke="#000"';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><${tag} ${list} ${paint}/></svg>`;
}

export interface NodeGeometry {
  /** Tubes in path order, so drawRange can "draw" the line. */
  body: THREE.BufferGeometry;
  /** Rounded ends of open lines, kept apart so a drawing line can show them late. */
  caps: THREE.BufferGeometry | null;
  /** Filled dots and filled shapes. */
  filled: boolean;
  bounds: THREE.Box3;
}

/** One stroke's centre line in scene space. */
interface Run {
  points: THREE.Vector3[];
  closed: boolean;
}

type Curve2 = THREE.Curve<THREE.Vector2>;

/** Centre line of one SVG sub-path, sampled evenly, with rounded corners. */
function runFromSubPath(sub: THREE.Path): Run | null {
  const curves: Curve2[] = (sub.curves as Curve2[]).filter((c) => c.getLength() > 1e-4);
  if (!curves.length) return null;
  const start = curves[0].getPoint(0);
  const end = curves[curves.length - 1].getPoint(1);
  if (sub.autoClose && start.distanceTo(end) > 1e-3) curves.push(new THREE.LineCurve(end.clone(), start.clone()));
  const closed = sub.autoClose || start.distanceTo(end) < 0.08;

  const lengths = curves.map((c) => c.getLength());
  const n = curves.length;
  // trim[i]: how much of the end of curve i (and the start of the next) the bend replaces.
  const trim = new Array<number>(n).fill(0);
  const turn = new Array<number>(n).fill(0);
  for (let i = 0; i < n; i++) {
    const j = i + 1 < n ? i + 1 : closed ? 0 : -1;
    if (j < 0) continue;
    const a = curves[i].getTangentAt(1);
    const b = curves[j].getTangentAt(0);
    const angle = Math.acos(Math.max(-1, Math.min(1, a.dot(b))));
    if (angle < CORNER) continue;
    turn[i] = angle;
    trim[i] = Math.min(FILLET * Math.tan(Math.min(angle, 3.1) / 2), 0.45 * lengths[i], 0.45 * lengths[j]);
  }

  const out: THREE.Vector2[] = [];
  const push = (p: THREE.Vector2) => {
    const last = out[out.length - 1];
    if (!last || last.distanceTo(p) > 1e-4) out.push(p);
  };
  for (let i = 0; i < n; i++) {
    const prev = i > 0 ? i - 1 : closed ? n - 1 : -1;
    const s0 = prev >= 0 ? trim[prev] : 0;
    const s1 = lengths[i] - trim[i];
    const steps = Math.max(1, Math.ceil((s1 - s0) / STEP));
    for (let k = 0; k <= steps; k++) push(curves[i].getPointAt((s0 + ((s1 - s0) * k) / steps) / lengths[i]));
    if (trim[i] > 0) {
      // The bend: a quadratic curve through the corner, tangent to both sides.
      const j = i + 1 < n ? i + 1 : 0;
      const a = curves[i].getPointAt((lengths[i] - trim[i]) / lengths[i]);
      const corner = curves[j].getPoint(0);
      const b = curves[j].getPointAt(trim[i] / lengths[j]);
      const bend = new THREE.QuadraticBezierCurve(a, corner, b);
      const m = Math.max(2, Math.ceil(turn[i] / (Math.PI / 18)));
      for (let k = 1; k < m; k++) push(bend.getPoint(k / m));
    }
  }
  if (closed && out.length > 2 && out[0].distanceTo(out[out.length - 1]) < 1e-3) out.pop();
  if (out.length < 2) return null;
  return { points: out.map((p) => toScene(p.x, p.y)), closed };
}

/** Tangent and in-plane normal at point i (icons are flat, so z is always the binormal). */
function frame(points: THREE.Vector3[], i: number, closed: boolean) {
  const n = points.length;
  const prev = points[i > 0 ? i - 1 : closed ? n - 1 : 0];
  const next = points[i < n - 1 ? i + 1 : closed ? 0 : n - 1];
  const t = new THREE.Vector3().subVectors(next, prev);
  if (t.lengthSq() < 1e-12) t.set(1, 0, 0);
  t.normalize();
  return { t, normal: new THREE.Vector3(-t.y, t.x, 0) };
}

const Z = new THREE.Vector3(0, 0, 1);

interface Ring {
  pos: THREE.Vector3[];
  nrm: THREE.Vector3[];
}

/** RADIAL + 1 vertices around a centre (the first and last coincide). */
function ring(center: THREE.Vector3, normal: THREE.Vector3, radius: number): Ring {
  const pos: THREE.Vector3[] = [];
  const nrm: THREE.Vector3[] = [];
  for (let j = 0; j <= RADIAL; j++) {
    const v = (j / RADIAL) * Math.PI * 2;
    const dir = normal.clone().multiplyScalar(Math.cos(v)).addScaledVector(Z, Math.sin(v));
    nrm.push(dir);
    pos.push(center.clone().addScaledVector(dir, radius));
  }
  return { pos, nrm };
}

class Mesher {
  positions: number[] = [];
  normals: number[] = [];
  private tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, na: THREE.Vector3, nb: THREE.Vector3, nc: THREE.Vector3) {
    this.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    this.normals.push(na.x, na.y, na.z, nb.x, nb.y, nb.z, nc.x, nc.y, nc.z);
  }
  /** Triangles between two rings; outward-facing when ring b lies ahead of ring a along the tube. */
  band(a: Ring, b: Ring, flip: boolean) {
    for (let j = 0; j < RADIAL; j++) {
      const p0 = a.pos[j], p1 = a.pos[j + 1], p2 = b.pos[j], p3 = b.pos[j + 1];
      const n0 = a.nrm[j], n1 = a.nrm[j + 1], n2 = b.nrm[j], n3 = b.nrm[j + 1];
      const pole = p2.distanceToSquared(p3) < 1e-12;
      if (flip) {
        this.tri(p0, p2, p1, n0, n2, n1);
        if (!pole) this.tri(p1, p2, p3, n1, n2, n3);
      } else {
        this.tri(p0, p1, p2, n0, n1, n2);
        if (!pole) this.tri(p1, p3, p2, n1, n3, n2);
      }
    }
  }
  geometry() {
    if (!this.positions.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.positions, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.normals, 3));
    return g;
  }
}

/** A rounded end welded to the tube's end ring; `depth` below 1 flattens it. */
function cap(mesh: Mesher, center: THREE.Vector3, outward: THREE.Vector3, normal: THREE.Vector3, depth: number, atStart: boolean) {
  const r = TUBE_RADIUS;
  const base = ring(center, normal, r);
  const steps = RADIAL / 4;
  let prev = base;
  for (let k = 1; k <= steps; k++) {
    const phi = (k / steps) * (Math.PI / 2);
    const c = center.clone().addScaledVector(outward, depth * r * Math.sin(phi));
    const radius = r * Math.cos(phi);
    const next: Ring = {
      pos: base.nrm.map((d) => c.clone().addScaledVector(d, radius)),
      nrm: base.nrm.map((d) => d.clone().multiplyScalar(Math.cos(phi)).addScaledVector(outward, Math.sin(phi) / depth).normalize()),
    };
    // The end cap carries on along the tube's direction; the start cap runs against it.
    mesh.band(prev, next, atStart);
    prev = next;
  }
}

function tube(run: Run, body: Mesher, caps: Mesher, buried: [boolean, boolean]) {
  const { points, closed } = run;
  const n = points.length;
  const rings = points.map((p, i) => ring(p, frame(points, i, closed).normal, TUBE_RADIUS));
  const segments = closed ? n : n - 1;
  for (let i = 0; i < segments; i++) body.band(rings[i], rings[(i + 1) % n], false);
  if (closed) return;
  const first = frame(points, 0, false);
  const last = frame(points, n - 1, false);
  cap(caps, points[0], first.t.clone().negate(), first.normal, buried[0] ? BURIED : 1, true);
  cap(caps, points[n - 1], last.t, last.normal, buried[1] ? BURIED : 1, false);
}

/** Shortest distance from p to a run, ignoring the stretch within `skip` arc length of point `from`. */
function distanceToRun(p: THREE.Vector3, run: Run, from = -1, skip = 0) {
  const pts = run.points;
  const arcs = [0];
  for (let i = 1; i < pts.length; i++) arcs.push(arcs[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const count = run.closed ? pts.length : pts.length - 1;
  const seg = new THREE.Line3();
  const hit = new THREE.Vector3();
  let best = Infinity;
  for (let i = 0; i < count; i++) {
    if (from >= 0 && Math.abs(arcs[i] - arcs[from]) < skip) continue;
    seg.set(pts[i], pts[(i + 1) % pts.length]);
    seg.closestPointToPoint(p, true, hit);
    best = Math.min(best, hit.distanceTo(p));
  }
  return best;
}

/** Mirroring y turns triangles inside out; swap two corners of each to face out again. */
function flipWinding(geo: THREE.BufferGeometry) {
  for (const name of Object.keys(geo.attributes)) {
    const attr = geo.getAttribute(name) as THREE.BufferAttribute;
    const size = attr.itemSize;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < attr.count; i += 3) {
      for (let k = 0; k < size; k++) {
        const a = (i + 1) * size + k;
        const b = (i + 2) * size + k;
        const tmp = arr[a];
        arr[a] = arr[b];
        arr[b] = tmp;
      }
    }
    attr.needsUpdate = true;
  }
}

function filledShape(node: IconNode) {
  const data = loader.parse(nodeToSvg(node, true));
  const geos: THREE.BufferGeometry[] = [];
  for (const path of data.paths) {
    for (const shape of SVGLoader.createShapes(path)) {
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 1.2,
        bevelEnabled: true,
        bevelThickness: 0.5,
        bevelSize: 0.35,
        bevelSegments: 4,
        curveSegments: 24,
      });
      geo.scale(1, -1, 1);
      geo.translate(-12, 12, -0.6);
      const flat = geo.index ? geo.toNonIndexed() : geo;
      flat.deleteAttribute("uv");
      flipWinding(flat);
      geos.push(flat);
    }
  }
  return geos;
}

function dot(p: THREE.Vector2) {
  const sphere = new THREE.SphereGeometry(TUBE_RADIUS, RADIAL, RADIAL / 2).toNonIndexed();
  sphere.deleteAttribute("uv");
  return sphere.translate(p.x - 12, 12 - p.y, 0);
}

const cache = new Map<string, NodeGeometry[]>();

/**
 * Geometry for every node of one icon. Built per icon rather than per node,
 * because a line that ends inside another line (a T-junction) has to know it.
 */
export function iconGeometry(nodes: readonly IconNode[]): NodeGeometry[] {
  const key = JSON.stringify(nodes);
  const hit = cache.get(key);
  if (hit) return hit;

  const parsed = nodes.map((node) => {
    const filled = node[1].fill === "currentColor";
    const runs: Run[] = [];
    const dots: THREE.Vector2[] = [];
    if (!filled) {
      for (const path of loader.parse(nodeToSvg(node)).paths) {
        for (const sub of path.subPaths) {
          if (sub.getLength() < 0.08) {
            dots.push(sub.getPoint(0));
            continue;
          }
          const run = runFromSubPath(sub);
          if (run) runs.push(run);
        }
      }
    }
    return { node, filled, runs, dots };
  });
  const allRuns = parsed.flatMap((p) => p.runs);

  const isBuried = (run: Run, index: number) => {
    const p = run.points[index];
    return allRuns.some((other) =>
      other === run
        ? distanceToRun(p, other, index, TUBE_RADIUS * 2.5) < BURIED_DISTANCE
        : distanceToRun(p, other) < BURIED_DISTANCE
    );
  };

  const result = parsed.map(({ node, filled, runs, dots }) => {
    const parts: THREE.BufferGeometry[] = [];
    let caps: THREE.BufferGeometry | null = null;
    if (filled) {
      parts.push(...filledShape(node));
    } else {
      const body = new Mesher();
      const capMesh = new Mesher();
      for (const run of runs) {
        const buried: [boolean, boolean] = run.closed ? [false, false] : [isBuried(run, 0), isBuried(run, run.points.length - 1)];
        tube(run, body, capMesh, buried);
      }
      const tubes = body.geometry();
      if (tubes) parts.push(tubes);
      parts.push(...dots.map(dot));
      caps = capMesh.geometry();
    }
    const merged = parts.length ? mergeGeometries(parts, false)! : new THREE.BufferGeometry();
    merged.computeBoundingBox();
    const bounds = merged.boundingBox?.clone() ?? new THREE.Box3();
    if (caps) {
      caps.computeBoundingBox();
      if (caps.boundingBox) bounds.union(caps.boundingBox);
    }
    return { body: merged, caps, filled, bounds };
  });
  cache.set(key, result);
  return result;
}
