/**
 * Builds a deterministic upload manifest: every path is exactly where it must
 * live in the user's GitHub repository. This avoids glob/normalisation bugs
 * that previously put src/lib files at the repository root.
 *
 * Output: public/project-source.json  (fetched by the browser uploader)
 */
import { readFile, readdir, stat, writeFile, mkdir } from "node:fs/promises";
import { join, relative, extname } from "node:path";

const ROOT = process.cwd();
const OUT = join(ROOT, "public", "project-source.json");

const INCLUDE = [
  "index.html",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "vite.config.ts",
  "capacitor.config.ts",
  ".gitignore",
  "README.md",
];

const INCLUDE_DIRS = [".github", "src", "scripts", "public"];
const SKIP = [
  "public/project-source.json",
  "public/downloads",
  "node_modules",
  "dist",
  ".git",
];
const BINARY = new Set([".png", ".jpg", ".jpeg", ".ico", ".webp", ".woff", ".woff2"]);

function shouldSkip(path) {
  return SKIP.some((entry) => path === entry || path.startsWith(`${entry}/`));
}

async function walk(dir, files = []) {
  for (const entry of await readdir(join(ROOT, dir), { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (shouldSkip(path)) continue;
    if (entry.isDirectory()) await walk(path, files);
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

function mimeOf(ext) {
  return (
    {
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".svg": "image/svg+xml",
      ".webmanifest": "application/manifest+json",
    }[ext] ?? "application/octet-stream"
  );
}

const files = [];
const errors = [];

for (const file of INCLUDE) {
  try {
    files.push(file);
  } catch {
    errors.push(file);
  }
}

for (const dir of INCLUDE_DIRS) {
  try {
    files.push(...(await walk(dir)));
  } catch (error) {
    errors.push(`${dir}: ${error.message}`);
  }
}

const unique = [...new Set(files)].filter((path) => !shouldSkip(path)).sort();
const payload = [];

for (const path of unique) {
  const buffer = await readFile(join(ROOT, path));
  const ext = extname(path).toLowerCase();
  const binary = BINARY.has(ext);
  payload.push({
    path,
    encoding: binary ? "base64" : "utf-8",
    mime: mimeOf(ext),
    content: binary ? buffer.toString("base64") : buffer.toString("utf8"),
  });
}

await mkdir(join(ROOT, "public"), { recursive: true });
await writeFile(
  OUT,
  JSON.stringify({ generatedAt: new Date().toISOString(), count: payload.length, files: payload }),
  "utf8",
);

const required = [".github/workflows/build-apk.yml", "package-lock.json", "src/App.tsx", "src/lib/pwa.ts"];
const missing = required.filter((path) => !payload.some((file) => file.path === path));

const bytes = (await stat(OUT)).size;
console.log(
  `[upload-manifest] ${payload.length} files, ${(bytes / 1024 / 1024).toFixed(2)} MB, missing: ${
    missing.length ? missing.join(", ") : "none"
  }`,
);
if (missing.length) process.exitCode = 1;
