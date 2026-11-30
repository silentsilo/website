import { APP_STORE, LATEST_INSTALLER, MAC_DMG, PLAY_STORE } from "./links";

/**
 * Every platform the site talks about, in one place. When macOS, iOS or
 * Linux ships, its row changes here and every page that lists platforms
 * follows: the home page cards, the download button, the hero line.
 */
export type Platform = {
  id: "windows" | "android" | "extension" | "macos" | "ios" | "linux";
  name: string;
  available: boolean;
  /** Not out yet, but next: shown as "Coming soon" rather than "Planned". */
  soon?: boolean;
  /** What it needs and how it unlocks, in one line. */
  detail: string;
  action?: { label: string; href: string };
};

export const PLATFORMS: Platform[] = [
  {
    id: "windows",
    name: "Windows",
    available: true,
    detail: "Windows 10 (1903 or later) or 11, 64-bit. On Windows 11 it unlocks with your phone (iPhone or Android, by QR code), or Windows Hello from build 26200.7840 with a TPM 2.0; on Windows 10, with a security key, which works everywhere. An unlock password works on both.",
    action: { label: "Download for Windows", href: LATEST_INSTALLER },
  },
  {
    id: "linux",
    name: "Linux",
    available: true,
    detail: "A .deb for Debian 12 and Ubuntu 22.04 or later, an AppImage for the others (glibc 2.35 or later), 64-bit. Unlocks with a security key or an unlock password.",
    action: { label: "Download for Linux", href: "/download/#linux" },
  },
  {
    id: "android",
    name: "Android",
    available: true,
    detail: "Android 12 or later. Unlocks with the phone's fingerprint, a security key over NFC or USB, or an unlock password.",
    action: { label: "Get it on Google Play", href: PLAY_STORE },
  },
  {
    id: "extension",
    name: "Browser extension",
    available: true,
    detail: "Chrome, Edge, Brave and Firefox. Fills logins through the desktop app on Windows, Linux or macOS.",
    action: { label: "How it works", href: "/tutorials/browser-extension/" },
  },
  {
    id: "macos",
    name: "macOS",
    available: true,
    detail: "macOS 13 or later, Apple silicon or Intel. Unlocks with Touch ID, a security key or an unlock password.",
    action: { label: "Download for macOS", href: MAC_DMG },
  },
  {
    id: "ios",
    name: "iOS",
    available: true,
    detail: "iOS 17 or later, iPhone. Unlocks with Face ID, a security key over NFC, or an unlock password.",
    action: { label: "Get it on the App Store", href: APP_STORE },
  },
];

export const AVAILABLE = PLATFORMS.filter((p) => p.available && p.id !== "extension");
export const SOON = PLATFORMS.filter((p) => !p.available && p.soon);
export const PLANNED = PLATFORMS.filter((p) => !p.available && !p.soon);

/** "Windows, Linux, macOS and Android", for sentences. */
export const AVAILABLE_NAMES = AVAILABLE.map((p) => p.name)
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1");
