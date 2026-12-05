import { fetchPublicAssets, getTextFiles, type ProjectFile } from "./projectFiles";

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
export async function pushFiles({
  owner,
  repo,
  token,
  branch = "main",
  onProgress,
  extraFiles = [],
}: {
  owner: string;
  repo: string;
  token: string;
  branch?: string;
  onProgress?: (done: number, total: number, path: string) => void;
  extraFiles?: ProjectFile[];
}): Promise<UploadResult> {
  const userCheck = await github<{ login: string }>("/user", token);
  if (userCheck.ok && userCheck.data.login.toLowerCase() !== owner.toLowerCase()) {
    return { uploaded: 0, errors: [`التوكن يخص ${userCheck.data.login} وليس ${owner}`] };
  }

  const textFiles = getTextFiles();
  const assetFiles = await fetchPublicAssets();
  const files = [...textFiles, ...assetFiles, ...extraFiles].filter(
    (file, index, all) => all.findIndex((entry) => entry.path === file.path) === index,
  );

  const errors: string[] = [];
  let uploaded = 0;

  // Ensure a branch exists (empty repo support).
  const repoInfo = await github<{ default_branch: string }>(`/repos/${owner}/${repo}`, token);
  if (!repoInfo.ok) {
    return { uploaded: 0, errors: [`المستودع: ${repoInfo.message}`] };
  }
  const targetBranch = repoInfo.data.default_branch || branch;

  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    const path = `/repos/${owner}/${repo}/contents/${file.path
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`;

    const existing = await github<{ sha: string }>(`${path}?ref=${targetBranch}`, token);
    const body = JSON.stringify({
      message: `SADDAM PLAYER TV: ${file.path}`,
      content: file.encoding === "base64" ? file.content : btoa(unescape(encodeURIComponent(file.content))),
      branch: targetBranch,
      ...(existing.ok ? { sha: existing.data.sha } : {}),
    });

    const result = await github<unknown>(path, token, { method: "PUT", body });
    if (result.ok) {
      uploaded += 1;
      onProgress?.(index + 1, files.length, file.path);
    } else {
      errors.push(`${file.path}: ${result.message}`);
      onProgress?.(index + 1, files.length, `${file.path} ✗`);
    }
  }

  return { uploaded, errors };
}
