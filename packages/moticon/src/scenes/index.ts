import { createScene } from "./createScene";
import { AlertTriangle } from "../icons/AlertTriangle";
import { Bell } from "../icons/Bell";
import { BellOff } from "../icons/BellOff";
import { CheckCheck } from "../icons/CheckCheck";
import { CheckCircle } from "../icons/CheckCircle";
import { CloudUpload } from "../icons/CloudUpload";
import { Ellipsis } from "../icons/Ellipsis";
import { Folder } from "../icons/Folder";
import { Hand } from "../icons/Hand";
import { Inbox } from "../icons/Inbox";
import { LoaderCircle } from "../icons/LoaderCircle";
import { Lock } from "../icons/Lock";
import { Mail } from "../icons/Mail";
import { MessageCircle } from "../icons/MessageCircle";
import { Moon } from "../icons/Moon";
import { Package } from "../icons/Package";
import { PartyPopper } from "../icons/PartyPopper";
import { Search } from "../icons/Search";
import { ShoppingCart } from "../icons/ShoppingCart";
import { Sparkle } from "../icons/Sparkle";
import { Sparkles } from "../icons/Sparkles";
import { WifiOff } from "../icons/WifiOff";
import { X } from "../icons/X";
import { Zap } from "../icons/Zap";

export { createScene } from "./createScene";
export type { MoticonScene, MoticonSceneHandle, MoticonSceneProps, SceneLayer } from "./createScene";

/** Nothing in the inbox: a letter floats down into an empty tray. */
export const SceneEmptyInbox = /* @__PURE__ */ createScene("SceneEmptyInbox", [
  { icon: Inbox, x: 60, y: 62, size: 56 },
  { icon: Mail, x: 88, y: 30, size: 22, tone: "accent", delay: 0.25 },
  { icon: Sparkle, x: 30, y: 30, size: 12, tone: "muted", delay: 0.5 },
]);

/** No search results: the lens scans and comes up empty. */
export const SceneNoResults = /* @__PURE__ */ createScene("SceneNoResults", [
  { icon: Search, x: 56, y: 58, size: 56 },
  { icon: X, x: 88, y: 30, size: 18, tone: "accent", delay: 0.45 },
  { icon: Sparkle, x: 28, y: 34, size: 12, tone: "muted", delay: 0.7 },
]);

/** Done: a check draws in and confetti pops. */
export const SceneSuccess = /* @__PURE__ */ createScene("SceneSuccess", [
  { icon: CheckCircle, x: 60, y: 60, size: 56 },
  { icon: PartyPopper, x: 90, y: 30, size: 24, tone: "accent", delay: 0.4 },
  { icon: Sparkles, x: 28, y: 32, size: 18, tone: "accent", delay: 0.6 },
]);

/** Something went wrong: the warning shakes and a spark flashes. */
export const SceneError = /* @__PURE__ */ createScene("SceneError", [
  { icon: AlertTriangle, x: 60, y: 60, size: 56 },
  { icon: Zap, x: 90, y: 30, size: 20, tone: "accent", delay: 0.3 },
  { icon: Sparkle, x: 28, y: 36, size: 12, tone: "muted", delay: 0.5 },
]);

/** Offline: the signal drops while a dot keeps waiting. */
export const SceneOffline = /* @__PURE__ */ createScene("SceneOffline", [
  { icon: WifiOff, x: 60, y: 60, size: 56 },
  { icon: Ellipsis, x: 60, y: 96, size: 22, tone: "accent", delay: 0.3, loop: true },
]);

/** Uploading: the arrow keeps rising into the cloud. */
export const SceneUploading = /* @__PURE__ */ createScene("SceneUploading", [
  { icon: CloudUpload, x: 60, y: 58, size: 56, loop: true },
  { icon: LoaderCircle, x: 90, y: 30, size: 18, tone: "accent", loop: true },
]);

/** Nothing in the cart yet. */
export const SceneEmptyCart = /* @__PURE__ */ createScene("SceneEmptyCart", [
  { icon: ShoppingCart, x: 58, y: 62, size: 54 },
  { icon: Package, x: 90, y: 30, size: 20, tone: "accent", delay: 0.35 },
  { icon: Sparkle, x: 28, y: 34, size: 12, tone: "muted", delay: 0.6 },
]);

/** All quiet: notifications are off for the night. */
export const SceneNoNotifications = /* @__PURE__ */ createScene("SceneNoNotifications", [
  { icon: BellOff, x: 60, y: 62, size: 54 },
  { icon: Moon, x: 90, y: 30, size: 20, tone: "accent", delay: 0.4 },
]);

/** An empty folder, waiting for its first file. */
export const SceneEmptyFolder = /* @__PURE__ */ createScene("SceneEmptyFolder", [
  { icon: Folder, x: 60, y: 62, size: 56 },
  { icon: Sparkle, x: 88, y: 30, size: 14, tone: "accent", delay: 0.3 },
  { icon: Sparkle, x: 30, y: 36, size: 10, tone: "muted", delay: 0.55 },
]);

/** No messages yet: a bubble with typing dots. */
export const SceneNoMessages = /* @__PURE__ */ createScene("SceneNoMessages", [
  { icon: MessageCircle, x: 60, y: 60, size: 56 },
  { icon: Ellipsis, x: 60, y: 60, size: 24, tone: "accent", delay: 0.3, loop: true },
]);

/** Sent: the message is delivered and read. */
export const SceneSent = /* @__PURE__ */ createScene("SceneSent", [
  { icon: Mail, x: 58, y: 60, size: 54 },
  { icon: CheckCheck, x: 90, y: 32, size: 22, tone: "accent", delay: 0.35 },
]);

/** Locked: you need access to see this. */
export const SceneLocked = /* @__PURE__ */ createScene("SceneLocked", [
  { icon: Lock, x: 60, y: 60, size: 54 },
  { icon: Sparkle, x: 90, y: 30, size: 14, tone: "accent", delay: 0.3 },
]);

/** A welcome: a wave and a little sparkle. */
export const SceneWelcome = /* @__PURE__ */ createScene("SceneWelcome", [
  { icon: Hand, x: 58, y: 60, size: 56 },
  { icon: Sparkles, x: 90, y: 30, size: 20, tone: "accent", delay: 0.3 },
  { icon: Bell, x: 28, y: 36, size: 14, tone: "muted", delay: 0.6 },
]);
