export type UploadFile = { path: string; encoding: "utf-8" | "base64"; content: string };

const TOKEN_KEY = "saddam.gh.token";
const API = "https://api.github.com";

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}

export function storeToken(token: string) {
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // private mode — the token stays only in memory for this session
  }
}

export function tokenCreateUrl() {
  const params = new URLSearchParams({
    description: "SADDAM PLAYER TV — upload project",
    scopes: "repo,workflow",
  });
  return `https://github.com/settings/tokens/new?${params.toString()}`;
}

async function github<T>(
  path: string,
  token: string,
  init: RequestInit = {},
): Promise<{ ok: true; data: T } | { ok: false; status: number; message: string }> {
  try {
    const response = await fetch(`${API}${path}`, {
      ...init,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(init.headers ?? {}),
      },
    });
    if (!response.ok) {
      let message = response.statusText;
      try {
        const body = (await response.json()) as { message?: string };
        message = body.message ?? message;
      } catch {
        // keep statusText
      }
      return { ok: false, status: response.status, message };
    }
    const data = (response.status === 204 ? ({} as T) : ((await response.json()) as T));
    return { ok: true, data };
  } catch {
    return { ok: false, status: 0, message: "تعذّر الاتصال بـ GitHub" };
  }
}

export type UploadResult = { uploaded: number; errors: string[] };

/**
 * Creates/updates every project file through the GitHub REST API.
 * Runs entirely in the browser with the user's own fine-grained token.
 */
const REQUIRED = [
  ".github/workflows/build-apk.yml",
  "package-lock.json",
  "package.json",
  "index.html",
  "src/App.tsx",
  "src/lib/pwa.ts",
];

const ROOT_ALLOWLIST = new Set([
  "index.html",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "vite.config.ts",
  "capacitor.config.ts",
  "README.md",
  ".gitignore",
]);

async function loadManifest(): Promise<UploadFile[]> {
  const base = new URL(".", window.location.href.split("#")[0]).href;
  const response = await fetch(`${base}project-source.json`, { cache: "no-store" });
  if (!response.ok) throw new Error("manifest");
  const data = (await response.json()) as { files?: UploadFile[] };
  if (!Array.isArray(data.files) || data.files.length === 0) throw new Error("manifest");
  return data.files;
}

function toBase64(content: string) {
  const bytes = new TextEncoder().encode(content);
  let binary = "";
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode.apply(null, Array.from(bytes.subarray(index, index + chunk)));
  }
  return btoa(binary);
}

/** Removes stray files that an earlier buggy upload may have created at the root. */
async function cleanStrayRootFiles(owner: string, repo: string, token: string, branch: string) {
  const listing = await github<{ name: string; type: string; sha: string }[]>(
    `/repos/${owner}/${repo}/contents/?ref=${branch}`,
    token,
  );
  if (!listing.ok || !Array.isArray(listing.data)) return;
  for (const entry of listing.data) {
    if (entry.type !== "file") continue;
    if (ROOT_ALLOWLIST.has(entry.name)) continue;
    if (!/\.(ts|tsx|css|d\.ts)$/.test(entry.name)) continue;
    await github(`/repos/${owner}/${repo}/contents/${encodeURIComponent(entry.name)}`, token, {
      method: "DELETE",
      body: JSON.stringify({ message: `cleanup stray file: ${entry.name}`, sha: entry.sha, branch }),
    });
  }
}

/**
 * Pushes the whole project into the user's repository through the GitHub REST
 * API using the user's own token. Paths come from a build-generated manifest so
 * every file lands in exactly the right folder.
 */
export async function pushFiles({
  owner,
  repo,
  token,
  branch = "main",
  onProgress,
}: {
  owner: string;
  repo: string;
  token: string;
  branch?: string;
  onProgress?: (done: number, total: number, path: string) => void;
}): Promise<UploadResult> {
  const tokenCheck = await github<{ login: string }>("/user", token);
  if (!tokenCheck.ok) {
    return { uploaded: 0, errors: [`التوكن غير صالح (${tokenCheck.message})`] };
  }
  if (tokenCheck.data.login.toLowerCase() !== owner.toLowerCase()) {
    return { uploaded: 0, errors: [`التوكن يخص ${tokenCheck.data.login} وليس ${owner}`] };
  }

  const repoInfo = await github<{ default_branch: string; permissions?: { push?: boolean } }>(
    `/repos/${owner}/${repo}`,
    token,
  );
  if (!repoInfo.ok) return { uploaded: 0, errors: [`المستودع: ${repoInfo.message}`] };
  if (repoInfo.data.permissions && repoInfo.data.permissions.push === false) {
    return { uploaded: 0, errors: ["التوكن لا يملك صلاحية الكتابة على المستودع"] };
  }

  let files: UploadFile[];
  try {
    files = await loadManifest();
  } catch {
    return { uploaded: 0, errors: ["تعذّر تحميل ملفات المشروع — أعد تحميل الصفحة"] };
  }

  const targetBranch = repoInfo.data.default_branch || branch;
  const errors: string[] = [];
  let uploaded = 0;

  await cleanStrayRootFiles(owner, repo, token, targetBranch);

  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    const apiPath = `/repos/${owner}/${repo}/contents/${file.path
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`;

    const existing = await github<{ sha: string }>(`${apiPath}?ref=${targetBranch}`, token);
    const result = await github<unknown>(apiPath, token, {
      method: "PUT",
      body: JSON.stringify({
        message: `SADDAM PLAYER TV: ${file.path}`,
        content: file.encoding === "base64" ? file.content : toBase64(file.content),
        branch: targetBranch,
        ...(existing.ok ? { sha: existing.data.sha } : {}),
      }),
    });

    if (result.ok) uploaded += 1;
    else errors.push(`${file.path}: ${result.message}`);
    onProgress?.(index + 1, files.length, result.ok ? file.path : `${file.path} ✗`);
  }

  for (const path of REQUIRED) {
    const check = await github(`/repos/${owner}/${repo}/contents/${path}?ref=${targetBranch}`, token);
    if (!check.ok) errors.push(`ناقص: ${path}`);
  }

  return { uploaded, errors };
}
