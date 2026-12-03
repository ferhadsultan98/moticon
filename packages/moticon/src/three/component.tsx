"use client";

import {
  createElement,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type RefAttributes,
} from "react";
import type { MoticonIcon } from "../core/createIcon";
import type { MoticonTrigger } from "../core/types";
import { TRIGGER_SELECTOR } from "../core/trigger";
import { getStage, type Stage3D, type View3D, type ViewOptions } from "./stage";

/** Camera distance used everywhere, so stills and live shapes line up. */
const ZOOM = 1.05;

export interface Moticon3DProps extends Omit<HTMLAttributes<HTMLDivElement>, "color"> {
  /** Width and height in pixels (or any CSS length). Default `96`. */
  size?: number | string;
  /** Main color of the shape. Defaults to the icon's own color. */
  color?: string;
  /** Color of the icon's smallest part, like a bell's clapper. */
  accent?: string;
  /** Playback rate: `2` is twice as fast. Default `1`. */
  speed?: number;
  /** What plays the icon, as on the flat icons. Default `"auto"`, or `"none"` on toggle icons. */
  trigger?: MoticonTrigger;
  /** Plays the icon (and holds a pose) while `true`. */
  animate?: boolean;
  /** Play once when 60% of it scrolls into view; `"always"` plays every time. */
  playOnView?: boolean | "always";
  /** An image of the icon to show until the 3D shape is drawn. */
  poster?: string;
  /** Called once the 3D shape has been drawn. */
  onReady?: () => void;
}

/** What a `ref` on a 3D icon gives you. */
export interface Moticon3DHandle {
  /** Play the motion; pose icons lean in until `stop()`. */
  start(): void;
  /** Let a pose settle back to rest. */
  stop(): void;
  /** A transparent PNG of the icon at rest, in its current colors. */
  snapshot(size?: number): string | null;
  /** The icon at rest as a binary glTF (.glb) model, in its current colors. */
  glb(): Promise<ArrayBuffer | null>;
  /** The element the icon is drawn in. */
  readonly element: HTMLDivElement | null;
}

export type MoticonIcon3D = ForwardRefExoticComponent<Moticon3DProps & RefAttributes<Moticon3DHandle>> & {
  /** The flat icon this shape is built from. */
  readonly icon: MoticonIcon;
  /** Default colors. */
  readonly colors: { readonly color: string; readonly accent: string };
};

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

function options(icon: MoticonIcon, color: string, accent: string, speed = 1): ViewOptions {
  return { nodes: icon.nodes, motion: icon.motion, color, accent, speed, float: false, zoom: ZOOM };
}

