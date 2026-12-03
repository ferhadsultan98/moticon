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

/** A piece of an icon that moves, and how it moves (the same shape as in @moticon/react). */
export interface IconPart {
  nodes: readonly number[] | "all";
  origin?: readonly [number, number];
  to: Readonly<Record<string, number | string | readonly (number | string)[]>>;
  from?: Readonly<Record<string, number | string>>;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: Easing | readonly Easing[];
  times?: readonly number[];
  values?: Readonly<Record<string, { duration?: number; delay?: number; ease?: Easing; times?: readonly number[] }>>;
}

export interface IconMotion {
  mode: "once" | "hold";
  parts: readonly IconPart[];
  toggle?: boolean;
}

export type IconLevels =
  | { kind: "steps"; nodes: readonly number[] }
  | { kind: "fill"; node: number; max: number; origin: readonly [number, number] }
  | { kind: "turn"; node: number; origin: readonly [number, number]; from: number; to: number; drawn: number };

/** Everything the element needs to draw and play one icon. */
export interface MoticonData {
  readonly name: string;
  readonly nodes: readonly IconNode[];
  readonly motion: IconMotion;
  readonly levels?: IconLevels;
}
