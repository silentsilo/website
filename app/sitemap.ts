import { existsSync, readFileSync } from "node:fs";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const PAGES = [
  "",
  "download",
  "security",
  "security/password",
  "tutorials",
  "tutorials/backup-onedrive",
  "tutorials/backup-dropbox",
  "tutorials/backup-google-drive",
  "tutorials/backup-kdrive",
  "tutorials/backup-s3",
  "tutorials/backup-folder",
  "tutorials/backup-webdav",
  "tutorials/backup-sftp",
  "tutorials/copies-nothing-can-erase",
  "tutorials/organisation-silos",
  "tutorials/phone",
  "tutorials/browser-extension",
  "tutorials/get-files-out",
  "tutorials/unlock-password",
  "tutorials/unlock-without-a-key",
  "tutorials/ssh-agent",
  "tutorials/first-silo",
  "tutorials/backup-icloud",
  "tutorials/several-devices",
  "tutorials/share-passwords",
  "tutorials/passwords",
  "tutorials/auto-type",
  "tutorials/from-keepass",
  "tutorials/from-bitwarden",
  "tutorials/from-1password",
  "tutorials/from-lastpass",
  "tutorials/from-proton-pass",
  "tutorials/from-dashlane",
  "tutorials/from-nordpass",
  "tutorials/from-roboform",
  "tutorials/from-browser",
  "europe",
  "faq",
  "principles",
  "privacy",
  "who",
  "legal",
];

/* Last commit per page, from scripts/lastmod.mjs. Missing in a build
   without git history, and then the sitemap goes out without dates. */
const LASTMOD: Record<string, string> = existsSync("app/lastmod.json")
  ? JSON.parse(readFileSync("app/lastmod.json", "utf8"))
  : {};

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: `https://silentsilo.com/${path && `${path}/`}`,
    lastModified: LASTMOD[path],
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
