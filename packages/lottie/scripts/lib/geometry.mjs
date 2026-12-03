/**
 * SVG icon nodes -> Lottie bezier contours.
 *
 * Every primitive is converted the way the SVG spec defines its equivalent
 * path (same start point, same direction), so a Lottie trim path draws a line
 * in the same order a browser draws `pathLength` on the original SVG.
 */
import svgpath from "svgpath";

const KAPPA = 0.5522847498307936;
const num = (v) => (typeof v === "number" ? v : Number(v));
const round = (v) => Math.round(v * 10000) / 10000;

/** A contour being built: absolute vertices with relative in/out tangents. */
class Contour {
  constructor(x, y) {
    this.v = [[x, y]];
    this.i = [[0, 0]];
    this.o = [[0, 0]];
    this.closed = false;
  }
  get last() {
    return this.v[this.v.length - 1];
  }
  lineTo(x, y) {
    this.v.push([x, y]);
    this.i.push([0, 0]);
    this.o.push([0, 0]);
  }
  cubicTo(c1x, c1y, c2x, c2y, x, y) {
    const [px, py] = this.last;
    this.o[this.o.length - 1] = [c1x - px, c1y - py];
    this.v.push([x, y]);
    this.i.push([c2x - x, c2y - y]);
    this.o.push([0, 0]);
  }
  close() {
    // A closing segment that ends on the start point folds into it.
    const [sx, sy] = this.v[0];
    const [lx, ly] = this.last;
    if (this.v.length > 1 && Math.abs(sx - lx) < 1e-6 && Math.abs(sy - ly) < 1e-6) {
      this.i[0] = this.i[this.i.length - 1];
      this.v.pop();
      this.i.pop();
      this.o.pop();
    }
    this.closed = true;
  }
  toLottie() {
    return {
      c: this.closed,
      v: this.v.map((p) => p.map(round)),
      i: this.i.map((p) => p.map(round)),
      o: this.o.map((p) => p.map(round)),
    };
  }
}

/** `d` attribute -> contours (one per subpath). */
export function pathContours(d) {
  const contours = [];
  let current = null;
  let startX = 0;
  let startY = 0;
  const p = svgpath(d).abs().unshort().unarc();
  p.iterate((seg, _index, x, y) => {
    const [cmd, ...a] = seg;
    switch (cmd) {
      case "M":
        current = new Contour(a[0], a[1]);
        contours.push(current);
        startX = a[0];
        startY = a[1];
        break;
      case "L":
        current.lineTo(a[0], a[1]);
        break;
      case "H":
        current.lineTo(a[0], y);
        break;
      case "V":
        current.lineTo(x, a[0]);
        break;
      case "C":
        current.cubicTo(a[0], a[1], a[2], a[3], a[4], a[5]);
        break;
      case "Q": {
        // Quadratic -> cubic.
        const [qx, qy, ex, ey] = a;
        current.cubicTo(x + (2 / 3) * (qx - x), y + (2 / 3) * (qy - y), ex + (2 / 3) * (qx - ex), ey + (2 / 3) * (qy - ey), ex, ey);
        break;
      }
      case "Z":
      case "z":
        current.close();
        // A path that keeps drawing after Z starts again from the subpath start.
        current = new Contour(startX, startY);
        current.ghost = true;
        contours.push(current);
        break;
      default:
        throw new Error(`Unsupported path command ${cmd}`);
    }
  });
  return contours.filter((c) => !(c.ghost && c.v.length === 1)).map((c) => c.toLottie());
}

function ellipseContour(cx, cy, rx, ry) {
  // SVG starts an ellipse at (cx + rx, cy) and goes clockwise (positive y first).
  const kx = rx * KAPPA;
  const ky = ry * KAPPA;
  const c = new Contour(cx + rx, cy);
  c.cubicTo(cx + rx, cy + ky, cx + kx, cy + ry, cx, cy + ry);
  c.cubicTo(cx - kx, cy + ry, cx - rx, cy + ky, cx - rx, cy);
  c.cubicTo(cx - rx, cy - ky, cx - kx, cy - ry, cx, cy - ry);
  c.cubicTo(cx + kx, cy - ry, cx + rx, cy - ky, cx + rx, cy);
  c.close();
  return c.toLottie();
}

/** SVG rect -> its spec-equivalent path: starts at (x + rx, y), clockwise. */
export function rectContour(x, y, w, h, rxIn, ryIn) {
  let rx = rxIn ?? ryIn ?? 0;
  let ry = ryIn ?? rxIn ?? 0;
  rx = Math.max(0, Math.min(rx, w / 2));
  ry = Math.max(0, Math.min(ry, h / 2));
  const kx = rx * KAPPA;
  const ky = ry * KAPPA;
  const c = new Contour(x + rx, y);
  c.lineTo(x + w - rx, y);
  if (rx || ry) c.cubicTo(x + w - rx + kx, y, x + w, y + ry - ky, x + w, y + ry);
  c.lineTo(x + w, y + h - ry);
  if (rx || ry) c.cubicTo(x + w, y + h - ry + ky, x + w - rx + kx, y + h, x + w - rx, y + h);
  c.lineTo(x + rx, y + h);
  if (rx || ry) c.cubicTo(x + rx - kx, y + h, x, y + h - ry + ky, x, y + h - ry);
  c.lineTo(x, y + ry);
  if (rx || ry) c.cubicTo(x, y + ry - ky, x + rx - kx, y, x + rx, y);
  c.close();
  return c.toLottie();
}

function pointsList(points) {
  const n = String(points).trim().split(/[\s,]+/).map(Number);
  const out = [];
  for (let k = 0; k + 1 < n.length; k += 2) out.push([n[k], n[k + 1]]);
  return out;
}

/** Any icon node -> Lottie contours, using `attrs` (which may override the node's own). */
export function nodeContours(tag, attrs) {
  switch (tag) {
    case "path":
      return pathContours(String(attrs.d));
    case "circle":
      return [ellipseContour(num(attrs.cx ?? 0), num(attrs.cy ?? 0), num(attrs.r), num(attrs.r))];
    case "ellipse":
      return [ellipseContour(num(attrs.cx ?? 0), num(attrs.cy ?? 0), num(attrs.rx), num(attrs.ry))];
    case "rect":
      return [
        rectContour(
          num(attrs.x ?? 0),
          num(attrs.y ?? 0),
          num(attrs.width),
          num(attrs.height),
          attrs.rx !== undefined ? num(attrs.rx) : undefined,
          attrs.ry !== undefined ? num(attrs.ry) : undefined
        ),
      ];
    case "line": {
      const c = new Contour(num(attrs.x1 ?? 0), num(attrs.y1 ?? 0));
      c.lineTo(num(attrs.x2 ?? 0), num(attrs.y2 ?? 0));
      return [c.toLottie()];
    }
    case "polyline":
    case "polygon": {
      const pts = pointsList(attrs.points);
      const c = new Contour(pts[0][0], pts[0][1]);
      for (const [x, y] of pts.slice(1)) c.lineTo(x, y);
      if (tag === "polygon") c.close();
      return [c.toLottie()];
    }
    default:
      throw new Error(`Unsupported node <${tag}>`);
  }
}
