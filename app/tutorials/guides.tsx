import {
  ArrowSquareIn,
  Asterisk,
  Browser,
  Cloud,
  Database,
  DeviceMobile,
  DownloadSimple,
  Fingerprint,
  HardDrive,
  HardDrives,
  Keyboard,
  LockKey,
  Password,
  ShareNetwork,
  Devices,
  RocketLaunch,
  TerminalWindow,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";

/** Every tutorial, once. The index, the list at the end of each guide and
 *  the storage names on the home page all read from here, so a new guide
 *  is linked everywhere by adding it in one place. */
export type Guide = {
  href: string;
  title: string;
  /** The name the home page and the other guides use for it. */
  short: string;
  what: string;
  meta: string[];
  icon: React.ReactNode;
};

/** Storage most people already have: sign in and it is done. */
export const ACCOUNTS: Guide[] = [
  {
    href: "/tutorials/backup-icloud/",
    title: "iCloud Drive",
    short: "iCloud Drive",
    what: "Your own iCloud, set up from the iPhone app, then opened on a Mac or on Windows with iCloud for Windows.",
    meta: ["An account you have", "5 minutes"],
    icon: <Cloud weight="duotone" />,
  },
  {
    href: "/tutorials/backup-onedrive/",
    title: "OneDrive",
    short: "OneDrive",
    what: "A personal Microsoft account. Sign in from the app; it writes to its own folder.",
    meta: ["An account you have", "5 minutes"],
    icon: <Cloud weight="duotone" />,
  },
  {
    href: "/tutorials/backup-dropbox/",
    title: "Dropbox",
    short: "Dropbox",
    what: "Any Dropbox account. The app gets its own folder and nothing else.",
    meta: ["An account you have", "5 minutes"],
    icon: <Cloud weight="duotone" />,
  },
  {
    href: "/tutorials/backup-google-drive/",
    title: "Google Drive",
    short: "Google Drive",
    what: "Any Google account. The app sees only the files it writes itself.",
    meta: ["An account you have", "5 minutes"],
    icon: <Cloud weight="duotone" />,
  },
  {
    href: "/tutorials/backup-kdrive/",
    title: "kDrive",
    short: "kDrive",
    what: "Infomaniak's storage, run from Switzerland, over WebDAV with an app password.",
    meta: ["An account you have", "10 minutes"],
    icon: <Cloud weight="duotone" />,
  },
];

/** One card per way of backing up. The order is the order most people should
 *  consider them in: the free one first, the cheap one that scales second. */
export const BACKUP: Guide[] = [
  {
    href: "/tutorials/backup-folder/",
    title: "A folder, drive or network share",
    short: "A drive or NAS",
    what:
      "An external disk, a NAS share, or a folder your cloud client already syncs. Nothing to sign up for.",
    meta: ["No account", "5 minutes", "Desktop app"],
    icon: <HardDrive weight="duotone" />,
  },
  {
    href: "/tutorials/backup-s3/",
    title: "An S3 bucket",
    short: "S3 bucket",
    what:
      "Backblaze B2, Cloudflare R2, Wasabi, Amazon S3 or MinIO. Cheap, and it grows with you.",
    meta: ["Account and card", "15 minutes"],
    icon: <Database weight="duotone" />,
  },
  {
    href: "/tutorials/backup-webdav/",
    title: "WebDAV",
    short: "WebDAV",
    what:
      "Nextcloud, ownCloud, Synology or Fastmail. Use the storage you already pay for.",
    meta: ["An account you have", "10 minutes"],
    icon: <HardDrives weight="duotone" />,
  },
  {
    href: "/tutorials/backup-sftp/",
    title: "SFTP",
    short: "SFTP",
    what:
      "A VPS, a NAS with SSH, rsync.net or a Hetzner Storage Box. Keys rather than passwords.",
    meta: ["A server of yours", "20 minutes"],
    icon: <TerminalWindow weight="duotone" />,
  },
];

/** The app itself, before and besides backup: where a new user starts. */
export const START: Guide[] = [
  {
    href: "/tutorials/first-silo/",
    title: "Your first silo",
    short: "Your first silo",
    what:
      "From the download to a silo you can trust: how it unlocks, the recovery code, backup storage and a second computer.",
    meta: ["Start here", "10 minutes"],
    icon: <RocketLaunch weight="duotone" />,
  },
  {
    href: "/tutorials/several-devices/",
    title: "One silo on several devices",
    short: "Several devices",
    what:
      "A laptop, a desktop and a phone on the same silo: how they stay in step through your backup storage, adding one, and retiring one.",
    meta: ["Start here"],
    icon: <Devices weight="duotone" />,
  },
  {
    href: "/tutorials/passwords/",
    title: "Passwords and one-time codes",
    short: "Passwords",
    what:
      "Logins, cards, notes and SSH keys: one-time codes, the generator, extra fields, earlier versions and entries that ask for your key.",
    meta: ["Desktop app"],
    icon: <Password weight="duotone" />,
  },
  {
    href: "/tutorials/share-passwords/",
    title: "Share or move passwords",
    short: "Share passwords",
    what:
      "Some or all of your entries, in one encrypted file, for someone else who uses SilentSilo or another silo of yours. Every entry comes back exactly.",
    meta: ["Desktop app"],
    icon: <ShareNetwork weight="duotone" />,
  },
  {
    href: "/tutorials/auto-type/",
    title: "Type logins into any program",
    short: "Auto-type",
    what:
      "A shortcut types the username and password into a program outside the browser, after you confirm with your key.",
    meta: ["Windows and macOS"],
    icon: <Keyboard weight="duotone" />,
  },
];

export const FURTHER: Guide[] = [
  {
    href: "/tutorials/phone/",
    title: "On your phone",
    short: "On your phone",
    what:
      "Open the silo on Android or iPhone, back up photos, videos and contacts into it, and fill logins in other apps.",
    meta: ["Android 12+, iOS 17+"],
    icon: <DeviceMobile weight="duotone" />,
  },
  {
    href: "/tutorials/browser-extension/",
    title: "Fill logins in your browser",
    short: "In your browser",
    what:
      "The extension for Chrome, Edge, Brave and Firefox. Fill and save logins, each confirmed in the app.",
    meta: ["Desktop app"],
    icon: <Browser weight="duotone" />,
  },
  {
    href: "/tutorials/unlock-password/",
    title: "Unlock with a password",
    short: "With a password",
    what:
      "An optional password that opens the silo on every device: set it, change it, remove it, and what to do if you forget it.",
    meta: ["Desktop 1.7, phones 1.5"],
    icon: <Asterisk weight="duotone" />,
  },
  {
    href: "/tutorials/unlock-without-a-key/",
    title: "Unlock without a security key",
    short: "Without a security key",
    what:
      "Windows Hello, Touch ID, a phone over the QR code, or the phone app's fingerprint or Face ID, and what to keep when the way in is tied to one device.",
    meta: ["Windows, Mac and phones"],
    icon: <Fingerprint weight="duotone" />,
  },
  {
    href: "/tutorials/ssh-agent/",
    title: "Use your SSH keys from the silo",
    short: "SSH keys",
    what:
      "ssh, Git and your editor sign in with keys kept in the silo, each use confirmed in the app.",
    meta: ["Desktop app"],
    icon: <TerminalWindow weight="duotone" />,
  },
  {
    href: "/tutorials/get-files-out/",
    title: "Get your files out without the app",
    short: "Files out without the app",
    what:
      "A backup and the recovery code are enough. The extraction tool writes ordinary files back out.",
    meta: ["Command line"],
    icon: <DownloadSimple weight="duotone" />,
  },
  {
    href: "/tutorials/copies-nothing-can-erase/",
    title: "A copy that refuses deletes",
    short: "A copy that refuses deletes",
    what:
      "Ransomware that reaches your machine reaches your backup credentials with it. This copy survives that when the storage refuses deletes.",
    meta: ["After the first backup"],
    icon: <LockKey weight="duotone" />,
  },
  {
    href: "/tutorials/organisation-silos/",
    title: "Silos for a team or a company",
    short: "For a team or a company",
    what:
      "Silos the company keeps a way into: the organisation key, onboarding, and the day somebody leaves.",
    meta: ["For companies"],
    icon: <UsersThree weight="duotone" />,
  },
];

/** Moving in from another password manager, one guide per source. */
export const MOVING: Guide[] = [
  {
    href: "/tutorials/from-keepass/",
    title: "KeePass and KeePassXC",
    short: "KeePass",
    what: "Open the .kdbx itself: groups, extra fields, attachments and history come with it.",
    meta: ["No export needed", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-bitwarden/",
    title: "Bitwarden",
    short: "Bitwarden",
    what: "The JSON export, or the zip with attachments: every kind of item.",
    meta: ["JSON or zip", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-1password/",
    title: "1Password",
    short: "1Password",
    what: "The CSV from the desktop app: logins and their one-time codes.",
    meta: ["CSV", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-lastpass/",
    title: "LastPass",
    short: "LastPass",
    what: "The CSV from the browser extension, and one thing to check in it.",
    meta: ["CSV", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-proton-pass/",
    title: "Proton Pass",
    short: "Proton Pass",
    what: "The CSV from the web app, the Windows app or the extension.",
    meta: ["CSV", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-dashlane/",
    title: "Dashlane",
    short: "Dashlane",
    what: "The logins file from Dashlane's CSV export.",
    meta: ["CSV", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-nordpass/",
    title: "NordPass",
    short: "NordPass",
    what: "The CSV of every item, logins imported.",
    meta: ["CSV", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-roboform/",
    title: "RoboForm",
    short: "RoboForm",
    what: "The CSV of logins from the extension or the desktop app.",
    meta: ["CSV", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
  {
    href: "/tutorials/from-browser/",
    title: "Chrome, Edge, Firefox or Apple Passwords",
    short: "your browser",
    what: "The passwords your browser saved, from its CSV export.",
    meta: ["CSV", "10 minutes"],
    icon: <ArrowSquareIn weight="duotone" />,
  },
];

/** Every place a silo can be backed up to, in the order the app lists them. */
export const STORAGE_GUIDES: Guide[] = [...ACCOUNTS, ...BACKUP];
