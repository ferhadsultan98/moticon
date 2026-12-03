# @moticon/lottie

The [moticon](https://moticon-web.vercel.app) icons as Lottie animations, for apps that don't run React: iOS, Android, Flutter, React Native and plain web pages.

Each file is generated from the same motion as [`@moticon/react`](https://www.npmjs.com/package/@moticon/react), so a bell rings the same way on a phone as it does on the site. Every icon is compared frame by frame with the React version before release.

```sh
npm install @moticon/lottie
```

You can also take single files straight from the package on a CDN, for example `https://unpkg.com/@moticon/lottie/lottie/Bell.json`, or download them from each icon's page on the site.

## What's in a file

- `lottie/<Name>.json`: one icon, 24 × 24, 60 fps, drawn with a 2 px round stroke.
- `index.json`: every icon with its mode, frame count, markers, category and tags.

Frame 0 is the icon at rest, so a player that isn't playing shows the plain icon.

Most icons play once and return to rest. They have one marker:

| marker | frames | use |
| --- | --- | --- |
| `play` | the whole animation | on tap, or when something happens |

Some icons hold a pose while they are pressed or active (an arrow leans forward), and the toggle icons (`MenuToggle`, `PlayToggle`, `ThemeToggle` and the rest) switch to a second state. They have two markers:

| marker | use |
| --- | --- |
| `in` | press down or turn on: the icon moves into its pose and stays |
| `out` | release or turn off: it settles back to rest |

## Color

Every stroke and fill reads one color slot, `color`, black by default. Players that support Lottie slots (the dotLottie players below) can change it at runtime, with each channel from 0 to 1.

## Use it

The snippets below use the official dotLottie players from LottieFiles, which read `.json` files and support markers and slots. Take the current version of each player from its docs.

### Web

```sh
npm install @lottiefiles/dotlottie-web @moticon/lottie
```

```js
import { DotLottie } from "@lottiefiles/dotlottie-web";
import bell from "@moticon/lottie/Bell.json";

const icon = new DotLottie({
  canvas: document.querySelector("#bell"),
  data: bell,
  autoplay: false,
  loop: false,
});

icon.setColorSlot("color", [0.15, 0.39, 0.92, 1]);
button.addEventListener("click", () => {
  icon.setMarker("play");
  icon.play();
});
```

React apps can use `@moticon/react` directly; it is lighter and follows the button or link the icon sits in.

### Android (Jetpack Compose)

Put the file in `src/main/assets/` and add the player from Maven Central (`com.lottiefiles:dotlottie-android`).

```kotlin
val controller = remember { DotLottieController() }

DotLottieAnimation(
    source = DotLottieSource.Asset("Bell.json"),
    autoplay = false,
    loop = false,
    controller = controller,
    modifier = Modifier.size(24.dp),
)

// on tap
controller.setMarker("play")
controller.play()
```

### iOS (SwiftUI)

Add the package `https://github.com/LottieFiles/dotlottie-ios` with Swift Package Manager and put `Bell.json` in your app bundle.

```swift
import DotLottie

let bell = DotLottieAnimation(fileName: "Bell", config: AnimationConfig(autoplay: false, loop: false))

bell.view().frame(width: 24, height: 24)

// on tap
bell.setMarker(marker: "play")
bell.play()
```

### Flutter

```sh
flutter pub add dotlottie_flutter
```

Declare the file under `assets` in `pubspec.yaml`, then:

```dart
DotLottieView(
  source: 'assets/moticon/Bell.json',
  sourceType: 'asset',
  autoplay: false,
  loop: false,
  onViewCreated: (controller) => _bell = controller,
)

// on tap
await _bell?.setMarker('play');
await _bell?.play();
```

### React Native

```sh
npm install @lottiefiles/dotlottie-react-native
```

```tsx
import { DotLottie, type Dotlottie } from "@lottiefiles/dotlottie-react-native";

const bell = useRef<Dotlottie>(null);

<DotLottie
  ref={bell}
  source={{ uri: "https://unpkg.com/@moticon/lottie/lottie/Bell.json" }}
  autoplay={false}
  loop={false}
  style={{ width: 24, height: 24 }}
/>

// on press
bell.current?.setMarker("play");
bell.current?.play();
```

### Hold icons

For an icon with `in` and `out` markers, play `in` when the control is pressed or turned on and `out` when it is released or turned off:

```js
icon.setMarker("in");
icon.play();
// later
icon.setMarker("out");
icon.play();
```

## Other Lottie players

The files are standard Lottie JSON (shape layers, trim paths, no images or expressions), so other players such as lottie-web, lottie-ios, lottie-android and lottie-react-native render them too. Not every player reads slots; where one doesn't, recolor with that player's own color tools.

## License

MIT
