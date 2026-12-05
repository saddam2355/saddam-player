import { useCallback, useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileArchive,
  Globe,
  Info,
  Link2,
  Loader2,
  Package,
  QrCode,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Terminal,
  Tv,
  Unplug,
} from "lucide-react";
import { AppIcon } from "./Brand";
import { copyText } from "../lib/pwa";
import {
  actionsUrl,
  formatBytes,
  inspectRepository,
  pagesSettingsUrl,
  pagesUrl,
  relativeTime,
  releasesUrl,
  repoSetupUrl,
  repoUrl,
  sanitizeRepo,
  sanitizeUsername,
  workflowUrl,
  type RepoInspection,
} from "../lib/github";
import { useLocalStorage } from "../lib/useLocalStorage";
import { cn } from "../utils/cn";

function GithubMark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const pushCommands = [
  'git init',
  'git add .',
  'git commit -m "feat: Saddam Player"',
  "git branch -M main",
  "git remote add origin https://github.com/USER/saddam-player.git",
  "git push -u origin main",
];

const tagCommands = ["git tag v2.4.0", "git push origin v2.4.0"];

const installSteps = [
  {
    title: "افتح صفحة Releases في مستودعك",
    description: "ستجدها في العمود الأيمن من صفحة المستودع. وجود إصدار باسم v2.4.0 يعني أن GitHub بنى الحزمة فعلاً.",
  },
  {
    title: "اضغط على ملف SADDAM-PLAYER-TV.apk",
    description: "سيبدأ التنزيل مباشرة. الحجم المتوقع 4–8 ميجابايت. تأكد أن الاسم ينتهي بـ .apk قبل النقل.",
  },
  {
    title: "اسمح بالمصادر غير المعروفة",
    description: "على الهاتف: الإعدادات ← التطبيقات ← المتصفح أو مدير الملفات ← تثبيت تطبيقات غير معروفة ← السماح.",
  },
  {
    title: "ثبّت وافتح SADDAM PLAYER TV",
    description: "اتبع رسالة التحذير إن ظهرت (توقيع debug) واختر «تثبيت على أي حال»، ثم افتح التطبيق من الشاشة الرئيسية.",
  },
];

const repoFields = [
  { field: "Repository name / اسم المستودع", value: "saddam-player", note: "أحرف صغيرة وبشرطة، بدون مسافات." },
  { field: "Description / الوصف", value: "SADDAM PLAYER TV — Arabic IPTV player PWA", note: "اختياري، يظهر في صفحة المستودع." },
  { field: "Visibility / الظهور", value: "Public", note: "إلزامي ليتمكن الموقع من قراءة المستودع." },
  { field: "Add README / إضافة README", value: "إيقاف (Off)", note: "اتركه فارغاً لتجنّب تعارض عند الرفع." },
  { field: "Add .gitignore", value: "لا يوجد (None)", note: "المشروع يحتوي ملف .gitignore جاهزاً." },
  { field: "License / الترخيص", value: "لا يوجد (None)", note: "يمكن إضافته لاحقاً." },
];

const termuxPrelude = [
  "# 1) ثبّت الأدوات داخل Termux",
  "pkg update && pkg install git unzip -y",
  "",
  "# 2) فكّ ضغط ملفات المشروع (بعد تحميل ZIP)",
  "cd ~ && unzip /sdcard/Download/saddam-player-source.zip -d saddam-player",
  "cd saddam-player",
  "",
  "# 3) ارفع المشروع إلى GitHub",
  'git init && git add . && git commit -m "feat: SADDAM PLAYER TV"',
  "git branch -M main",
];

const verifySteps = [
  { key: "repo", title: "المستودع موجود", detail: "افتح رابط المستودع — ستجد ملفات المشروع وسير العمل داخل مجلد .github/workflows." },
  { key: "workflow", title: "سير بناء APK موجود", detail: "داخل Actions اختر Build Real Android APK. إن لم يظهر، فسير العمل غير مرفوع أو الاسم مختلف." },
  { key: "run", title: "آخر بناء ناجح", detail: "شارة خضراء ✓ على التشغيل تعني أن الحزمة بُنيت. الأحمر يعني فشلاً — افتح السجل لمعرفة السبب." },
  { key: "apk", title: "حزمة APK منشورة", detail: "في Releases ستجد زر تحميل الملف. بدون إصدار، حمّل APK من Artifacts في صفحة التشغيل (يتطلب تسجيل دخول)." },
  { key: "pages", title: "الموقع منشور", detail: "رابط github.io/<repo> يفتح التطبيق. قد يحتاج 1–3 دقائق بعد أول نشر." },
];

function StatusPill({ state, children }: { state: "ok" | "warn" | "bad" | "idle"; children: React.ReactNode }) {
  const styles = {
    ok: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    warn: "border-brand-400/25 bg-brand-400/10 text-brand-300",
    bad: "border-red-400/25 bg-red-400/10 text-red-300",
    idle: "border-white/10 bg-white/[0.04] text-white/40",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold", styles[state])}>
      <span className={cn("h-1.5 w-1.5 rounded-full", state === "ok" ? "bg-emerald-400" : state === "bad" ? "bg-red-400" : state === "warn" ? "bg-brand-400" : "bg-white/30")} />
      {children}
    </span>
  );
}

