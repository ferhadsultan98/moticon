# @moticon/react

## 0.2.0

### Minor Changes

- b11cb95: Expressive motion, icons that play from their control, levels, 3D, and 15 new
  icons.
  
  - **Every motion rewritten**: each move winds up, overshoots and settles, and an
    icon's parts move a beat apart (a bell's clapper lags behind the bell). Most
    icons play once and land at rest even if the pointer leaves halfway; arrows,
    chevrons and toggles lean into a pose while active. Visible behaviour changes
    for all previously published icons.
  - **Plays from the control around it**: hovering, focusing or tapping the
    nearest button, link, label, menu item, tab (or any `data-moticon-trigger`
    element) plays the icon. New `trigger` prop: `"auto"` (default), `"self"`,
    `"none"`.
  - **New props**: `animate`, `loop`, `speed`, `value` (levels on Wifi, Signal,
    Volume2, Battery, BatteryFull and Gauge) and `playOnView`. `size` and
    `strokeWidth` also take strings, and any SVG attribute passes through.
  - **Ref**: `start()`, `stop()` and the SVG `element`.
  - **3D**: `@moticon/react/3d` exports every icon as a glossy, lit three.js
    shape with the same motion, plus `render3DImage` / `export3DModel` for PNG and
    GLB. `three` is an optional peer dependency, loaded only by that entry.
  - **Architecture**: each icon is data (its SVG nodes and motion parts) played by
    one runtime, `createIcon`, which is exported for custom icons. The
    `@moticon/react/registry` entry and its `capabilities` are unchanged.
  - **New icons** (15): Balloon, Bike, Bomb, Candle, Drum, Dumbbell, Guitar,
    Kite, Magnet, Metronome, Plane, Ship, Swing, Trumpet, Windmill — 343 total.
  - **Peer dependencies**: `react` is `^18.0.0 || ^19.0.0`, `motion` is
    `>=11 <14`, `three` (optional) is `>=0.160`. `engines.node` is `>=18`.
  - **Accessibility**: icons are hidden from screen readers unless given an
    `aria-label`, `aria-labelledby` or `role`, and stay still under reduced motion.
