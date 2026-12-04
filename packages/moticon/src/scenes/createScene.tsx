"use client";

import {
  createElement,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type RefAttributes,
} from "react";
import { useReducedMotion } from "motion/react";
import type { MoticonIcon } from "../core/createIcon";
import type { MoticonHandle } from "../core/types";

/**
 * Scenes: small animated illustrations for empty, success and error states,
 * built from moticon icons. Each layer is a real icon with its own motion,
 * placed on a 120 × 120 stage and played in a short choreography.
 */

/** One icon in a scene. Positions and sizes are on a 120 × 120 stage. */
export interface SceneLayer {
  icon: MoticonIcon;
  /** Center of the icon on the stage. */
  x: number;
  y: number;
  size: number;
  /** "main" uses the scene color, "accent" the accent, "muted" a faded main color. */
  tone?: "main" | "accent" | "muted";
  /** Seconds after the scene starts. */
  delay?: number;
  /** Keep this layer moving while the scene plays (a loader, a floating dot). */
  loop?: boolean;
  strokeWidth?: number;
  /** Holds a pose or a toggle's second state while the scene is on screen. */
  hold?: boolean;
}

export interface MoticonSceneProps extends Omit<HTMLAttributes<HTMLDivElement>, "color"> {
  /** Width and height in pixels (or any CSS length). Default `160`. */
  size?: number | string;
  /** Main stroke color. Default `"currentColor"`. */
  color?: string;
  /** Color of the smaller, secondary icons and the backdrop. Default a calm green. */
  accent?: string;
  /** Plays when it scrolls into view (default) or only through the ref. */
  autoPlay?: boolean;
  /** Plays again on hover. Default `true`. */
  replayOnHover?: boolean;
}

export interface MoticonSceneHandle {
  play(): void;
}

export type MoticonScene = ForwardRefExoticComponent<MoticonSceneProps & RefAttributes<MoticonSceneHandle>> & {
  readonly layers: readonly SceneLayer[];
};

const STAGE = 120;

export function createScene(displayName: string, layers: readonly SceneLayer[]): MoticonScene {
  const Scene = forwardRef<MoticonSceneHandle, MoticonSceneProps>(function MoticonScene(
    { size = 160, color = "currentColor", accent = "#18c37a", autoPlay = true, replayOnHover = true, style, ...rest },
    ref
  ) {
    const root = useRef<HTMLDivElement>(null);
    const handles = useRef<(MoticonHandle | null)[]>([]);
    const timers = useRef<number[]>([]);
    const reduced = useReducedMotion();

    const play = useCallback(() => {
      if (reduced) return;
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
      layers.forEach((layer, i) => {
        timers.current.push(
          window.setTimeout(() => {
            const h = handles.current[i];
            if (!h) return;
            h.start();
            // One-shot layers stop at once (the motion still finishes); held layers stay.
            if (!layer.loop && !layer.hold) h.stop();
          }, (layer.delay ?? 0) * 1000)
        );
      });
    }, [reduced]);

    useImperativeHandle(ref, () => ({ play }), [play]);

    useEffect(() => {
      const el = root.current;
      if (!el || !autoPlay || typeof IntersectionObserver === "undefined") return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            play();
            observer.disconnect();
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [autoPlay, play]);

    useEffect(() => {
      const pending = timers.current;
      return () => pending.forEach((t) => window.clearTimeout(t));
    }, []);

    const box: CSSProperties = { position: "relative", display: "inline-block", width: size, height: size, ...style };

    return (
      <div
        ref={root}
        role="img"
        aria-hidden={rest["aria-label"] ? undefined : true}
        onPointerEnter={replayOnHover ? play : undefined}
        style={box}
        {...rest}
      >
        <svg viewBox={`0 0 ${STAGE} ${STAGE}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
          <circle cx="60" cy="58" r="44" fill={accent} opacity="0.12" />
          <ellipse cx="60" cy="104" rx="30" ry="4" fill={color === "currentColor" ? "currentColor" : color} opacity="0.08" />
        </svg>
        {layers.map((layer, i) => {
          const tone = layer.tone ?? "main";
          const layerColor = tone === "accent" ? accent : color;
          const pos: CSSProperties = {
            position: "absolute",
            left: `${((layer.x - layer.size / 2) / STAGE) * 100}%`,
            top: `${((layer.y - layer.size / 2) / STAGE) * 100}%`,
            width: `${(layer.size / STAGE) * 100}%`,
            height: `${(layer.size / STAGE) * 100}%`,
            opacity: tone === "muted" ? 0.4 : 1,
          };
          return (
            <span key={i} style={pos}>
              {createElement(layer.icon, {
                ref: (h: MoticonHandle | null) => {
                  handles.current[i] = h;
                },
                size: "100%",
                color: layerColor,
                strokeWidth: layer.strokeWidth ?? (layer.size > 40 ? 1.5 : 2),
                trigger: "none",
                loop: layer.loop,
              })}
            </span>
          );
        })}
      </div>
    );
  });
  Scene.displayName = displayName;
  return Object.assign(Scene, { layers });
}