function LinkButton({
  href,
  label,
  copied,
  onCopy,
  icon,
}: {
  href: string;
  label: string;
  copied: boolean;
  onCopy: () => void;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-white/[0.075] bg-black/25 p-2.5">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400/[0.09] text-brand-300">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-bold text-white/45">{label}</p>
        <p dir="ltr" className="mt-0.5 truncate text-left font-mono text-[7.5px] text-white/30">{href}</p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`نسخ رابط ${label}`}
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/10 text-white/35 transition hover:border-brand-400/30 hover:text-brand-300"
      >
        {copied ? <Check size={11} /> : <Copy size={11} />}
      </button>
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`فتح ${label}`}
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/10 text-white/35 transition hover:border-brand-400/30 hover:text-brand-300"
      >
        <ExternalLink size={11} />
      </a>
    </div>
  );
}

export function SaddamPortal({
  onBack,
  onNotify,
}: {
  onBack: () => void;
  onNotify: (message: string) => void;
}) {
  const [savedUser, setSavedUser] = useLocalStorage("saddam.gh.user");
  const [savedRepo, setSavedRepo] = useLocalStorage("saddam.gh.repo", "saddam-player");
  const [draftUser, setDraftUser] = useState(savedUser || "saddam2355");
  const [draftRepo, setDraftRepo] = useState(savedRepo || "saddam-player");
  const [loading, setLoading] = useState(false);
  const [inspection, setInspection] = useState<RepoInspection | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const connected = Boolean(savedUser && savedRepo);

  const runInspection = useCallback(async (user: string, repo: string, silent = false) => {
    setLoading(true);
    setFormError(null);
    try {
      const result = await inspectRepository(user, repo);
      setInspection(result);
      if (!silent) {
        if (result.repo) onNotify("تم العثور على المستودع — جارٍ عرض حالة التطبيق ✓");
        else onNotify(result.errors.repo ?? "تعذّر العثور على المستودع");
      }
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    if (!connected) return;
    void runInspection(savedUser, savedRepo, true);
  }, [connected, savedUser, savedRepo, runInspection]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const copy = async (key: string, text: string) => {
    const ok = await copyText(text);
    setCopied(ok ? key : null);
    window.setTimeout(() => setCopied(null), 2000);
    onNotify(ok ? "تم نسخ الرابط ✓" : "تعذّر النسخ — افتح الرابط وانسخه يدوياً");
  };

  const connect = (event: React.FormEvent) => {
    event.preventDefault();
    const user = sanitizeUsername(draftUser);
    const repo = sanitizeRepo(draftRepo);
    if (!user) {
      setFormError("أدخل اسم مستخدم GitHub الخاص بك أولاً.");
      return;
    }
    if (!repo) {
      setFormError("أدخل اسم المستودع (مثال: saddam-player).");
      return;
    }
    setSavedUser(user);
    setSavedRepo(repo);
    void runInspection(user, repo, false);
  };

  const user = savedUser || draftUser;
  const repo = savedRepo || draftRepo || "saddam-player";
  const repoLink = user ? repoUrl(user, repo) : repoSetupUrl();
  const siteLink = user ? pagesUrl(user, repo) : "https://github.com/new";
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const isLocalHost = /localhost|127\.0\.0\.1/.test(origin);
  const zipLink = `${origin}${pathname.replace(/\/$/, "")}/downloads/saddam-player-source.zip`;

  const codespaceCommands = [
    `curl -L -o source.zip "${zipLink}"`,
    "unzip -o source.zip -d .",
    'git config user.name "Saddam"',
    `git config user.email "${user || "saddam2355"}@users.noreply.github.com"`,
    "git add . && git commit -m \"feat: SADDAM PLAYER TV\"",
    "git branch -M main",
    "git push -u origin main",
  ];

  const repoOk = Boolean(inspection?.repo);
  const pagesOk = Boolean(inspection?.repo?.has_pages);
  const runOk = inspection?.run?.conclusion === "success";
  const apkAsset = inspection?.apk ?? null;

  const verificationState: Record<string, "ok" | "warn" | "bad" | "idle"> = {
    repo: inspection ? (repoOk ? "ok" : "bad") : "idle",
    workflow: inspection ? (inspection.run ? "ok" : "warn") : "idle",
    run: inspection ? (runOk ? "ok" : inspection.run ? "bad" : "warn") : "idle",
    apk: inspection ? (apkAsset ? "ok" : "warn") : "idle",
    pages: inspection ? (pagesOk ? "ok" : "warn") : "idle",
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08090b]/92 backdrop-blur-xl">
        <div className="container-shell flex h-[68px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AppIcon className="h-10 w-10" />
            <div>
              <p className="font-display text-[13px] font-extrabold tracking-[0.1em] text-white">SADDAM PLAYER</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[8px] font-bold text-brand-400/80">
                <GithubMark size={9} /> GITHUB EDITION
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-1 md:flex" aria-label="أقسام بوابة Saddam Player">
            {[
              { href: "#connect", label: "اتصال GitHub" },
              { href: "#repo-guide", label: "إنشاء المستودع" },
              { href: "#verify", label: "التحقق" },
              { href: "#portal-install", label: "التثبيت" },
              { href: "#portal-links", label: "الروابط" },
            ].map((item) => (
              <a key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-[11px] font-bold text-white/45 transition hover:bg-white/[0.04] hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onBack} className="btn-ghost h-9 px-3 text-[10px]">
              <ArrowLeft size={12} className="rotate-180" />
              الموقع الرئيسي
            </button>
            {connected && (
              <button
                type="button"
                onClick={() => void runInspection(savedUser, savedRepo, false)}
                aria-label="تحديث حالة GitHub"
                className="grid h-9 w-9 place-items-center rounded-lg border border-brand-400/25 bg-brand-400/10 text-brand-300"
              >
                <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
              </button>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Hero + connect */}
        <section id="connect" className="relative overflow-hidden pb-16 pt-12 sm:pt-16" aria-labelledby="portal-title">
          <div className="pointer-events-none absolute inset-0">
            <div className="grid-fade absolute inset-0 opacity-60" />
            <div className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-brand-500/[0.1] blur-[120px]" />
            <div className="absolute -left-24 top-40 h-[340px] w-[340px] rounded-full bg-[#6f4e16]/10 blur-[100px]" />
            <span className="absolute left-[3%] top-6 hidden select-none font-display text-[260px] font-extrabold leading-none text-white/[0.016] lg:block">
              SP
            </span>
          </div>

          <div className="container-shell relative">
            <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
              <div className="order-2 lg:order-1">
                <span className="eyebrow">
                  <Sparkles size={13} />
                  الموقع الثاني • Saddam Player
                </span>
                <h1 id="portal-title" className="mt-5 font-display text-[clamp(2.6rem,6vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
                  Saddam
                  <br />
                  <span className="text-gold-gradient">Player</span>
                </h1>
                <p className="mt-5 max-w-lg text-[15px] leading-8 text-white/45">
                  هذه صفحتك الشخصية الثانية، مربوطة بمستودعك على GitHub. اكتب اسم المستخدم واسم
                  المستودع، وسيتحقق الموقع مباشرة من وجود الكود، وآخر عملية بناء، وحزمة APK الجاهزة
                  للتثبيت على هاتفك.
                </p>

                <div className="mt-6 grid max-w-lg gap-2 sm:grid-cols-3">
                  {[
                    { icon: Search, title: "فحص حقيقي", text: "GitHub API" },
                    { icon: Package, title: "حزمة APK", text: "من Releases" },
                    { icon: Globe, title: "موقع منشور", text: "GitHub Pages" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-400/[0.09] text-brand-300">
                        <item.icon size={12} />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold text-white/65">{item.title}</p>
                        <p dir="ltr" className="text-left font-mono text-[7px] text-white/25">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
                  <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
                    <span className="flex items-center gap-2 text-[10px] font-bold text-white/55">
                      <Terminal size={12} className="text-brand-300" /> ارفع المشروع خلال دقيقة
                    </span>
                    <button
                      type="button"
                      onClick={() => void copy("push", pushCommands.join("\n"))}
                      className="flex items-center gap-1 text-[9px] font-bold text-brand-300"
                    >
                      {copied === "push" ? <Check size={10} /> : <Copy size={10} />}
                      {copied === "push" ? "تم النسخ" : "نسخ"}
                    </button>
                  </div>
                  <pre dir="ltr" className="max-h-40 overflow-auto p-4 text-left font-mono text-[9px] leading-6 text-white/50">
                    {pushCommands.map((command) => `$ ${command}`).join("\n")}
                  </pre>
                </div>
              </div>

              <div className="relative order-1 lg:order-2">
                <div className="surface-card rounded-[24px] p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[15px] font-extrabold text-white">اربط مستودعك</h2>
                      <p className="mt-1 text-[10px] text-white/35">يُحفظ الاسم على جهازك فقط — بدون كلمات مرور.</p>
                    </div>
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.05] text-white/70">
                      <GithubMark size={17} />
                    </span>
                  </div>

                  <form onSubmit={connect} className="mt-5 space-y-3.5">
                    <div>
                      <label htmlFor="gh-user" className="text-[10px] font-bold text-white/55">اسم مستخدم GitHub</label>
                      <div className="relative mt-1.5">
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-display text-[11px] text-white/25">@</span>
                        <input
                          id="gh-user"
                          dir="ltr"
                          value={draftUser}
                          onChange={(event) => setDraftUser(event.target.value)}
                          placeholder="your-username"
                          autoComplete="off"
                          spellCheck={false}
                          className="w-full rounded-xl border border-white/[0.1] bg-[#111216] py-2.5 pr-8 pl-3 text-left font-mono text-[11px] text-white placeholder:text-white/20 transition focus:border-brand-400/50 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="gh-repo" className="text-[10px] font-bold text-white/55">اسم المستودع</label>
                      <input
                        id="gh-repo"
                        dir="ltr"
                        value={draftRepo}
                        onChange={(event) => setDraftRepo(event.target.value)}
                        placeholder="saddam-player"
                        autoComplete="off"
                        spellCheck={false}
                        className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#111216] px-3 py-2.5 text-left font-mono text-[11px] text-white placeholder:text-white/20 transition focus:border-brand-400/50 focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p className="flex items-center gap-1.5 rounded-lg border border-red-400/20 bg-red-400/[0.06] px-2.5 py-2 text-[9px] font-bold text-red-300">
                        <AlertCircle size={11} /> {formError}
                      </p>
                    )}

                    <button type="submit" disabled={loading} className="btn-gold h-11 w-full text-[12px]">
                      {loading ? <Loader2 size={15} className="animate-spin" /> : <Link2 size={15} />}
                      {loading ? "جارٍ فحص GitHub…" : "ربط وفحص المستودع"}
                    </button>
                  </form>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                    <p className="flex items-center gap-1 text-[8px] text-white/25">
                      <ShieldCheck size={10} /> مستودع عام فقط
                    </p>
                    <a href={repoSetupUrl()} target="_blank" rel="noreferrer noopener" className="flex items-center gap-1 text-[8px] font-bold text-brand-300">
                      إنشاء مستودع جديد <ExternalLink size={9} />
                    </a>
                  </div>
                </div>

                {connected && (
                  <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] p-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-emerald-400/25 bg-emerald-400/10">
                      <CheckCircle2 size={14} className="text-emerald-300" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-bold text-emerald-100/85">مرتبط: {savedUser}/{savedRepo}</p>
                      <p dir="ltr" className="mt-0.5 truncate text-left font-mono text-[7.5px] text-white/25">{repoLink}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedUser("");
                        setSavedRepo("");
                        setInspection(null);
                        onNotify("تم فصل الاتصال — يمكنك ربط مستودع آخر");
                      }}
                      aria-label="فصل الاتصال"
                      className="mr-auto grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/10 text-white/35 hover:text-red-300"
                    >
                      <Unplug size={11} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Live status */}
        <section className="relative border-t border-white/[0.06] bg-white/[0.012] py-14" aria-labelledby="status-title">
          <div className="container-shell">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id="status-title" className="text-2xl font-extrabold text-white">حالة تطبيقك على GitHub</h2>
                <p className="mt-1.5 text-[11px] text-white/35">
                  {connected
                    ? "نتيجة الفحص المباشر عبر GitHub API — اضغط تحديث لإعادة الفحص."
                    : "اربط مستودعك أعلاه لعرض الحالة الفعلية هنا."}
                </p>
              </div>
              {connected && (
                <button type="button" onClick={() => void runInspection(savedUser, savedRepo, false)} disabled={loading} className="btn-ghost h-9 self-start px-3.5 text-[10px] sm:self-auto">
                  <RefreshCw size={12} className={loading ? "animate-spin" : ""} /> تحديث الحالة
                </button>
              )}
            </div>

            <div className="mt-6 grid gap-3 lg:grid-cols-2">
              {/* Repo */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {inspection?.repo?.owner.avatar_url ? (
                      <img src={inspection.repo.owner.avatar_url} alt="" className="h-10 w-10 rounded-xl border border-white/10 object-cover" />
                    ) : (
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05] text-white/45"><GithubMark size={17} /></span>
                    )}
                    <div>
                      <p className="text-[12px] font-extrabold text-white">{repoOk ? inspection?.repo?.full_name : "المستودع"}</p>
                      <p className="mt-0.5 flex items-center gap-2 text-[8px] text-white/30">
                        {repoOk ? (
                          <>
                            <span className="flex items-center gap-0.5"><Star size={9} /> {inspection?.repo?.stargazers_count}</span>
                            <span className="flex items-center gap-0.5"><Clock size={9} /> آخر تحديث {inspection?.repo ? relativeTime(inspection.repo.pushed_at) : "—"}</span>
                          </>
                        ) : (
                          "لم يتم الفحص بعد"
                        )}
                      </p>
                    </div>
                  </div>
                  <StatusPill state={verificationState.repo}>{repoOk ? "موجود" : connected ? "غير متاح" : "بانتظار الربط"}</StatusPill>
                </div>
                <p className="mt-3 min-h-[32px] text-[9px] leading-5 text-white/30">
                  {inspection?.errors.repo
                    ? inspection.errors.repo
                    : repoOk
                      ? inspection?.repo?.description || "المستودع متصل ويمكن قراءة بياناته. تأكد أن بداخله .github/workflows/build-apk.yml."
                      : "أدخل بياناتك أعلاه ثم اضغط «ربط وفحص المستودع»."}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a href={repoLink} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-2 text-[9px] font-bold text-white/55 transition hover:border-brand-400/30 hover:text-brand-200">
                    <GithubMark size={11} /> فتح المستودع
                  </a>
                  <a href={workflowUrl(user, repo)} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-1.5 rounded-lg border border-brand-400/20 bg-brand-400/[0.06] py-2 text-[9px] font-bold text-brand-200">
                    <Rocket size={11} /> بناء APK
                  </a>
                </div>
              </div>

              {/* APK */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-400/10 text-brand-300"><FileArchive size={17} /></span>
                    <div>
                      <p className="text-[12px] font-extrabold text-white">حزمة APK الحقيقية</p>
                      <p className="mt-0.5 text-[8px] text-white/30">
                        {apkAsset ? `${apkAsset.name} • ${formatBytes(apkAsset.size)}` : "لم يُعثر على إصدار يحتوي APK"}
                      </p>
                    </div>
                  </div>
                  <StatusPill state={verificationState.apk}>{apkAsset ? "جاهزة" : "بانتظار البناء"}</StatusPill>
                </div>

                {apkAsset ? (
                  <a
                    href={apkAsset.browser_download_url}
                    download
                    className="btn-gold mt-4 h-11 w-full text-[11px]"
                  >
                    <Download size={15} /> تحميل ملف APK ({formatBytes(apkAsset.size)})
                  </a>
                ) : (
                  <div className="mt-3 rounded-xl border border-white/[0.07] bg-black/20 p-3">
                    <p className="flex items-center gap-1.5 text-[9px] font-bold text-white/55">
                      <Info size={11} className="text-brand-300/70" /> كيف تُنشئ الحزمة؟
                    </p>
                    <p className="mt-1 text-[8.5px] leading-5 text-white/30">
                      شغّل سير العمل «Build Real Android APK» من تبويب Actions، ثم أنشئ وسم إصدار:
                      <span dir="ltr" className="mx-1 font-mono text-brand-200/80">git tag v2.4.0</span>
                      ليظهر الملف هنا بزر تحميل مباشر.
                    </p>
                  </div>
                )}

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a href={releasesUrl(user, repo)} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-2 text-[9px] font-bold text-white/55">
                    <Package size={11} /> Releases
                  </a>
                  <a href={actionsUrl(user, repo)} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-2 text-[9px] font-bold text-white/55">
                    <Rocket size={11} /> Actions
                  </a>
                </div>
              </div>

              {/* Website */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><Globe size={17} /></span>
                    <div>
                      <p className="text-[12px] font-extrabold text-white">الموقع المنشور</p>
                      <p dir="ltr" className="mt-0.5 truncate text-left font-mono text-[8px] text-white/30">{siteLink}</p>
                    </div>
                  </div>
                  <StatusPill state={verificationState.pages}>{pagesOk ? "Pages مفعّل" : connected ? "غير مفعّل" : "بانتظار الربط"}</StatusPill>
                </div>
                <p className="mt-3 text-[9px] leading-5 text-white/30">
                  {pagesOk
                    ? "GitHub Pages مفعّل لهذا المستودع. افتح الرابط على الهاتف ثم «تثبيت التطبيق»."
                    : "فعّل Pages من Settings → Pages → Source: GitHub Actions. سيعمل الموقع على رابط HTTPS بعد دقيقة."}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a href={siteLink} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] py-2 text-[9px] font-bold text-emerald-200">
                    <ExternalLink size={11} /> فتح الموقع
                  </a>
                  <a href={pagesSettingsUrl(user, repo)} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-2 text-[9px] font-bold text-white/55">
                    <Globe size={11} /> إعدادات Pages
                  </a>
                </div>
              </div>

              {/* Workflow */}
              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.05] text-white/55"><Rocket size={17} /></span>
                    <div>
                      <p className="text-[12px] font-extrabold text-white">آخر عملية بناء</p>
                      <p className="mt-0.5 text-[8px] text-white/30">
                        {inspection?.run ? `تشغيل #${inspection.run.run_number} • ${relativeTime(inspection.run.created_at)}` : "لا توجد عمليات بناء بعد"}
                      </p>
                    </div>
                  </div>
                  <StatusPill state={verificationState.run}>
                    {runOk ? "ناجح" : inspection?.run?.conclusion === "failure" ? "فشل" : inspection?.run ? inspection.run.status : "بانتظار"}
                  </StatusPill>
                </div>
                <p className="mt-3 text-[9px] leading-5 text-white/30">
                  {runOk
                    ? "البناء نجح. اذهب إلى صفحة التشغيل وحمّل saddam-player-tv-apk من Artifacts، أو أنشئ إصداراً لرابط تحميل عام."
                    : inspection?.run
                      ? "راجع سجل البناء لمعرفة سبب التوقف. الأخطاء الشائعة: تعارض إعدادات JDK أو غياب Android SDK."
                      : "من Actions شغّل «Build Real Android APK» ثم انتظر ظهور النتيجة."}
                </p>
                <a href={workflowUrl(user, repo)} target="_blank" rel="noreferrer noopener" className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-brand-400/20 bg-brand-400/[0.06] py-2 text-[9px] font-bold text-brand-200">
                  <Rocket size={11} /> فتح صفحة البناء
                </a>
              </div>
            </div>

            {inspection?.errors.release && repoOk && (
              <p className="mt-3 flex items-start gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-[9px] leading-5 text-white/30">
                <Info size={11} className="mt-0.5 shrink-0 text-brand-300/60" />
                لا يوجد إصدار (Release) بعد — لذلك لا يظهر زر APK مباشر. هذا متوقع قبل إنشاء وسم v2.4.0، لكن يمكنك تحميل الحزمة من Artifacts.
              </p>
            )}
          </div>
        </section>

        {/* Exact GitHub repo creation guide */}
        <section id="repo-guide" className="relative overflow-hidden border-t border-white/[0.06] bg-white/[0.012] py-16" aria-labelledby="repo-guide-title">
          <div className="container-shell">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="eyebrow"><GithubMark size={12} /> أنت الآن في github.com/new؟</span>
                <h2 id="repo-guide-title" className="mt-4 text-3xl font-extrabold leading-tight text-white">
                  امْلأ هذه الحقول بالضبط،
                  <br />
                  <span className="text-gold-gradient">ثم اضغط «إنشاء مستودع».</span>
                </h2>
                <p className="mt-3 text-[12px] leading-7 text-white/40">
                  الشاشة التي أمامك في GitHub تطلب اسماً للمستودع. استخدم الاسم <strong className="text-brand-200">saddam-player</strong> حتى
                  تتطابق كل الروابط والأوامر في هذه الصفحة تلقائياً. لا تضف README ولا .gitignore لأن المشروع يحتويهما بالفعل.
                </p>
              </div>

              <a href={repoSetupUrl()} target="_blank" rel="noreferrer noopener" className="btn-gold h-11 shrink-0 self-start px-4 text-[11px] md:self-auto">
                <GithubMark size={14} /> فتح صفحة إنشاء المستودع
                <ExternalLink size={11} className="opacity-60" />
              </a>
            </div>

            <div className="mt-7 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="surface-card overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                  <span className="flex items-center gap-2 text-[11px] font-extrabold text-white/75">
                    <FileArchive size={13} className="text-brand-300" /> الحقول المطلوبة
                  </span>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-0.5 text-[8px] font-bold text-emerald-300">
                    نفس شاشتك
                  </span>
                </div>
                <div className="divide-y divide-white/[0.05]">
                  {repoFields.map((row, index) => (
                    <div key={row.field} className="flex items-start gap-3 px-4 py-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/[0.05] text-[8px] font-bold text-white/40">{index + 1}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[9.5px] font-bold text-white/50">{row.field}</p>
                        <p className="mt-0.5 break-words font-mono text-[10px] font-bold text-brand-200" dir="ltr">{row.value}</p>
                        <p className="mt-0.5 text-[8px] leading-4 text-white/25">{row.note}</p>
                      </div>
                      <CheckCircle2 size={12} className="mt-1 shrink-0 text-emerald-400/60" />
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/[0.07] bg-brand-400/[0.05] px-4 py-3">
                  <p className="flex items-center gap-1.5 text-[9px] font-bold text-brand-100/80">
                    <Sparkles size={11} /> بعد الضغط على «إنشاء مستودع» سيظهر لك رابط:
                  </p>
                  <p dir="ltr" className="mt-1.5 break-all rounded-md bg-black/30 px-2 py-1.5 text-left font-mono text-[9px] text-brand-200/80">
                    https://github.com/{user}/{repo || "saddam-player"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.05] p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-200/90">
                    <AlertCircle size={13} /> المشكلة التي ستواجهها الآن
                  </p>
                  <p className="mt-1.5 text-[9.5px] leading-6 text-white/40">
                    مستودعك سيكون <span className="font-bold text-white/65">فارغاً</span>، وGitHub من متصفح الهاتف
                    <span className="font-bold text-white/65"> لا يسمح برفع مجلد مشروع كامل</span> — فقط ملفات مفردة.
                    لذلك اختر أحد المسارات الثلاثة بالأسفل.
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-200/90">
                      <Smartphone size={13} /> المسار الأسهل: ثبّت نسخة الويب الآن
                    </p>
                    <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[8px] font-bold text-emerald-200">بدون GitHub</span>
                  </div>
                  <p className="mt-1.5 text-[9.5px] leading-6 text-white/40">
                    لا تحتاج انتظار APK لتجربة التطبيق. افتح رابط الموقع في Chrome ← ⋮ ← «تثبيت التطبيق».
                    ستحصل على أيقونة SADDAM على شاشتك تعمل كتطبيق مستقل.
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a href={siteLink} target="_blank" rel="noreferrer noopener" className="flex items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1.5 text-[9px] font-bold text-emerald-200">
                      <Globe size={11} /> فتح نسخة الويب
                    </a>
                    <a href="#portal-install" className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[9px] font-bold text-white/50">
                      <QrCode size={11} /> رمز QR
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-white/75">
                    <Download size={13} className="text-brand-300" /> المسار الكامل: نزّل ملفات المشروع
                  </p>
                  <p className="mt-1.5 text-[9.5px] leading-6 text-white/40">
                    حمّل حزمة ZIP تحتوي كل ملفات المشروع (بما فيها مجلدا <span dir="ltr" className="font-mono text-white/55">.github</span> و<span dir="ltr" className="font-mono text-white/55">src</span>)
                    ثم ارفعها من حاسوب، أو من هاتفك عبر Termux بالأوامر بالأسفل.
                  </p>
                  <a href={zipLink} download className="btn-gold mt-2.5 h-10 w-full text-[10px]">
                    <Download size={13} /> تحميل saddam-player-source.zip
                  </a>
                  {isLocalHost && (
                    <p className="mt-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-2.5 py-2 text-[8px] leading-4 text-amber-200/70">
                      أنت في معاينة محلية الآن، لذا يظهر 127.0.0.1 داخل الأوامر. بعد نشر الموقع على GitHub Pages
                      سيُبنى الرابط تلقائياً بموقعك العام — انسخ الأوامر من النسخة المنشورة.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#0a110e]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/15 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-emerald-400/15 text-emerald-300"><Terminal size={12} /></span>
                  <div>
                    <p className="text-[11px] font-extrabold text-emerald-100/90">أنت الآن في صفحة المستودع الفارغ؟ استخدم Codespaces</p>
                    <p className="mt-0.5 text-[8px] text-white/30">زر «Create a codespace» الموجود أمامك في GitHub — يعمل من الهاتف بالكامل.</p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[8px] font-bold text-emerald-200">
                  الطريقة الموصى بها
                </span>
              </div>

              <div className="grid gap-4 p-4 lg:grid-cols-[0.85fr_1.15fr]">
                <ol className="space-y-2">
                  {[
                    "من صفحة المستودع اضغط «Create a codespace» (أو Code ← Codespaces ← Create).",
                    "انتظر حتى يفتح VS Code داخل المتصفح، ثم افتح الطرفية Terminal ← New Terminal.",
                    "في الطرفية، الصق الأوامر المجاورة واضغط Enter. ستنزّل ملفات المشروع وترفعها للمستودع.",
                    "بعد الرفع: Actions ← Build Real Android APK ← Run workflow. ثم Releases لتحميل APK.",
                  ].map((step, index) => (
                    <li key={step} className="flex gap-2.5">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-[8px] font-bold text-emerald-200">{index + 1}</span>
                      <p className="text-[9px] leading-5 text-white/40">{step}</p>
                    </li>
                  ))}
                </ol>

                <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#080b09]">
                  <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
                    <span className="font-mono text-[8px] text-white/35">Codespace terminal</span>
                    <button
                      type="button"
                      onClick={() => void copy("codespace", codespaceCommands.join("\n"))}
                      className="flex items-center gap-1 text-[9px] font-bold text-emerald-300"
                    >
                      {copied === "codespace" ? <Check size={10} /> : <Copy size={10} />}
                      {copied === "codespace" ? "تم النسخ" : "نسخ الأوامر"}
                    </button>
                  </div>
                  <pre dir="ltr" className="max-h-52 overflow-auto p-3 text-left font-mono text-[8px] leading-5 text-emerald-100/60">
                    {codespaceCommands.join("\n")}
                  </pre>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-emerald-400/15 px-4 py-2.5">
                <a href={`${repoLink}/codespaces/new`} target="_blank" rel="noreferrer noopener" className="flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-[9px] font-extrabold text-[#07130d]">
                  <Terminal size={11} /> إنشاء Codespace الآن
                </a>
                <a href={zipLink} download className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[9px] font-bold text-white/50">
                  <Download size={11} /> أو نزّل ZIP مباشرة
                </a>
                <span className="text-[8px] text-white/25">الكود مجاني ضمن الحصة الشهرية لـ GitHub.</span>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-2.5">
                <span className="flex items-center gap-2 text-[10px] font-bold text-white/55">
                  <Terminal size={12} className="text-brand-300" /> رفع المشروع من الهاتف عبر Termux (بدون حاسوب)
                </span>
                <button
                  type="button"
                  onClick={() => void copy("termux", [...termuxPrelude, `git remote add origin ${repoLink}.git`, "git push -u origin main"].filter((line) => line && !line.startsWith("#")).join("\n"))}
                  className="flex items-center gap-1 text-[9px] font-bold text-brand-300"
                >
                  {copied === "termux" ? <Check size={10} /> : <Copy size={10} />}
                  {copied === "termux" ? "تم النسخ" : "نسخ الأوامر"}
                </button>
              </div>
              <pre dir="ltr" className="max-h-60 overflow-auto p-4 text-left font-mono text-[9px] leading-5 text-white/50">
                {[...termuxPrelude, `git remote add origin ${repoLink}.git`, "git push -u origin main"].join("\n")}
              </pre>
              <div className="border-t border-white/[0.07] px-4 py-3">
                <p className="text-[8.5px] leading-5 text-white/30">
                  عند طلب كلمة المرور استخدم <strong className="text-brand-200/80">Personal Access Token</strong> وليس كلمة مرور حسابك:
                  GitHub ← Settings ← Developer settings ← Personal access tokens ← Tokens (classic) ← Generate new token (scope: repo).
                  بدّل <span dir="ltr" className="font-mono text-white/55">saddam2355</span> باسم حسابك إن اختلف.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
              <Info size={13} className="mt-0.5 shrink-0 text-brand-300/70" />
              <p className="text-[9px] leading-6 text-white/32">
                إن كانت لديك حاسبة: نزّل ZIP ← فك الضغط ← داخل المجلد افتح الطرفية واتبع أوامر الرفع في الأعلى.
                بعد الرفع سيبدأ GitHub Actions تلقائياً؛ افتح تبويب Actions ثم Releases للحصول على ملف APK.
                هذه الصفحة ستكتشف المستودع تلقائياً بمجرد ربطه أو تحديثها.
              </p>
            </div>
          </div>
        </section>

        {/* Verification */}
        <section id="verify" className="relative border-t border-white/[0.06] py-16" aria-labelledby="verify-title">
          <div className="container-shell">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
              <div>
                <span className="eyebrow"><Search size={12} /> تحقّق بنفسك</span>
                <h2 id="verify-title" className="mt-4 text-3xl font-extrabold leading-tight text-white">
                  كيف تعرف أن التطبيق
                  <br />
                  <span className="text-gold-gradient">موجود فعلاً على GitHub؟</span>
                </h2>
                <p className="mt-4 text-[13px] leading-7 text-white/40">
                  خمس علامات واضحة. إذا تحققت كلها فالتطبيق منشور وحزمته جاهزة، وكل ما يبقى هو نقله إلى هاتفك.
                </p>
                <a href={repoLink} target="_blank" rel="noreferrer noopener" className="btn-gold mt-6 h-11 px-5 text-[12px]">
                  <GithubMark size={14} /> افتح مستودعك
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              </div>

              <ol className="space-y-2.5">
                {verifySteps.map((step, index) => (
                  <li key={step.key} className="flex gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.022] p-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.09] bg-[#111216] text-[10px] font-extrabold text-brand-300">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[12px] font-extrabold text-white/80">{step.title}</h3>
                        <StatusPill state={verificationState[step.key]}>{verificationState[step.key] === "ok" ? "تم" : verificationState[step.key] === "bad" ? "مشكلة" : "تحقق"}</StatusPill>
                      </div>
                      <p className="mt-1 text-[9.5px] leading-5 text-white/30">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Install on phone */}
        <section id="portal-install" className="relative overflow-hidden border-t border-white/[0.06] bg-white/[0.012] py-16" aria-labelledby="portal-install-title">
          <div className="container-shell">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
              <div>
                <span className="eyebrow"><Smartphone size={12} /> من GitHub إلى هاتفك</span>
                <h2 id="portal-install-title" className="mt-4 text-3xl font-extrabold leading-tight text-white">
                  تثبيت التطبيق <span className="text-gold-gradient">على الهاتف</span>
                </h2>
                <div className="mt-5 space-y-2.5">
                  {installSteps.map((step, index) => (
                    <div key={step.title} className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.022] p-3.5">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-400/10 text-[9px] font-extrabold text-brand-300">{index + 1}</span>
                      <div>
                        <p className="text-[11px] font-extrabold text-white/80">{step.title}</p>
                        <p className="mt-1 text-[9px] leading-5 text-white/32">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {apkAsset ? (
                    <a href={apkAsset.browser_download_url} download className="btn-gold h-10 px-4 text-[11px]">
                      <Download size={13} /> تحميل APK مباشرة
                    </a>
                  ) : (
                    <a href={releasesUrl(user, repo)} target="_blank" rel="noreferrer noopener" className="btn-gold h-10 px-4 text-[11px]">
                      <Package size={13} /> صفحة Releases
                    </a>
                  )}
                  <a href={siteLink} target="_blank" rel="noreferrer noopener" className="btn-ghost h-10 px-3.5 text-[10px]">
                    <Globe size={12} /> تثبيت نسخة الويب
                  </a>
                  <a href={workflowUrl(user, repo)} target="_blank" rel="noreferrer noopener" className="btn-ghost h-10 px-3.5 text-[10px]">
                    <Rocket size={12} /> بناء الحزمة
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="surface-card rounded-2xl p-5 text-center">
                  <p className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-white/55">
                    <QrCode size={12} className="text-brand-300" /> امسح من الهاتف
                  </p>
                  <div className="mx-auto mt-3 w-fit rounded-2xl border border-brand-400/20 bg-[#f5c45a] p-2.5">
                    <div className="rounded-xl bg-[#f8efdb] p-2">
                      <QRCodeSVG value={siteLink} size={132} bgColor="#f8efdb" fgColor="#101114" level="M" />
                    </div>
                  </div>
                  <p className="mt-3 text-[8px] leading-4 text-white/25">يفتح موقع Saddam Player على GitHub Pages مباشرة على هاتفك.</p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold text-white/60"><Clock size={11} className="text-brand-300" /> تحديث نسخة جديدة</p>
                  <div className="mt-2 space-y-1">
                    {tagCommands.map((command) => (
                      <code key={command} dir="ltr" className="block rounded-md border border-white/[0.06] bg-black/25 px-2 py-1.5 text-left font-mono text-[8px] text-brand-200/70">{command}</code>
                    ))}
                  </div>
                  <p className="mt-2 text-[8px] leading-4 text-white/25">ينشئ إصداراً جديداً ويُرفق APK في Releases تلقائياً.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Links */}
        <section id="portal-links" className="relative border-t border-white/[0.06] py-16" aria-labelledby="links-title">
          <div className="container-shell">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id="links-title" className="text-2xl font-extrabold text-white">كل روابطك في مكان واحد</h2>
                <p className="mt-1.5 text-[11px] text-white/35">روابط حقيقية تُبنى من اسم المستخدم والمستودع الذين أدخلتهما.</p>
              </div>
              <StatusPill state={repoOk ? "ok" : connected ? "warn" : "idle"}>
                {repoOk ? "متصل بـ GitHub" : connected ? "تعذّر التحقق" : "لم يتم الربط"}
              </StatusPill>
            </div>

            <div className="mt-5 grid gap-2 md:grid-cols-2">
              <LinkButton href={repoLink} label="المستودع" icon={<GithubMark size={13} />} copied={copied === "repo"} onCopy={() => void copy("repo", repoLink)} />
              <LinkButton href={siteLink} label="الموقع المنشور" icon={<Globe size={13} />} copied={copied === "site"} onCopy={() => void copy("site", siteLink)} />
              <LinkButton href={actionsUrl(user, repo)} label="عمليات البناء Actions" icon={<Rocket size={13} />} copied={copied === "actions"} onCopy={() => void copy("actions", actionsUrl(user, repo))} />
              <LinkButton href={releasesUrl(user, repo)} label="الإصدارات و APK" icon={<Package size={13} />} copied={copied === "releases"} onCopy={() => void copy("releases", releasesUrl(user, repo))} />
              <LinkButton href={pagesSettingsUrl(user, repo)} label="إعدادات GitHub Pages" icon={<Globe size={13} />} copied={copied === "pages"} onCopy={() => void copy("pages", pagesSettingsUrl(user, repo))} />
              <LinkButton href={`${repoLink}/settings/actions`} label="أسرار التوقيع Secrets" icon={<ShieldCheck size={13} />} copied={copied === "secrets"} onCopy={() => void copy("secrets", `${repoLink}/settings/actions`)} />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Tv, title: "تلفاز أندرويد", text: "ثبّت APK عبر Downloader أو USB." },
                { icon: Smartphone, title: "هاتف أندرويد", text: "اسمح بالمصادر غير المعروفة ثم ثبّت." },
                { icon: ShieldCheck, title: "توقيع موثوق", text: "أضف أسرار المفتاح لنسخة release." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400/[0.08] text-brand-300"><item.icon size={13} /></span>
                  <div>
                    <p className="text-[10px] font-extrabold text-white/65">{item.title}</p>
                    <p className="mt-0.5 text-[9px] leading-5 text-white/30">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-brand-400/15 bg-brand-400/[0.04] p-4">
              <Info size={14} className="mt-0.5 shrink-0 text-brand-300" />
              <p className="text-[9.5px] leading-6 text-white/35">
                <strong className="font-bold text-brand-200/80">عن الموقع الثاني:</strong> هذه صفحة مستقلة بهوية «Saddam Player» داخل نفس المشروع،
                ومسارها <span dir="ltr" className="font-mono text-white/55">#/saddam-player</span>. لإعطائها نطاقاً خاصاً بالكامل
                استخدم Settings → Pages → Custom domain، أو أنشئ مستودعاً ثانياً وادفع إليه نفس المشروع. لا يمكن للموقع
                إنشاء مستودع أو تشغيل Actions دون تسجيل دخولك إلى GitHub.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.07] bg-[#060709] py-8">
        <div className="container-shell flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <AppIcon className="h-8 w-8" />
            <div>
              <p className="font-display text-[10px] font-bold tracking-[0.12em] text-white">SADDAM PLAYER</p>
              <p className="mt-0.5 text-[7px] text-white/25">GitHub Edition • صفحة ثانية داخل نفس التطبيق</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[8px] text-white/25">
            <button type="button" onClick={onBack} className="transition hover:text-brand-300">الموقع الرئيسي</button>
            <a href={repoLink} target="_blank" rel="noreferrer noopener" className="transition hover:text-brand-300">GitHub</a>
            <span>© 2026 SADDAM STUDIO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
