---
"@moticon/react": minor
"@moticon/mcp": minor
---

72 new icons, 415 in total, flat and in 3D, and scenes.

- `@moticon/react/scenes`: 13 animated illustrations for empty, success and error states (`SceneEmptyInbox`, `SceneNoResults`, `SceneSuccess`, `SceneError`, `SceneOffline`, `SceneUploading`, `SceneEmptyCart`, `SceneNoNotifications`, `SceneEmptyFolder`, `SceneNoMessages`, `SceneSent`, `SceneLocked`, `SceneWelcome`), built from the icons with their own motion. `createScene` builds your own.
- The registry has `added`: the version that first shipped each icon.

- 30 toggle icons switch between two states and follow your state instead of the pointer: `MenuToggle`, `PlayToggle`, `EyeToggle`, `VolumeToggle`, `MicToggle`, `BellToggle`, `ThemeToggle`, `LockToggle`, `CopyToggle`, `HeartToggle`, `StarToggle`, `BookmarkToggle`, `PlusToggle`, `ChevronToggle`, `CheckboxToggle`, `WifiToggle`, `VideoToggle`, `CameraToggle`, `PinToggle`, `CloudToggle`, `LightbulbToggle`, `ThumbsUpToggle`, `SidebarToggle`, `FullscreenToggle`, `FolderToggle`, `CircleCheckToggle`, `PlusMinusToggle`, `SearchToggle`, `ViewToggle` and `LinkToggle`. Use `<MenuToggle animate={open} />`; their default `trigger` is `"none"`.
- 17 loaders that repeat without a seam: `LoaderCircle`, `LoaderPinwheel`, `CircleDashed`, `Ellipsis`, `EllipsisVertical`, `AudioLines`, `AudioWaveform`, `Radar`, `RadioTower`, `CircleDot`, `RotateCw`, `RotateCcw`, `FolderSync`, `CloudUpload`, `CloudDownload`, `HardDriveUpload`, `HardDriveDownload`.
- 25 reactions that play once: `HeartBurst`, `HeartCrack`, `HeartPlus`, `HandHeart`, `PartyPopper`, `BellDot`, `Laugh`, `Frown`, `Angry`, `Meh`, `Annoyed`, `SmilePlus`, `Hand`, `HandMetal`, `Sparkle`, `Crown`, `CheckCheck`, `UserCheck`, `MessageCircleHeart`, `MessageSquareHeart`, `MessageCircleMore`, `MessageCircleQuestion`, `Ghost`, `Bot`, `Megaphone`.
- `IconMotion.toggle` marks a two-state icon, and the registry's `trigger` can now be `"state"`.
- 3D icons now start with a part hidden when its resting value says so (a toggle's second state).
- With `loop`, a one-shot icon starts its next round on the very next frame instead of pausing a frame at rest, so spinners turn without a hitch.
- MCP: `get_icon` returns `usage` (React, web component, Lottie file and markers, 3D) and explains toggles and loaders; new `list_scenes` tool; `search_icons` accepts `trigger: "state"` for toggles.
