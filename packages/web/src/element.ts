/**
 * <moticon-icon>: a moticon icon as a custom element, for any page or
 * framework (plain HTML, Vue, Svelte, Angular, Astro...). It draws the same
 * SVG and plays the same motion as the React icon, with the Web Animations
 * API and no dependencies.
 *
 *   <moticon-icon name="Bell"></moticon-icon>
 *   <moticon-icon name="MenuToggle" active></moticon-icon>
 *
 * Attributes: name, size (24), color (currentColor), stroke-width (2),
 * trigger ("auto" | "self" | "none"), active, loop, speed (1),
 * value (0–1, icons with levels), play-on-view ("" | "always").
 * Methods: start(), stop().
 */
import { POSE_IN, POSE_OUT, cssEase, isShapePart, partTrack, propertyAnimation, restValue, type Track } from "./motion.js";
import type { IconLevels, IconNode, IconPart, MoticonData } from "./types.js";

const SVG = "http://www.w3.org/2000/svg";
const TAP_HOLD = 900;
const LEVEL_DIM = 0.22;
const LEVEL_EASE = "cubic-bezier(0.42, 1.67, 0.21, 0.9)";

/** The controls an icon listens to, as in @moticon/react. */
export const TRIGGER_SELECTOR = [
  "a[href]",
  "button",
  "label",
  "summary",
  '[role="button"]',
  '[role="link"]',
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]',
  '[role="tab"]',
  '[role="option"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="radio"]',
  "[data-moticon-trigger]",
].join(",");

const registry = new Map<string, MoticonData>();

/** Makes icons available to <moticon-icon name="…">. */
export function register(...icons: MoticonData[]) {
  for (const icon of icons) registry.set(icon.name, icon);
  if (typeof customElements !== "undefined" && !customElements.get("moticon-icon")) {
    customElements.define("moticon-icon", MoticonIconElement);
  }
  document.querySelectorAll("moticon-icon").forEach((el) => (el as MoticonIconElement).refresh?.());
}

const covers = (part: IconPart, i: number) => part.nodes === "all" || part.nodes.includes(i);

/** One element that moves (a group or a node) and the values it animates. */
interface Mover {
  el: SVGElement;
  /** The inner group that turns, when a part both scales and turns (CSS order would differ). */
  turn?: SVGElement;
  part: IconPart;
  node?: IconNode;
  order: number;
}

/** A property's resting text and how to build its animation. */
interface Channel {
  el: SVGElement;
  property: string;
  rest: string;
  build: (speed: number, mode: "once" | "hold") => { keyframes: Keyframe[]; options: KeyframeAnimationOptions } | null;
  target: (speed: number) => string;
}