/** Builds the 3D component for a flat icon, with its default colors. */
export function create3DIcon(icon: MoticonIcon, color: string, accent: string): MoticonIcon3D {
  const Icon3D = forwardRef<Moticon3DHandle, Moticon3DProps>(function Icon3D(
    {
      size = 96,
      color: colorProp,
      accent: accentProp,
      speed = 1,
      trigger = icon.motion.toggle ? "none" : "auto",
      animate,
      playOnView,
      poster,
      onReady,
      style,
      ...rest
    },
    ref
  ) {
    const el = useRef<HTMLDivElement>(null);
    const view = useRef<View3D | null>(null);
    const stage = useRef<Stage3D | null>(null);
    const [built, setBuilt] = useState(false);
    const [ready, setReady] = useState(false);
    const onReadyRef = useRef(onReady);
    onReadyRef.current = onReady;
    const mainColor = colorProp ?? color;
    const accentColor = accentProp ?? (colorProp ? colorProp : accent);

    const play = () => {
      if (reducedMotion()) return;
      view.current?.play();
      view.current?.setActive(true);
    };
    const release = () => view.current?.setActive(false);

    useImperativeHandle(ref, () => ({
      start: play,
      stop: release,
      snapshot: (px = 1024) => (view.current && stage.current ? stage.current.snapshot(view.current, px) : null),
      glb: async () => (view.current && stage.current ? stage.current.glb(view.current.options) : null),
      get element() {
        return el.current;
      },
    }));

    // Register with the shared renderer; the shape is built on the next frames.
    useEffect(() => {
      const s = getStage();
      if (!s || !el.current) return;
      stage.current = s;
      const v = s.register(el.current, options(icon, mainColor, accentColor, speed));
      view.current = v;
      v.onBuilt = () => {
        setBuilt(true);
        requestAnimationFrame(() => onReadyRef.current?.());
      };
      setReady(true);
      return () => {
        s.unregister(v);
        view.current = null;
        setReady(false);
        setBuilt(false);
      };
      // Colors and speed update in place below.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      view.current?.setColors(mainColor, accentColor);
    }, [mainColor, accentColor, ready]);

    useEffect(() => {
      if (view.current) view.current.options.speed = speed;
    }, [speed, ready]);

    useEffect(() => {
      if (!ready || animate === undefined) return;
      if (animate) play();
      else release();
    }, [animate, ready]);

    // Pointer, keyboard focus and taps on the control around the icon.
    useEffect(() => {
      const node = el.current;
      if (!node || !ready || trigger === "none") return;
      const host = trigger === "auto" ? (node.parentElement?.closest<HTMLElement>(TRIGGER_SELECTOR) ?? node) : node;
      const enter = (e: PointerEvent) => {
        if (e.pointerType !== "touch") play();
      };
      const leave = (e: PointerEvent) => {
        if (e.pointerType !== "touch") release();
      };
      const down = (e: PointerEvent) => {
        if (e.pointerType === "mouse") return;
        play();
        window.setTimeout(release, 900);
      };
      const focus = () => {
        let visible = true;
        try {
          visible = host.matches(":focus-visible");
        } catch {
          visible = true;
        }
        if (visible) play();
      };
      host.addEventListener("pointerenter", enter);
      host.addEventListener("pointerleave", leave);
      host.addEventListener("pointerdown", down);
      host.addEventListener("focusin", focus);
      host.addEventListener("focusout", release);
      return () => {
        host.removeEventListener("pointerenter", enter);
        host.removeEventListener("pointerleave", leave);
        host.removeEventListener("pointerdown", down);
        host.removeEventListener("focusin", focus);
        host.removeEventListener("focusout", release);
      };
    }, [trigger, ready]);

    useEffect(() => {
      const node = el.current;
      if (!node || !ready || !playOnView || typeof IntersectionObserver === "undefined") return;
      let seen = false;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          if (playOnView === "always" || !seen) {
            play();
            window.setTimeout(release, 900);
          }
          seen = true;
        },
        { threshold: 0.6 }
      );
      observer.observe(node);
      return () => observer.disconnect();
    }, [playOnView, ready]);

    const label = rest["aria-label"] || rest["aria-labelledby"];
    const dimension = typeof size === "number" ? `${size}px` : size;
    const box: CSSProperties = { position: "relative", display: "inline-block", width: dimension, height: dimension, ...style };

    return createElement(
      "div",
      {
        ref: el,
        "data-moticon-3d": "",
        role: label ? "img" : undefined,
        "aria-hidden": label ? undefined : true,
        ...rest,
        style: box,
      },
      poster
        ? createElement("img", {
            src: poster,
            alt: "",
            "aria-hidden": true,
            draggable: false,
            decoding: "async",
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              opacity: built ? 0 : 1,
              transition: "opacity 300ms ease",
            } satisfies CSSProperties,
          })
        : null
    );
  });

  return Object.assign(Icon3D, { icon, colors: { color, accent } }) as unknown as MoticonIcon3D;
}

/**
 * A transparent image of a 3D icon at rest. Returns a data URL, or null when
 * the browser cannot draw WebGL.
 */
export function render3DImage(
  Icon: MoticonIcon3D,
  {
    size = 1024,
    color,
    accent,
    type = "image/png",
    quality = 0.92,
  }: { size?: number; color?: string; accent?: string; type?: "image/png" | "image/webp"; quality?: number } = {}
) {
  const s = getStage();
  if (!s) return null;
  const main = color ?? Icon.colors.color;
  return s.still(options(Icon.icon, main, accent ?? (color ? color : Icon.colors.accent)), size, type, quality);
}

/** A 3D icon at rest as a binary glTF (.glb) model, about one unit tall. */
export async function export3DModel(Icon: MoticonIcon3D, { color, accent }: { color?: string; accent?: string } = {}) {
  const s = getStage();
  if (!s) return null;
  const main = color ?? Icon.colors.color;
  return s.glb(options(Icon.icon, main, accent ?? (color ? color : Icon.colors.accent)));
}
