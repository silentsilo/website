// Writes app/lastmod.json: for each page, the date of the last commit that
// touched its folder. The sitemap reads it for <lastmod>.
//
// The Docker build has no .git, so there the file written by the workflow
// before the build is kept as it is.
import { execFileSync } from "node:child_process";
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const APP = "app";
const OUT = join(APP, "lastmod.json");

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
}

try {
  git(["rev-parse", "--git-dir"]);
} catch {
  console.log("lastmod: no git here, keeping app/lastmod.json as it is");
  process.exit(0);
}

function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return pages(full);
    return name === "page.tsx" ? [dir] : [];
  });
}

const dates = {};
for (const dir of pages(APP)) {
  const path = relative(APP, dir).split(sep).join("/");
  // The home page is drawn from components across app/ and the screenshots.
  const paths = path === "" ? [APP, "public"] : [dir];
  const date = git(["log", "-1", "--format=%cI", "--", ...paths]);
  if (date) dates[path] = date;
}

writeFileSync(OUT, `${JSON.stringify(dates, null, 2)}\n`);
console.log(`lastmod: ${Object.keys(dates).length} pages`);
