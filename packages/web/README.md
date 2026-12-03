# @moticon/web

The [moticon](https://moticon-web.vercel.app) icons as a `<moticon-icon>` custom element, for plain HTML, Vue, Svelte, Angular, Astro and any other framework. It draws the same SVG and plays the same motion as [`@moticon/react`](https://www.npmjs.com/package/@moticon/react), with the browser's own Web Animations API and no dependencies.

```sh
npm install @moticon/web
```

## Use it

Register the icons you use, then write the element:

```js
import { register, Bell, MenuToggle } from "@moticon/web";

register(Bell, MenuToggle);
```

```html
<button>
  <moticon-icon name="Bell"></moticon-icon>
  Notifications
</button>
```

Only the icons you import end up in your bundle. To register all of them at once, import `@moticon/web/all` instead.

Without a build step, load it from a CDN as a module:

```html
<script type="module" src="https://unpkg.com/@moticon/web/dist/all.js"></script>

<moticon-icon name="Rocket" size="32"></moticon-icon>
```

## Attributes

| attribute | default | what it does |
| --- | --- | --- |
| `name` | | the icon, as in `@moticon/react`: `Bell`, `MenuToggle` |
| `size` | `24` | width and height, any CSS length |
| `color` | `currentColor` | stroke color |
| `stroke-width` | `2` | stroke width in 24 × 24 units |
| `trigger` | `auto` | `auto`: the button or link around it; `self`: the icon only; `none`: only `active` |
| `active` | | plays while present; a pose icon or toggle stays in its second state |
| `loop` | | keeps repeating while active |
| `speed` | `1` | `2` is twice as fast |
| `value` | | `0` to `1` on icons that show a level (Wifi, Signal, Volume2, Battery, BatteryFull, Gauge) |
| `play-on-view` | | plays once when it scrolls into view; `"always"` every time |
| `aria-label` | | gives the icon a name for screen readers; without it the icon is hidden from them |

The element also has an `active` property and `start()` and `stop()` methods. Icons respect `prefers-reduced-motion`.

## Toggle icons

Icons named `…Toggle` show your state instead of reacting to the pointer:

```html
<button aria-label="Menu" aria-expanded="false">
  <moticon-icon name="MenuToggle"></moticon-icon>
</button>
<script type="module">
  const button = document.querySelector("button");
  const icon = button.querySelector("moticon-icon");
  button.addEventListener("click", () => {
    icon.active = !icon.active;
    button.setAttribute("aria-expanded", String(icon.active));
  });
</script>
```

## Frameworks

**Vue.** Tell Vue's compiler that tags with a dash are custom elements (in `vite.config`, the Vue plugin's `template.compilerOptions.isCustomElement: (tag) => tag.includes("-")`), then:

```vue
<moticon-icon name="MenuToggle" :active="open" />
```

**Svelte.** Custom elements work as they are:

```svelte
<moticon-icon name="MenuToggle" active={open} />
```

**Angular.** Add `CUSTOM_ELEMENTS_SCHEMA` to the component's `schemas`, then bind the property:

```html
<moticon-icon name="MenuToggle" [active]="open"></moticon-icon>
```

**React** has its own package with typed components: [`@moticon/react`](https://www.npmjs.com/package/@moticon/react).

## License

MIT
