// One WebGL renderer for every 3D icon on the page. Browsers keep only a few
// live WebGL contexts per page, so the renderer draws each icon offscreen and
// copies it into that icon's own 2D canvas, which scrolls with the page.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { IconMotion, IconNode } from "../core/types";
import { TRIGGER_SELECTOR } from "../core/trigger";
import { Icon3D } from "./icon3d";

export interface ViewOptions {
  nodes: readonly IconNode[];
  motion: IconMotion;
  color: string;
  accent: string;
  speed: number;
  float: boolean;
  /** Camera distance multiplier: below 1 shows the icon larger. */
  zoom: number;
}

const BUILDS_PER_FRAME = 2;
/** Blur of the studio light around the icons: soft reflections, no hard light-box edges. */
const ENV_BLUR = 0.4;
let viewCount = 0;

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(0,0,0,0.5)");
  grad.addColorStop(0.55, "rgba(0,0,0,0.16)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class View3D {
  el: HTMLElement;
  options: ViewOptions;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(28, 1, 1, 500);
  icon: Icon3D | null = null;
  visible = false;
  shadow: THREE.Mesh;
  phase = Math.random() * Math.PI * 2;
  tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  pendingPlay = false;
  pendingActive: boolean | null = null;

  constructor(el: HTMLElement, options: ViewOptions, stage: Stage3D) {
    this.el = el;
    this.options = options;
    this.scene.environment = stage.env;
    this.scene.environmentIntensity = 0.45;
    const key = new THREE.DirectionalLight("#ffffff", 2.2);
    key.position.set(-20, 30, 40);
    const rim = new THREE.DirectionalLight("#cfe0ff", 0.8);
    rim.position.set(25, -10, -20);
    this.scene.add(key, rim);
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 26),
      new THREE.MeshBasicMaterial({ map: stage.shadowMap, transparent: true, depthWrite: false })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = -14.5;
    this.shadow.scale.set(1, 0.5, 1);
    this.scene.add(this.shadow);
    this.placeCamera();
  }

  placeCamera() {
    const d = 70 * this.options.zoom;
    this.camera.position.set(0, 6 * this.options.zoom, d);
    this.camera.lookAt(0, -1.5, 0);
  }

  /** Called once the 3D shape exists, so the flat placeholder can fade out. */
  onBuilt: (() => void) | null = null;

  build() {
    if (this.icon) return;
    this.icon = new Icon3D(this.options.nodes, this.options.motion, {
      color: this.options.color,
      accent: this.options.accent,
    });
    this.scene.add(this.icon.root);
    this.onBuilt?.();
    const now = performance.now();
    if (this.pendingPlay) this.icon.play(now);
    if (this.pendingActive !== null) this.icon.setActive(this.pendingActive, now);
    this.pendingPlay = false;
    this.pendingActive = null;
  }

  play() {
    if (this.icon) this.icon.play(performance.now());
    else this.pendingPlay = true;
  }

  setActive(active: boolean) {
    if (this.icon) this.icon.setActive(active, performance.now());
    else this.pendingActive = active;
  }

  private host: HTMLElement | null = null;

  /** The card or button the icon sits in; the icon only reacts to the pointer over it. */
  trigger() {
    this.host ??= this.el.closest<HTMLElement>(TRIGGER_SELECTOR) ?? this.el;
    return this.host;
  }

  /**
   * Turns the icon toward the pointer while the pointer is over its own card;
   * every other icon eases back to face forward. Called only when the pointer
   * moves, so scrolling the page under a still pointer never tips an icon.
   */
  aim(pointer: { x: number; y: number } | null) {
    const rect = this.trigger().getBoundingClientRect();
    const inside =
      pointer && pointer.x >= rect.left && pointer.x <= rect.right && pointer.y >= rect.top && pointer.y <= rect.bottom;
    if (!pointer || !inside) {
      this.tilt.tx = 0;
      this.tilt.ty = 0;
      return;
    }
    const nx = Math.max(-1, Math.min(1, (pointer.x - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const ny = Math.max(-1, Math.min(1, (pointer.y - (rect.top + rect.height / 2)) / (rect.height / 2)));
    this.tilt.ty = nx * 0.3;
    this.tilt.tx = ny * 0.2;
  }

  /** Advances the icon; returns true when its picture changed and needs drawing. */
  update(now: number, reduced: boolean) {
    if (!this.icon) return false;
    let dirty = this.fresh || this.icon.animating;
    this.fresh = false;
    this.icon.update(now, this.options.speed);
    if (reduced) return dirty;
    if (this.options.float) {
      const lift = Math.sin(now / 1000 * 1.4 + this.phase) * 0.45;
      this.icon.root.position.y = lift;
      this.shadow.scale.set(1 - lift * 0.03, 0.5 - lift * 0.015, 1);
      dirty = true;
    }
    const dx = this.tilt.tx - this.tilt.x;
    const dy = this.tilt.ty - this.tilt.y;
    if (Math.abs(dx) > 0.0008 || Math.abs(dy) > 0.0008) {
      this.tilt.x += dx * 0.12;
      this.tilt.y += dy * 0.12;
      this.icon.root.rotation.x = this.tilt.x;
      this.icon.root.rotation.y = this.tilt.y;
      dirty = true;
    }
    return dirty;
  }

  /** True until the first draw after the shape is built or its colors change. */
  fresh = true;
  id = ++viewCount;
  /** The view's own 2D canvas inside its element; it scrolls with the page. */
  out: HTMLCanvasElement | null = null;
  ctx: CanvasRenderingContext2D | null = null;

  setColors(color: string, accent: string) {
    this.options.color = color;
    this.options.accent = accent;
    this.icon?.setColors(color, accent);
    this.fresh = true;
  }

  dispose() {
    this.icon?.dispose();
    (this.shadow.material as THREE.Material).dispose();
    this.shadow.geometry.dispose();
  }
}

export class Stage3D {
  /** Offscreen WebGL canvas: every icon is drawn here, then copied into its own 2D canvas. */
  canvas: HTMLCanvasElement;
  renderer: THREE.WebGLRenderer;
  env: THREE.Texture;
  shadowMap: THREE.Texture;
  views = new Set<View3D>();
  private observer: IntersectionObserver;
  private pointer: { x: number; y: number } | null = null;
  private pointerMoved = false;
  private reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  private frame = 0;
  private bufferWidth = 0;
  private bufferHeight = 0;
  lost = false;

  constructor() {
    this.canvas = document.createElement("canvas");
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(1);
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setScissorTest(true);
    this.renderer.setClearColor(0x000000, 0);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.env = pmrem.fromScene(new RoomEnvironment(), ENV_BLUR).texture;
    pmrem.dispose();
    this.shadowMap = shadowTexture();

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          for (const view of this.views) if (view.el === entry.target) view.visible = entry.isIntersecting;
        }
      },
      { rootMargin: "300px 0px" }
    );
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      this.pointer = { x: e.clientX, y: e.clientY };
      this.pointerMoved = true;
    });
    // Leaving the window lets every icon settle back.
    window.addEventListener("pointerout", (e) => {
      if (e.relatedTarget) return;
      this.pointer = null;
      this.pointerMoved = true;
    });
    this.canvas.addEventListener("webglcontextlost", () => {
      this.lost = true;
      document.documentElement.dataset.three = "off";
      for (const view of this.views) if (view.out) view.out.style.display = "none";
    });
    document.documentElement.dataset.three = "on";
    this.loop = this.loop.bind(this);
    this.frame = requestAnimationFrame(this.loop);
  }

  register(el: HTMLElement, options: ViewOptions) {
    const view = new View3D(el, options, this);
    const out = document.createElement("canvas");
    out.setAttribute("aria-hidden", "true");
    out.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none";
    out.width = out.height = 1;
    el.appendChild(out);
    view.out = out;
    view.ctx = out.getContext("2d");
    this.views.add(view);
    this.observer.observe(el);
    return view;
  }

  unregister(view: View3D) {
    this.views.delete(view);
    this.observer.unobserve(view.el);
    view.out?.remove();
    view.out = null;
    view.ctx = null;
    view.dispose();
  }

  /** Grows the offscreen buffer to fit the largest view; it never shrinks. */
  private fit(w: number, h: number) {
    if (w <= this.bufferWidth && h <= this.bufferHeight) return;
    this.bufferWidth = Math.max(w, this.bufferWidth);
    this.bufferHeight = Math.max(h, this.bufferHeight);
    this.renderer.setSize(this.bufferWidth, this.bufferHeight, false);
  }

  private draw(view: View3D, w: number, h: number) {
    if (!view.ctx) return;
    this.fit(w, h);
    this.renderer.setViewport(0, 0, w, h);
    this.renderer.setScissor(0, 0, w, h);
    this.renderer.clear();
    view.camera.aspect = w / h;
    view.camera.updateProjectionMatrix();
    this.renderer.render(view.scene, view.camera);
    // WebGL draws from the bottom-left corner; the copy reads the same corner.
    view.ctx.clearRect(0, 0, w, h);
    view.ctx.drawImage(this.canvas, 0, this.bufferHeight - h, w, h, 0, 0, w, h);
  }

  /**
   * Draws only icons whose picture changed. Each icon lives in its own canvas
   * inside the page, so scrolling moves it with its card and costs nothing.
   */
  private loop(now: number) {
    this.frame = requestAnimationFrame(this.loop);
    if (this.lost || this.views.size === 0) return;
    const reduced = this.reduced.matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const aim = this.pointerMoved;
    this.pointerMoved = false;
    let builds = 0;
    for (const view of this.views) {
      if (!view.visible || !view.out) continue;
      if (!view.icon) {
        if (builds >= BUILDS_PER_FRAME) continue;
        view.build();
        builds++;
      }
      const w = Math.round(view.el.clientWidth * dpr);
      const h = Math.round(view.el.clientHeight * dpr);
      if (w < 2 || h < 2) continue;
      if (view.out.width !== w || view.out.height !== h) {
        view.out.width = w;
        view.out.height = h;
        view.fresh = true;
      }
      if (aim && !reduced) view.aim(this.pointer);
      if (view.update(now, reduced)) this.draw(view, w, h);
    }
  }

  /** Redraws every visible icon on the next frame. */
  invalidate() {
    for (const view of this.views) view.fresh = true;
  }

  private shot: { renderer: THREE.WebGLRenderer; env: THREE.Texture; shadowMap: THREE.Texture } | null = null;

  /** One reusable offscreen renderer for still images. */
  private snapshotter() {
    if (this.shot) return this.shot;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), ENV_BLUR).texture;
    pmrem.dispose();
    this.shot = { renderer, env, shadowMap: shadowTexture() };
    return this.shot;
  }

  /** Renders an icon at rest into a transparent image (PNG or WebP data URL). */
  still(options: ViewOptions, size = 1024, type: "image/png" | "image/webp" = "image/png", quality = 0.92) {
    const { renderer, env, shadowMap } = this.snapshotter();
    renderer.setSize(size, size, false);
    const view = new View3D(document.body, { ...options, float: false }, { env, shadowMap } as Stage3D);
    view.build();
    view.camera.aspect = 1;
    view.camera.updateProjectionMatrix();
    renderer.clear();
    renderer.render(view.scene, view.camera);
    const url = renderer.domElement.toDataURL(type, quality);
    view.dispose();
    return url;
  }

  /** Still image of a registered view, in its current colors. */
  snapshot(view: View3D, size = 1024) {
    return this.still(view.options, size);
  }

  /**
   * The icon at rest as a binary glTF (.glb): glossy materials included, about
   * one unit tall, ready for Blender, Spline, Figma plugins or AR viewers.
   */
  async glb(options: ViewOptions) {
    const { GLTFExporter } = await import("three/examples/jsm/exporters/GLTFExporter.js");
    const { mergeVertices } = await import("three/examples/jsm/utils/BufferGeometryUtils.js");
    const icon = new Icon3D(options.nodes, options.motion, { color: options.color, accent: options.accent });
    // Share vertices and drop unused texture coordinates: a much smaller file, same shape.
    const compacted: THREE.BufferGeometry[] = [];
    icon.root.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const geometry = mesh.geometry.clone();
      geometry.deleteAttribute("uv");
      mesh.geometry = mergeVertices(geometry, 1e-4);
      geometry.dispose();
      compacted.push(mesh.geometry);
    });
    const scene = new THREE.Scene();
    const holder = new THREE.Group();
    holder.name = "moticon-icon";
    holder.scale.setScalar(1 / 24);
    holder.add(icon.root);
    scene.add(holder);
    const result = await new GLTFExporter().parseAsync(scene, { binary: true, onlyVisible: true });
    compacted.forEach((g) => g.dispose());
    icon.dispose();
    return result as ArrayBuffer;
  }
}

let stage: Stage3D | null | undefined;

/** The shared stage, or null when this browser cannot draw WebGL. */
export function getStage() {
  if (stage !== undefined) return stage;
  if (typeof window === "undefined") return null;
  try {
    stage = new Stage3D();
  } catch {
    stage = null;
  }
  return stage;
}
