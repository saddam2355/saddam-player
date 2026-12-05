export type GhRepo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  private: boolean;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  default_branch: string;
  size: number;
  has_pages: boolean;
  homepage: string | null;
  owner: { login: string; avatar_url: string };
};

export type GhAsset = {
  name: string;
  size: number;
  browser_download_url: string;
};

export type GhRelease = {
  tag_name: string;
  html_url: string;
  published_at: string;
  name: string | null;
  assets: GhAsset[];
};

export type GhRun = {
  html_url: string;
  status: string;
  conclusion: string | null;
  created_at: string;
  updated_at: string;
  run_number: number;
  head_branch: string;
  event: string;
};

export type GhError = { status: number; message: string };

export type RepoInspection = {
  repo: GhRepo | null;
  release: GhRelease | null;
  run: GhRun | null;
  apk: GhAsset | null;
  errors: { repo?: string; release?: string; run?: string };
};

export const APK_WORKFLOW_FILE = "build-apk.yml";

export function sanitizeUsername(value: string) {
  return value.trim().replace(/^@/, "").replace(/[^a-zA-Z0-9-]/g, "");
}

export function sanitizeRepo(value: string) {
  return value.trim().replace(/[^a-zA-Z0-9._-]/g, "");
}

export function repoUrl(user: string, repo: string) {
  return `https://github.com/${user}/${repo}`;
}

export function pagesUrl(user: string, repo: string) {
  return `https://${user.toLowerCase()}.github.io/${repo}/`;
}

export function actionsUrl(user: string, repo: string) {
  return `${repoUrl(user, repo)}/actions`;
}

export function workflowUrl(user: string, repo: string) {
  return `${repoUrl(user, repo)}/actions/workflows/${APK_WORKFLOW_FILE}`;
}

export function pagesSettingsUrl(user: string, repo: string) {
  return `${repoUrl(user, repo)}/settings/pages`;
}

export function releasesUrl(user: string, repo: string) {
  return `${repoUrl(user, repo)}/releases`;
}

export function repoSetupUrl() {
  return "https://github.com/new";
}

export function newReadmeUrl(user: string, repo: string) {
  const body = [
    "# SADDAM PLAYER TV",
    "",
    "مشغّل IPTV عربي — React + Vite + Tailwind.",
    "",
    "## طريقة بناء التطبيق (APK)",
    "1. Terminal ← New Terminal",
    "2. الصق الأمر المنسوخ من صفحة التحميل",
    "3. انتظر GitHub Actions ثم حمّل APK من Releases",
    "",
    "> التطبيق واجهة مشغّل فقط ولا يوفّر أي قنوات أو اشتراكات.",
  ].join("\n");
  return `${repoUrl(user, repo)}/new/main?filename=README.md&value=${encodeURIComponent(body)}`;
}

export function renameRepoUrl(user: string, repo: string) {
  return `${repoUrl(user, repo)}/settings`;
}

export async function listUserRepos(user: string) {
  const result = await ghFetch<GhRepo[]>(`/users/${user}/repos?per_page=100&sort=updated`);
  return result.data ?? [];
}

function friendlyError(status: number): string {
  if (status === 404) return "غير موجود أو المستودع خاص (Private). اجعله Public ليتمكن الموقع من فحصه.";
  if (status === 403) return "تجاوزت حد طلبات GitHub مؤقتاً. انتظر دقيقة ثم أعد المحاولة.";
  if (status === 451) return "المحتوى غير متاح قانونياً.";
  return `تعذّر الاتصال بـ GitHub (رمز ${status}).`;
}

async function ghFetch<T>(path: string): Promise<{ data: T | null; error?: string }> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    if (!response.ok) return { data: null, error: friendlyError(response.status) };
    return { data: (await response.json()) as T };
  } catch {
    return { data: null, error: "تعذّر الوصول إلى الشبكة. تأكد من اتصالك وأعد المحاولة." };
  }
}

export async function inspectRepository(user: string, repo: string): Promise<RepoInspection> {
  const [repoResult, releaseResult, runResult] = await Promise.all([
    ghFetch<GhRepo>(`/repos/${user}/${repo}`),
    ghFetch<GhRelease>(`/repos/${user}/${repo}/releases/latest`),
    ghFetch<{ workflow_runs: GhRun[] }>(
      `/repos/${user}/${repo}/actions/workflows/${APK_WORKFLOW_FILE}/runs?per_page=1`,
    ),
  ]);

  const release = releaseResult.data;
  const apk =
    release?.assets.find((asset) => asset.name.toLowerCase().endsWith(".apk")) ??
    release?.assets.find((asset) => asset.name.toLowerCase().includes("apk")) ??
    null;

  return {
    repo: repoResult.data,
    release,
    run: runResult.data?.workflow_runs?.[0] ?? null,
    apk,
    errors: {
      repo: repoResult.error,
      release: releaseResult.error,
      run: runResult.error,
    },
  };
}

export function formatBytes(bytes: number) {
  if (!bytes) return "—";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function relativeTime(iso: string) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "—";
  const diff = Date.now() - then;
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "الآن";
  if (minutes < 60) return `قبل ${minutes} دقيقة`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `قبل ${hours} ساعة`;
  const days = Math.round(hours / 24);
  if (days < 30) return `قبل ${days} يوم`;
  const months = Math.round(days / 30);
  return months < 12 ? `قبل ${months} شهر` : `قبل ${Math.round(months / 12)} سنة`;
}
