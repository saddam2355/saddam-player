/**
 * GitHub Pages serves project sites from https://<user>.github.io/<repo>/.
 * Vite emits absolute URLs (/images/..., /favicon.svg), so we rewrite every
 * local asset reference to a relative one. This keeps the PWA installable
 * (manifest, service worker and icons must live under the repository scope).
 */
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const indexPath = join(dist, "index.html");

const localAssets = [
  "favicon\\.svg",
  "apple-touch-icon\\.png",
  "manifest\\.webmanifest",
  "icon-192\\.png",
  "icon-512\\.png",
  "icon-maskable-512\\.png",
  "images/",
];

const assetPattern = new RegExp(`(["'\\s(=])\\/(?=(?:${localAssets.join("|")}))`, "g");

const original = readFileSync(indexPath, "utf8");
const rewritten = original.replace(assetPattern, "$1./");

if (rewritten === original) {
  console.warn("[prepare-pages] No absolute asset paths were rewritten — check the build output.");
}

writeFileSync(indexPath, rewritten, "utf8");

// GitHub Pages fallback for hash-less deep links.
copyFileSync(indexPath, join(dist, "404.html"));

// Do not run Jekyll on the build output.
writeFileSync(join(dist, ".nojekyll"), "", "utf8");

console.log("[prepare-pages] Relative asset paths, 404.html and .nojekyll are ready.");
