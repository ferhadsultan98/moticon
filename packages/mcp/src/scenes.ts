/**
 * The scenes in @moticon/react/scenes: animated illustrations for empty,
 * success and error states. test/scenes.test.ts checks this list against
 * the package's exports, so it cannot drift.
 */
export interface SceneEntry {
  name: string;
  /** When to use it. */
  description: string;
  /** Words an agent might search with. */
  tags: string[];
}

export const scenes: SceneEntry[] = [
  { name: "SceneEmptyInbox", description: "Nothing in the inbox: a letter floats down into an empty tray.", tags: ["empty", "inbox", "mail", "messages", "no email"] },
  { name: "SceneNoResults", description: "No search results: the lens scans and comes up empty.", tags: ["empty", "search", "no results", "not found", "filter"] },
  { name: "SceneSuccess", description: "Done: a check draws in and confetti pops.", tags: ["success", "done", "complete", "confirmation", "saved"] },
  { name: "SceneError", description: "Something went wrong: the warning shakes and a spark flashes.", tags: ["error", "failure", "warning", "problem", "500"] },
  { name: "SceneOffline", description: "Offline: the signal drops while a dot keeps waiting.", tags: ["offline", "no connection", "network", "wifi", "disconnected"] },
  { name: "SceneUploading", description: "Uploading: the arrow keeps rising into the cloud.", tags: ["upload", "uploading", "sync", "cloud", "progress"] },
  { name: "SceneEmptyCart", description: "Nothing in the cart yet.", tags: ["empty", "cart", "shopping", "checkout", "ecommerce"] },
  { name: "SceneNoNotifications", description: "All quiet: notifications are off for the night.", tags: ["empty", "notifications", "alerts", "quiet", "bell"] },
  { name: "SceneEmptyFolder", description: "An empty folder, waiting for its first file.", tags: ["empty", "folder", "files", "documents", "upload"] },
  { name: "SceneNoMessages", description: "No messages yet: a bubble with typing dots.", tags: ["empty", "chat", "messages", "conversation", "comments"] },
  { name: "SceneSent", description: "Sent: the message is delivered and read.", tags: ["sent", "delivered", "email", "message", "success"] },
  { name: "SceneLocked", description: "Locked: you need access to see this.", tags: ["locked", "private", "permission", "access", "403"] },
  { name: "SceneWelcome", description: "A welcome: a wave and a little sparkle.", tags: ["welcome", "onboarding", "hello", "first run", "greeting"] },
];
