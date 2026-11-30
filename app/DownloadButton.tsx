"use client";

import { useEffect, useState } from "react";
import { IconDownload, IconPhone } from "./Icons";
import { APP_STORE, DAPPCDN, LATEST_INSTALLER, MAC_DMG, PLAY_STORE } from "./links";

export type Visitor = "windows" | "android" | "linux" | "macos" | "ios" | "elsewhere";

/** The system a browser says it runs on. An iPad asks for the desktop site
 *  and says Macintosh, so it is told apart by its touch screen. */
export function visitorOf(ua: string, touch: boolean): Visitor {
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && touch)) return "ios";
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh/i.test(ua)) return "macos";
  if (/Linux|X11/i.test(ua) && !/CrOS/i.test(ua)) return "linux";
  return "elsewhere";
}

/** Which download fits the device reading the page. Windows until the
 *  browser says otherwise, so the server render is the common case. */
export function useVisitor(): Visitor {
  const [visitor, setVisitor] = useState<Visitor>("windows");
  useEffect(() => {
    setVisitor(visitorOf(navigator.userAgent, navigator.maxTouchPoints > 1));
  }, []);
  return visitor;
}

/** The one button most visitors came for: Google Play on Android, the App
 *  Store on an iPhone, the dAppCDN page on Windows, macOS and Linux, which
 *  offers each system its own files, and the download page anywhere else. */
export function DownloadButton() {
  const visitor = useVisitor();
  const cls = "btn btn-primary";
  if (visitor === "android") {
    return (
      <a className={cls} href={PLAY_STORE}>
        <IconPhone size={16} />
        Get it on Google Play
      </a>
    );
  }
  if (visitor === "ios") {
    return (
      <a className={cls} href={APP_STORE}>
        <IconPhone size={16} />
        Get it on the App Store
      </a>
    );
  }
  if (visitor === "elsewhere") {
    return (
      <a className={cls} href="/download/">
        <IconDownload size={16} />
        See the platforms
      </a>
    );
  }
  return (
    <a className={cls} href={DAPPCDN}>
      <IconDownload size={16} />
      Download from dAppCDN
    </a>
  );
}

/** Under the hero button on a computer: the same files straight from the
 *  GitHub release, or the Linux packages on the download page. */
export function DirectDownload() {
  const visitor = useVisitor();
  const direct =
    visitor === "windows"
      ? { href: LATEST_INSTALLER, text: "Direct download from GitHub" }
      : visitor === "macos"
        ? { href: MAC_DMG, text: "Direct download from GitHub" }
        : visitor === "linux"
          ? { href: "/download/#linux", text: "The .deb and AppImage" }
          : null;
  if (!direct) return null;
  return (
    <p className="hero-direct">
      <a href={direct.href}>{direct.text}</a>
    </p>
  );
}
