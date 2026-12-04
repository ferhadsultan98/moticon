/**
 * The app each platform preview pretends to be, picked by the icon's
 * category: a real app name, the sections of its tab bar and the rows of its
 * main list, each with the icon a real app would put there.
 */
export interface PlatformApp {
  app: string;
  /** Title of the screen the icon sits on. */
  screen: string;
  /** Rows of the screen's list: [icon name, label, detail]. */
  rows: [string, string, string][];
  /** Tab bar sections: [icon name, label]. The first is the current screen. */
  tabs: [string, string][];
}

const APPS: Record<string, PlatformApp> = {
  Communication: {
    app: "Messages",
    screen: "Inbox",
    rows: [["MessageCircle", "Design team", "See you at 3"], ["Phone", "Missed call", "Ana · 2 min ago"], ["Mail", "Weekly report", "Attached"]],
    tabs: [["MessageCircle", "Chats"], ["Phone", "Calls"], ["Users", "Contacts"], ["Settings", "Settings"]],
  },
  "Interface & Actions": {
    app: "Notes",
    screen: "All notes",
    rows: [["FileText", "Project plan", "Edited today"], ["ListChecks", "Groceries", "6 items"], ["Bookmark", "Reading list", "12 links"]],
    tabs: [["Home", "Notes"], ["Search", "Search"], ["Share", "Shared"], ["User", "Profile"]],
  },
  "Arrows & Navigation": {
    app: "Maps",
    screen: "Directions",
    rows: [["Navigation", "Home", "18 min"], ["MapPin", "Office", "24 min"], ["Clock", "Recent", "Café Nero"]],
    tabs: [["Compass", "Explore"], ["Bookmark", "Saved"], ["Route", "Trips"], ["User", "Profile"]],
  },
  "Media & Entertainment": {
    app: "Music",
    screen: "Library",
    rows: [["Music", "Playlists", "24"], ["Headphones", "Podcasts", "8 new"], ["Radio", "Radio", "Live"]],
    tabs: [["Home", "Home"], ["Search", "Search"], ["Music", "Library"], ["User", "Profile"]],
  },
  "Devices & Tech": {
    app: "Devices",
    screen: "My devices",
    rows: [["Smartphone", "This phone", "Connected"], ["Monitor", "Studio display", "Asleep"], ["Watch", "Watch", "82%"]],
    tabs: [["Smartphone", "Devices"], ["Wifi", "Network"], ["Bluetooth", "Bluetooth"], ["Settings", "Settings"]],
  },
  "Files & Documents": {
    app: "Files",
    screen: "Recents",
    rows: [["FileText", "Contract.pdf", "2.4 MB"], ["Image", "Moodboard.png", "1.1 MB"], ["Folder", "Invoices", "18 files"]],
    tabs: [["Clock", "Recents"], ["Users", "Shared"], ["Folder", "Browse"], ["Settings", "Settings"]],
  },
  "Weather & Nature": {
    app: "Weather",
    screen: "Today",
    rows: [["Sun", "Now", "21°"], ["Cloud", "Afternoon", "18°"], ["CloudRain", "Tonight", "Rain · 14°"]],
    tabs: [["Sun", "Forecast"], ["Map", "Map"], ["MapPin", "Places"], ["Settings", "Settings"]],
  },
  "Status & Alerts": {
    app: "Activity",
    screen: "Alerts",
    rows: [["Shield", "Security check", "All good"], ["RefreshCw", "Update ready", "Version 4.2"], ["Bell", "Reminders", "2 today"]],
    tabs: [["Home", "Home"], ["Bell", "Alerts"], ["Search", "Search"], ["Settings", "Settings"]],
  },
  "Commerce & Finance": {
    app: "Wallet",
    screen: "Wallet",
    rows: [["CreditCard", "Visa ·· 4821", "€1,240"], ["Banknote", "Transfers", "3 pending"], ["PiggyBank", "Savings", "€8,300"]],
    tabs: [["Wallet", "Wallet"], ["ShoppingBag", "Shop"], ["TrendingUp", "Invest"], ["User", "Profile"]],
  },
  "Security & Access": {
    app: "Passwords",
    screen: "Vault",
    rows: [["Key", "Passwords", "128"], ["Shield", "Security", "No issues"], ["Fingerprint", "Face & Touch ID", "On"]],
    tabs: [["Lock", "Vault"], ["ShieldAlert", "Alerts"], ["Key", "Keys"], ["Settings", "Settings"]],
  },
  "Health & Science": {
    app: "Health",
    screen: "Summary",
    rows: [["HeartPulse", "Heart rate", "72 bpm"], ["Activity", "Steps", "8,412"], ["Pill", "Medication", "1 left today"]],
    tabs: [["Activity", "Summary"], ["Search", "Browse"], ["Stethoscope", "Care"], ["User", "Profile"]],
  },
  "Food & Drink": {
    app: "Recipes",
    screen: "Today’s menu",
    rows: [["Coffee", "Breakfast", "Oat latte"], ["Salad", "Lunch", "Greek salad"], ["Soup", "Dinner", "Tomato soup"]],
    tabs: [["ChefHat", "Recipes"], ["Search", "Search"], ["Bookmark", "Saved"], ["User", "Profile"]],
  },
  "Objects & Tools": {
    app: "Toolbox",
    screen: "Tools",
    rows: [["Ruler", "Measure", "AR"], ["Wrench", "Repairs", "2 open"], ["Hammer", "Projects", "Kitchen shelf"]],
    tabs: [["Home", "Home"], ["Wrench", "Tools"], ["ShoppingCart", "Shop"], ["User", "Profile"]],
  },
  "People & Body": {
    app: "Contacts",
    screen: "People",
    rows: [["Users", "Family", "5"], ["User", "Friends", "42"], ["Briefcase", "Work", "18"]],
    tabs: [["Users", "Contacts"], ["Star", "Favorites"], ["Clock", "Recents"], ["User", "Me"]],
  },
  "Time & Calendar": {
    app: "Calendar",
    screen: "Today",
    rows: [["Calendar", "Standup", "9:30"], ["AlarmClock", "Gym", "18:00"], ["Bell", "Call mom", "Reminder"]],
    tabs: [["Calendar", "Calendar"], ["Clock", "Clock"], ["Timer", "Timer"], ["Settings", "Settings"]],
  },
  "Charts & Data": {
    app: "Analytics",
    screen: "Overview",
    rows: [["TrendingUp", "Revenue", "+12%"], ["Users", "Visitors", "48.2k"], ["BarChart", "Sessions", "3m 12s"]],
    tabs: [["LineChart", "Overview"], ["PieChart", "Reports"], ["Bell", "Alerts"], ["Settings", "Settings"]],
  },
  Animals: {
    app: "PetCare",
    screen: "My pets",
    rows: [["Dog", "Max", "Walk at 18:00"], ["Cat", "Luna", "Vet on Friday"], ["Bird", "Kiwi", "Food low"]],
    tabs: [["PawPrint", "Pets"], ["Stethoscope", "Vet"], ["ShoppingBag", "Shop"], ["User", "Profile"]],
  },
  Toggles: {
    app: "Settings",
    screen: "Settings",
    rows: [["Wifi", "Wi-Fi", "Home"], ["Bell", "Notifications", "On"], ["Sun", "Appearance", "Light"]],
    tabs: [["Home", "Home"], ["Search", "Search"], ["Settings", "Settings"], ["User", "Profile"]],
  },
  Loaders: {
    app: "Cloud",
    screen: "Sync",
    rows: [["Image", "Photos", "Syncing 128"], ["FileText", "Documents", "Up to date"], ["HardDrive", "Backup", "Last night"]],
    tabs: [["Cloud", "Cloud"], ["Folder", "Files"], ["Users", "Shared"], ["Settings", "Settings"]],
  },
  Reactions: {
    app: "Social",
    screen: "Activity",
    rows: [["Heart", "Ana liked your post", "2m"], ["MessageCircle", "Leo replied", "15m"], ["UserPlus", "Mia followed you", "1h"]],
    tabs: [["Home", "Feed"], ["Search", "Explore"], ["Bell", "Activity"], ["User", "Profile"]],
  },
};

const FALLBACK: PlatformApp = APPS["Interface & Actions"];

export const appFor = (category: string): PlatformApp => APPS[category] ?? FALLBACK;

/** iOS-style tile colors for list rows. */
export const ROW_COLORS = ["#007aff", "#34c759", "#ff9500", "#af52de", "#ff2d55"];