function makeChannels(mover: Mover): Channel[] {
  const { part, node, order } = mover;
  const keys = Object.keys(part.to);
  const has = (k: string) => keys.includes(k);
  const rest: Record<string, number> = {};
  for (const k of keys) rest[k] = restValue(k, part, node);
  const defaults: Record<string, number> = { x: 0, y: 0, rotate: 0, scale: 1, scaleX: 1, scaleY: 1, skewX: 0, skewY: 0, opacity: 1, pathLength: 1 };
  const base = { ...defaults, ...rest };
  const isRect = node?.[0] === "rect";

  // `cx` on a circle moves it; `width` on a rect grows it from its left edge.
  const cxShift = has("cx") && !isRect;
  const restCx = cxShift ? rest.cx : 0;
  const restWidth = has("width") ? rest.width : 1;

  const groups: { el: SVGElement; property: string; keys: string[]; format: (v: Record<string, number>) => string }[] = [
    {
      el: mover.el,
      property: "translate",
      keys: ["x", "y", ...(cxShift ? ["cx"] : [])],
      format: (v) => `${v.x + (cxShift ? v.cx - restCx : 0)}px ${v.y}px`,
    },
    {
      el: mover.turn ?? mover.el,
      property: "rotate",
      keys: ["rotate"],
      format: (v) => `${v.rotate}deg`,
    },
    {
      el: mover.el,
      property: "scale",
      keys: ["scale", "scaleX", "scaleY", ...(has("width") && isRect ? ["width"] : [])],
      format: (v) => `${v.scale * v.scaleX * (has("width") && isRect ? v.width / restWidth : 1)} ${v.scale * v.scaleY}`,
    },
    {
      el: mover.turn ?? mover.el,
      property: "transform",
      keys: ["skewX", "skewY"],
      format: (v) => `skewX(${v.skewX}deg) skewY(${v.skewY}deg)`,
    },
    { el: mover.el, property: "opacity", keys: ["opacity"], format: (v) => `${v.opacity}` },
    { el: mover.el, property: "strokeDasharray", keys: ["pathLength"], format: (v) => `${Math.max(0, v.pathLength)} 1` },
  ];

  const channels: Channel[] = [];
  for (const g of groups) {
    const used = g.keys.filter(has);
    if (!used.length) continue;
    const restText = g.format(base);
    channels.push({
      el: g.el,
      property: g.property,
      rest: restText,
      build: (speed, mode) => {
        const tracks: Record<string, Track> = {};
        for (const k of used) tracks[k] = partTrack(part, k, mode, node, order, speed);
        const anim = propertyAnimation(g.property, tracks, base, g.format);
        return anim;
      },
      target: (speed) => {
        const tracks: Record<string, Track> = {};
        for (const k of used) tracks[k] = partTrack(part, k, "hold", node, order, speed);
        const end: Record<string, number> = { ...base };
        for (const k of used) end[k] = tracks[k].keys[tracks[k].keys.length - 1].v;
        return g.format(end);
      },
    });
  }
  return channels;
}

