import type { SVGAttributes } from "react";

/**
 * Where an icon listens for the pointer and keyboard focus.
 *
 * - `"auto"`: the nearest button, link, label, menu item, tab or element with
 *   `data-moticon-trigger` around the icon, so hovering or focusing the whole
 *   control plays it. Falls back to the icon itself when there is none.
 * - `"self"`: only the icon itself.
 * - `"none"`: never on its own. Play it with the `animate` prop or the ref.
 */
export type MoticonTrigger = "auto" | "self" | "none";

export interface MoticonIconProps
  extends Omit<SVGAttributes<SVGSVGElement>, "color" | "ref"> {
  /** Width and height in pixels (or any CSS length). Default `24`. */
  size?: number | string;
  /** Stroke color. Default `"currentColor"`. */
  color?: string;
  /** Stroke width in viewBox units. Default `2`. */
  strokeWidth?: number | string;
  /** What plays the icon. Default `"auto"`, or `"none"` on toggle icons. */
  trigger?: MoticonTrigger;
  /**
   * Plays the icon while `true`, whatever the pointer does. Use it to tie the
   * motion to your own state (loading, success, open).
   */
  animate?: boolean;
  /** @deprecated Same as `animate` (the name used by 0.2 previews). */
  force?: boolean;
  /** Repeat the motion for as long as the icon is active. Default `false`. */
  loop?: boolean;
  /** Playback rate: `2` is twice as fast, `0.5` half as fast. Default `1`. */
  speed?: number;
  /**
   * The level the icon shows, from 0 to 1, on icons that have levels: Wifi and
   * Signal light up their bars, Volume2 its waves, BatteryFull its cells,
   * Battery fills up and Gauge turns its needle. Changes glide into place.
   */
  value?: number;
  /**
   * Play once when at least 60% of the icon scrolls into view.
   * `"always"` plays again every time it comes back into view.
   */
  playOnView?: boolean | "always";
}

/** How an icon shows a `value`. Node indexes point into the icon's nodes. */
export type IconLevels =
  /** Each node lights up in turn; unlit ones dim. */
  | { kind: "steps"; nodes: readonly number[] }
  /** One node grows from `origin` along x, from nothing to `max` units wide. */
  | { kind: "fill"; node: number; max: number; origin: readonly [number, number] }
  /** One node turns around `origin`: `from` degrees at 0, `to` at 1; `drawn` is the angle the shape is drawn at. */
  | { kind: "turn"; node: number; origin: readonly [number, number]; from: number; to: number; drawn: number };

/** What a `ref` on an icon gives you. */
export interface MoticonHandle {
  /** Play the motion (it keeps going while active if `loop` is set). */
  start(): void;
  /** Let the motion finish and settle back to rest. */
  stop(): void;
  /** The rendered `<svg>` element. */
  readonly element: SVGSVGElement | null;
}

/** One SVG child of an icon: tag name and its attributes. */
export type IconNode = readonly [
  tag: "path" | "circle" | "line" | "rect" | "polyline" | "polygon" | "ellipse",
  attrs: Readonly<Record<string, string | number>>,
];

export type Easing =
  | "linear"
  | "easeIn"
  | "easeOut"
  | "easeInOut"
  | "circIn"
  | "circOut"
  | "circInOut"
  | "backIn"
  | "backOut"
  | "backInOut"
  | "anticipate"
  | readonly [number, number, number, number];

type MotionValueTarget = number | string | readonly (number | string)[];

/** A piece of an icon that moves, and how it moves. */
export interface IconPart {
  /** Indexes into the icon's nodes, or `"all"` for the whole icon. */
  nodes: readonly number[] | "all";
  /** Pivot point in viewBox units (24 x 24). Default: the icon's center. */
  origin?: readonly [number, number];
  /**
   * Values to animate to. Arrays are keyframes. In `"once"` icons the last
   * keyframe must land back on the resting value.
   */
  to: Readonly<Record<string, MotionValueTarget>>;
  /** Resting values, when they are not the usual 0 / 1 / drawn attribute. */
  from?: Readonly<Record<string, number | string>>;
  /** Seconds. Leave out in `"hold"` icons to use the built-in bouncy pose timing. */
  duration?: number;
  /** Seconds before this part starts. */
  delay?: number;
  /** Extra delay per node, so several nodes start one after another. */
  stagger?: number;
  ease?: Easing | readonly Easing[];
  times?: readonly number[];
  /** Per-value overrides, for example a quicker fade beside a longer draw. */
  values?: Readonly<
    Record<string, { duration?: number; delay?: number; ease?: Easing; times?: readonly number[] }>
  >;
}

export interface IconMotion {
  /**
   * - `"once"`: plays start to finish and lands back at rest, even if the
   *   pointer leaves halfway.
   * - `"hold"`: moves to a new pose while active and settles back after.
   */
  mode: "once" | "hold";
  parts: readonly IconPart[];
  /**
   * A two-state icon (menu and close, play and pause). It shows your state
   * instead of reacting to the pointer: it does not play on hover, focus or tap
   * unless you pass a `trigger`, and `animate` switches it to its second state.
   * Always a `"hold"` icon.
   */
  toggle?: boolean;
}