const cssProp = (p: string) => p.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export class MoticonIconElement extends HTMLElement {
  static get observedAttributes() {
    return ["name", "size", "color", "stroke-width", "trigger", "active", "animate", "loop", "speed", "value", "play-on-view"];
  }

  private svg: SVGSVGElement | null = null;
  private channels: Channel[] = [];
  private running: Animation[] = [];
  private sources = new Set<string>();
  private playing = false;
  private cleanup: (() => void)[] = [];
  private icon: MoticonData | undefined;
  private levelEls: { index: number; el: SVGElement }[] = [];

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    this.detach();
    this.stopAll();
  }

  attributeChangedCallback(name: string, old: string | null, value: string | null) {
    if (old === value || !this.isConnected) return;
    if (name === "active" || name === "animate") return this.active ? this.activate("prop") : this.deactivate("prop");
    // Levels change the drawing only while a value is set, as in the React icon.
    if (name === "value" && (old === null) === (value === null)) return this.applyLevel();
    this.render();
  }

  /** Re-draws once the icon is registered (it may load after the element). */
  refresh() {
    if (!this.svg && this.isConnected) this.render();
  }

  /**
   * Plays the icon while true (and holds a pose or a toggle's second state).
   * The `active` attribute does the same. Named "active" because `animate`
   * is already a method of every element.
   */
  get active() {
    return this.isOn("active") || this.isOn("animate");
  }
  set active(on: boolean) {
    if (on) this.setAttribute("active", "");
    else this.removeAttribute("active");
  }

  private isOn(attr: string) {
    return this.hasAttribute(attr) && this.getAttribute(attr) !== "false";
  }

  /** Same as the `value` attribute (0–1, icons with levels). */
  get value(): number | undefined {
    const v = this.getAttribute("value");
    return v === null ? undefined : Number(v);
  }
  set value(v: number | undefined | null) {
    if (v === undefined || v === null) this.removeAttribute("value");
    else this.setAttribute("value", String(v));
  }

  /** Plays the motion; a pose icon holds its pose until stop(). */
  start() {
    this.activate("ref");
  }

  /** Lets a one-shot motion finish and settles a pose back to rest. */
  stop() {
    this.deactivate("ref");
  }

  private get speed() {
    const s = Number(this.getAttribute("speed") ?? 1);
    return s > 0 ? s : 1;
  }

  private get reduced() {
    return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  private render() {
    this.detach();
    this.stopAll();
    const icon = registry.get(this.getAttribute("name") ?? "");
    this.icon = icon;
    const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    root.textContent = "";
    this.svg = null;
    this.channels = [];
    this.levelEls = [];
    if (!icon) return;

    const style = document.createElement("style");
    style.textContent = ":host{display:inline-block;line-height:0;vertical-align:middle}svg{overflow:visible}";
    root.append(style);

    const size = this.getAttribute("size") ?? "24";
    const svg = document.createElementNS(SVG, "svg");
    const attrs: Record<string, string> = {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: this.getAttribute("color") ?? "currentColor",
      "stroke-width": this.getAttribute("stroke-width") ?? "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": this.hasAttribute("aria-label") ? "false" : "true",
    };
    for (const [k, v] of Object.entries(attrs)) svg.setAttribute(k, v);
    if (this.hasAttribute("aria-label")) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", this.getAttribute("aria-label") as string);
    }
    this.build(svg, icon);
    root.append(svg);
    this.svg = svg;
    this.applyLevel();
    this.attach();
    if (this.active) this.activate("prop");
  }

  /** Builds the node tree the way createIcon nests its groups, and the channels that move it. */
  private build(svg: SVGSVGElement, icon: MoticonData) {
    const { nodes, motion } = icon;
    const levels = this.hasAttribute("value") ? icon.levels : undefined;
    const groupParts = motion.parts.filter((p) => !isShapePart(p));
    const shapeParts = motion.parts.filter(isShapePart);
    const movers: Mover[] = [];

    const pivot = (el: SVGElement, origin: readonly number[] = [12, 12]) => {
      el.style.transformBox = "view-box";
      el.style.transformOrigin = `${origin[0]}px ${origin[1]}px`;
    };
    const splitTurn = (part: IconPart, el: SVGElement) => {
      const keys = Object.keys(part.to);
      const turns = keys.some((k) => k === "rotate" || k === "skewX" || k === "skewY");
      const scales = keys.some((k) => k === "scale" || k === "scaleX" || k === "scaleY" || k === "width");
      if (!turns || !scales) return { outer: el, inner: el, turn: undefined };
      const inner = document.createElementNS(SVG, "g");
      pivot(inner, part.origin);
      el.append(inner);
      return { outer: el, inner, turn: inner as SVGElement };
    };

    const addNode = (i: number, parent: Element) => {
      const [tag, baseAttrs] = nodes[i];
      const attrs = levels?.kind === "fill" && levels.node === i ? { ...baseAttrs, width: levels.max } : baseAttrs;
      const el = document.createElementNS(SVG, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`), String(v));
      const part = shapeParts.find((p) => covers(p, i));
      let host: Element = parent;
      const level = this.wrapLevel(levels, i);
      if (level) {
        parent.append(level);
        host = level;
      }
      if (part) {
        const order = part.nodes === "all" ? i : part.nodes.indexOf(i);
        if ("pathLength" in part.to) el.setAttribute("pathLength", "1");
        const width = "width" in part.to && tag === "rect";
        pivot(el, width ? [Number(attrs.x ?? 0), Number(attrs.y ?? 0) + Number(attrs.height ?? 0) / 2] : part.origin);
        movers.push({ el, part, node: [tag, attrs] as IconNode, order });
      }
      host.append(el);
    };

    const build = (indices: number[], parts: IconPart[], parent: Element) => {
      const used = new Set<number>();
      for (const i of indices) {
        if (used.has(i)) continue;
        const part = parts.find((p) => covers(p, i));
        if (!part) {
          used.add(i);
          addNode(i, parent);
          continue;
        }
        const members = indices.filter((j) => covers(part, j));
        members.forEach((j) => used.add(j));
        const g = document.createElementNS(SVG, "g");
        pivot(g, part.origin);
        parent.append(g);
        const { inner, turn } = splitTurn(part, g);
        movers.push({ el: g, turn, part, node: members.length === 1 ? nodes[members[0]] : undefined, order: 0 });
        build(
          members,
          parts.filter((p) => p !== part),
          inner
        );
      }
    };
    build(
      nodes.map((_, i) => i),
      groupParts,
      svg
    );

    this.channels = movers.flatMap(makeChannels);
    for (const c of this.channels) c.el.style.setProperty(cssProp(c.property), c.rest);
  }

  /** Wraps a level node so `value` can light, fill or turn it. */
  private wrapLevel(levels: IconLevels | undefined, i: number): SVGElement | null {
    if (!levels) return null;
    if (levels.kind === "steps") {
      const k = levels.nodes.indexOf(i);
      if (k < 0) return null;
      const g = document.createElementNS(SVG, "g");
      g.style.transition = "opacity 280ms ease";
      this.levelEls.push({ index: k, el: g });
      return g;
    }
    if (levels.node !== i) return null;
    const g = document.createElementNS(SVG, "g");
    g.style.transformBox = "view-box";
    g.style.transformOrigin = `${levels.origin[0]}px ${levels.origin[1]}px`;
    g.style.transition = `transform 420ms ${LEVEL_EASE}`;
    this.levelEls.push({ index: 0, el: g });
    return g;
  }

  private applyLevel() {
    const levels = this.icon?.levels;
    const raw = this.getAttribute("value");
    if (!levels || !this.levelEls.length) return;
    const fast = this.reduced ? "0ms" : "";
    for (const { el } of this.levelEls) if (fast) el.style.transitionDuration = fast;
    if (raw === null) {
      for (const { el } of this.levelEls) el.style.opacity = el.style.transform = "";
      return;
    }
    const v = Math.min(1, Math.max(0, Number(raw)));
    if (levels.kind === "steps") {
      const n = levels.nodes.length;
      for (const { index, el } of this.levelEls) el.style.opacity = String(v > index / n + 1e-6 ? 1 : LEVEL_DIM);
    } else if (levels.kind === "fill") {
      this.levelEls[0].el.style.transform = `scaleX(${v})`;
    } else {
      this.levelEls[0].el.style.transform = `rotate(${levels.from + (levels.to - levels.from) * v - levels.drawn}deg)`;
    }
  }

  /* ------------------------------ playing ------------------------------ */

  private engaged() {
    return this.sources.size > 0;
  }

  private activate(source: string) {
    const was = this.engaged();
    this.sources.add(source);
    if (this.reduced || !this.icon) return;
    if (this.icon.motion.mode === "once") this.playOnce();
    else if (!was) this.poseIn();
  }

  private deactivate(source: string) {
    if (!this.sources.delete(source)) return;
    if (this.icon?.motion.mode === "hold" && !this.engaged()) this.poseOut();
  }

  private stopAll() {
    for (const a of this.running) a.cancel();
    this.running = [];
    this.playing = false;
  }

  private playOnce() {
    if (this.playing || !this.channels.length) return;
    this.playing = true;
    const round = () => {
      const anims = this.channels
        .map((c) => {
          const spec = c.build(this.speed, "once");
          return spec ? c.el.animate(spec.keyframes, spec.options) : null;
        })
        .filter((a): a is Animation => Boolean(a));
      this.running = anims;
      Promise.all(anims.map((a) => a.finished))
        .then(() => {
          // Looping: the next round starts right away from its first keyframe.
          if (this.hasAttribute("loop") && this.engaged() && this.isConnected) return round();
          for (const a of anims) a.cancel();
          this.running = [];
          this.playing = false;
        })
        .catch(() => {
          this.playing = false;
        });
    };
    round();
  }

  private poseIn() {
    this.stopAll();
    const loop = this.hasAttribute("loop");
    const anims = this.channels
      .map((c) => {
        const spec = c.build(this.speed, "hold");
        if (!spec) return null;
        return c.el.animate(spec.keyframes, { ...spec.options, fill: "both" });
      })
      .filter((a): a is Animation => Boolean(a));
    this.running = anims;
    if (loop) {
      Promise.all(anims.map((a) => a.finished))
        .then(() => {
          if (!this.engaged()) return;
          this.poseOut(() => this.engaged() && this.poseIn());
        })
        .catch(() => {});
    }
  }

  private poseOut(after?: () => void) {
    const current = this.running;
    for (const a of current) {
      try {
        a.commitStyles();
      } catch {
        // Not rendered (display: none): the resting style is used instead.
      }
      a.cancel();
    }
    const speed = this.speed;
    const anims = this.channels.map((c) =>
      c.el.animate([{ [c.property]: c.rest }], { duration: POSE_OUT.duration / speed, easing: cssEase(POSE_OUT.ease), fill: "forwards" })
    );
    this.running = anims;
    Promise.all(anims.map((a) => a.finished))
      .then(() => {
        for (const c of this.channels) c.el.style.setProperty(cssProp(c.property), c.rest);
        for (const a of anims) a.cancel();
        if (this.running === anims) this.running = [];
        after?.();
      })
      .catch(() => {});
  }

  /* ------------------------------ triggers ----------------------------- */

  private detach() {
    for (const fn of this.cleanup) fn();
    this.cleanup = [];
    ["pointer-icon", "pointer-host", "focus", "tap", "view"].forEach((s) => this.sources.delete(s));
  }

  private attach() {
    const icon = this.icon;
    if (!icon) return;
    const trigger = this.getAttribute("trigger") ?? (icon.motion.toggle ? "none" : "auto");
    const on = (el: EventTarget, type: string, fn: (e: Event) => void) => {
      el.addEventListener(type, fn);
      this.cleanup.push(() => el.removeEventListener(type, fn));
    };
    const once = icon.motion.mode === "once";
    const tap = () => {
      if (once) {
        this.activate("tap");
        this.deactivate("tap");
        return;
      }
      this.activate("tap");
      window.setTimeout(() => this.deactivate("tap"), TAP_HOLD / this.speed);
    };

    if (trigger !== "none") {
      const host = trigger === "auto" ? (this.parentElement?.closest(TRIGGER_SELECTOR) as HTMLElement | null) : null;
      for (const el of host ? [host, this] : [this]) {
        const source = el === this ? "pointer-icon" : "pointer-host";
        on(el, "pointerenter", (e) => (e as PointerEvent).pointerType !== "touch" && this.activate(source));
        on(el, "pointerleave", (e) => (e as PointerEvent).pointerType !== "touch" && this.deactivate(source));
      }
      on(host ?? this, "pointerdown", (e) => {
        if ((e as PointerEvent).pointerType === "mouse") {
          if (once && !this.playing) tap();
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
          if (visible) this.activate("focus");
        });
        on(host, "focusout", (e) => {
          if (!host.contains((e as FocusEvent).relatedTarget as Node | null)) this.deactivate("focus");
        });
      }
    }

    const view = this.getAttribute("play-on-view");
    if (view !== null && typeof IntersectionObserver !== "undefined") {
      let played = false;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting || (played && view !== "always")) return;
          played = true;
          this.activate("view");
          if (once) this.deactivate("view");
          else window.setTimeout(() => this.deactivate("view"), 1100 / this.speed);
          if (view !== "always") observer.disconnect();
        },
        { threshold: 0.6 }
      );
      observer.observe(this);
      this.cleanup.push(() => observer.disconnect());
    }
  }
}

export { POSE_IN };
