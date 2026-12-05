import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  Loader2,
  Package,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import { AppIcon } from "./Brand";
import { usePwaInstall } from "../lib/pwa";
import {
  formatBytes,
  inspectRepository,
  sanitizeRepo,
  sanitizeUsername,
  type RepoInspection,
} from "../lib/github";
import { getStoredToken, pushFiles, storeToken, tokenCreateUrl } from "../lib/uploadProject";
import { useLocalStorage } from "../lib/useLocalStorage";
import { cn } from "../utils/cn";

function GithubMark({ size = 12, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const AFTER_STEPS = [
  {
    icon: Rocket,
    title: "يبدأ البناء تلقائياً",
    text: "بمجرد رفع الملفات، يشغّل GitHub سير العمل Build Real Android APK من تلقاء نفسه (تبويب Actions).",
  },
  {
    icon: Package,
    title: "تُنشر الحزمة في Releases",
    text: "بعد 5–10 دقائق يظهر ملف SADDAM-PLAYER-TV.apk في صفحة Releases — الزر أعلاه يصبح فعّالاً ويظهر حجمه.",
  },
  {
    icon: Smartphone,
    title: "ثبّتها على الهاتف",
    text: "افتح الملف ← اسمح بـ «تثبيت تطبيقات غير معروفة» ← تثبيت. نفس الملف يعمل على تلفاز أندرويد.",
  },
];

export function SimpleDownload({ onBack, onNotify }: { onBack: () => void; onNotify: (message: string) => void }) {
  const [savedUser, setSavedUser] = useLocalStorage("saddam.gh.user", "saddam2355");
  const [savedRepo, setSavedRepo] = useLocalStorage("saddam.gh.repo", "saddam-player");
  const [user, setUser] = useState(savedUser);
  const [repo, setRepo] = useState(savedRepo);
  const [checking, setChecking] = useState(false);
  const [inspection, setInspection] = useState<RepoInspection | null>(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [showToken, setShowToken] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [percent, setPercent] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [done, setDone] = useState<{ uploaded: number; errors: number } | null>(null);
  const { installed, install } = usePwaInstall();

  const cleanUser = sanitizeUsername(user) || "saddam2355";
  const cleanRepo = sanitizeRepo(repo) || "saddam-player";
  const repoUrl = `https://github.com/${cleanUser}/${cleanRepo}`;
  const actionsUrl = `${repoUrl}/actions/workflows/build-apk.yml`;
  const releasesUrl = `${repoUrl}/releases/latest`;
  const settingsActions = `${repoUrl}/settings/actions`;

  const refresh = async (notify = false) => {
    setChecking(true);
    try {
      const result = await inspectRepository(cleanUser, cleanRepo);
      setInspection(result);
      if (notify) {
        onNotify(
          result.apk
            ? "الحزمة جاهزة للتحميل ✓"
            : result.repo
              ? result.run
                ? "البناء قيد التنفيذ — حدّث الحالة بعد قليل"
                : "المستودع موجود، لكن لم يبدأ البناء بعد"
              : "لم نجد المستودع — تأكد أن الاسم صحيح وأنه Public",
        );
      }
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    void refresh(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startUpload = async () => {
    if (uploading) return;
    setSavedUser(cleanUser);
    setSavedRepo(cleanRepo);
    storeToken(token.trim());
    setUploading(true);
    setPercent(0);
    setLog([]);
    setDone(null);
    try {
      const result = await pushFiles({
        owner: cleanUser,
        repo: cleanRepo,
        token: token.trim(),
        onProgress: (index, total, path) => {
          setPercent(Math.round((index / total) * 100));
          if (path) setLog((current) => [...current, path].slice(-6));
        },
      });
      setPercent(100);
      setDone({ uploaded: result.uploaded, errors: result.errors.length });
      if (result.errors.length) setLog(result.errors.slice(0, 4));
      onNotify(
        result.errors.length === 0
          ? `تم رفع ${result.uploaded} ملفاً ✓ GitHub يبني APK الآن`
          : result.uploaded > 0
            ? `رُفع ${result.uploaded} ملفاً — وفشل ${result.errors.length}`
            : "لم يُرفع شيء — راجع التوكن والصلاحيات",
      );
      window.setTimeout(() => void refresh(false), 1200);
    } catch {
      setDone({ uploaded: 0, errors: 1 });
      setLog(["تعذّر الاتصال — تحقق من الشبكة"]);
      onNotify("تعذّر الرفع — تحقق من الشبكة والتوكن");
    } finally {
      setUploading(false);
    }
  };

  const apk = inspection?.apk ?? null;
  const run = inspection?.run ?? null;
  const building = Boolean(run && (run.status === "in_progress" || run.status === "queued"));
  const runFailed = run?.conclusion === "failure";
  const tokenReady = /^(ghp_|github_pat_)/.test(token.trim()) && token.trim().length >= 20;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08090b]/92 backdrop-blur-xl">
        <div className="container-shell flex h-[68px] items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AppIcon className="h-10 w-10" />
            <div>
              <p className="font-display text-[13px] font-extrabold tracking-[0.1em] text-white">SADDAM PLAYER TV</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[8px] font-bold text-brand-400/80">
                <GithubMark size={9} /> بناء APK مباشرة من GitHub
              </p>
            </div>
          </div>
          <button type="button" onClick={onBack} className="btn-ghost h-9 px-3 text-[10px]">
            <ArrowLeft size={12} className="rotate-180" />
            الرئيسية
          </button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden pb-10 pt-10 text-center">
          <div className="pointer-events-none absolute inset-0">
            <div className="grid-fade absolute inset-0 opacity-60" />
            <div className="absolute left-1/2 -top-24 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-brand-500/[0.1] blur-[120px]" />
          </div>
          <div className="container-shell relative">
            <span className="eyebrow mx-auto"><Rocket size={12} /> زر واحد فقط</span>
            <h1 className="mx-auto mt-5 max-w-xl text-[27px] font-extrabold leading-[1.35] sm:text-4xl">
              ارفع المشروع،
              <br />
              <span className="text-gold-gradient">وGitHub يبني لك APK.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-[12px] leading-7 text-white/45">
              ضع توكن GitHub مرة واحدة، ثم اضغط زر الرفع. لا طرفية ولا ملفات ZIP.
            </p>

            <div className="mx-auto mt-6 grid max-w-md gap-2.5 sm:grid-cols-2">
              <a href={actionsUrl} target="_blank" rel="noreferrer noopener" className="btn-gold h-[50px] text-[11px]">
                <Rocket size={15} /> متابعة البناء
                <ExternalLink size={10} className="opacity-60" />
              </a>
              <a
                href={apk ? apk.browser_download_url : releasesUrl}
                {...(apk ? {} : { target: "_blank", rel: "noreferrer noopener" })}
                className={cn(
                  "flex h-[50px] items-center justify-center gap-2 rounded-xl border px-3 text-[11px] font-extrabold transition",
                  apk
                    ? "border-emerald-400/40 bg-emerald-400/[0.12] text-emerald-100"
                    : "border-white/[0.12] bg-white/[0.04] text-white/55",
                )}
              >
                {apk ? <Download size={15} /> : <Package size={15} />}
                {apk ? `تحميل APK (${formatBytes(apk.size)})` : "تحميل APK"}
              </a>
            </div>
          </div>
        </section>

        {/* The only workflow */}
        <section className="pb-8" aria-labelledby="upload-title">
          <div className="container-shell">
            <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-brand-400/25 bg-[#0c0d10]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-brand-400/[0.05] px-4 py-3">
                <h2 id="upload-title" className="flex items-center gap-2 text-[12px] font-extrabold text-brand-100">
                  <KeyRound size={13} /> ارفع ملفات المشروع إلى مستودعك
                </h2>
                <a href={tokenCreateUrl()} target="_blank" rel="noreferrer noopener" className="flex items-center gap-1 rounded-lg border border-brand-400/30 bg-brand-400/10 px-2.5 py-1 text-[9px] font-bold text-brand-200">
                  إنشاء توكن <ExternalLink size={9} />
                </a>
              </div>

              <div className="space-y-3 p-4">
                <div className="grid gap-2 sm:grid-cols-2">
                  <div>
                    <label htmlFor="gh-user" className="text-[9px] font-bold text-white/45">اسم المستخدم</label>
                    <input
                      id="gh-user"
                      dir="ltr"
                      value={user}
                      onChange={(event) => setUser(event.target.value)}
                      onBlur={() => setSavedUser(sanitizeUsername(user))}
                      className="mt-1 w-full rounded-lg border border-white/[0.1] bg-[#111216] px-3 py-2 text-left font-mono text-[10.5px] text-white focus:border-brand-400/50 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="gh-repo" className="text-[9px] font-bold text-white/45">اسم المستودع</label>
                    <input
                      id="gh-repo"
                      dir="ltr"
                      value={repo}
                      onChange={(event) => setRepo(event.target.value)}
                      onBlur={() => setSavedRepo(sanitizeRepo(repo))}
                      className="mt-1 w-full rounded-lg border border-white/[0.1] bg-[#111216] px-3 py-2 text-left font-mono text-[10.5px] text-white focus:border-brand-400/50 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="gh-token" className="text-[9px] font-bold text-white/45">
                    التوكن (Personal Access Token)
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="gh-token"
                      dir="ltr"
                      type={showToken ? "text" : "password"}
                      value={token}
                      onChange={(event) => setToken(event.target.value)}
                      onBlur={() => storeToken(token.trim())}
                      placeholder="ghp_xxxxxxxxxxxxxxxx"
                      autoComplete="off"
                      spellCheck={false}
                      className="w-full rounded-lg border border-white/[0.1] bg-[#111216] px-3 py-2 pl-16 text-left font-mono text-[10.5px] text-white placeholder:text-white/20 focus:border-brand-400/50 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken((value) => !value)}
                      className="absolute left-1.5 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-[8px] font-bold text-white/35"
                    >
                      {showToken ? "إخفاء" : "إظهار"}
                    </button>
                  </div>
                  <div className="mt-2 rounded-lg border border-white/[0.06] bg-black/20 p-2.5">
                    <p className="flex items-center gap-1.5 text-[9px] font-bold text-brand-200/90">
                      <KeyRound size={10} /> على صفحة «رمز الوصول الشخصي الجديد»:
                    </p>
                    <ol className="mt-1.5 space-y-1">
                      {[
                        "خانة «ملاحظة / Note»: اكتب saddam-player (إلزامية).",
                        "«تاريخ الانتهاء»: 30 يوماً أو 90 — لا يهم.",
                        "في «حدد النطاقات» فعّل مستودع / repo (أول مربع).",
                        "وفعّل سير العمل / workflow (تحته مباشرة).",
                        "اترك كل المربعات الأخرى فارغة.",
                        "اسحب لأسفل الصفحة واضغط Generate token الأخضر.",
                        "انسخ الرمز الذي يبدأ بـ ghp_ فوراً — لن يظهر مرة أخرى.",
                        "الصقه في الخانة أعلاه واضغط زر الرفع.",
                      ].map((line, index) => (
                        <li key={line} className="flex gap-1.5 text-[8.5px] leading-4 text-white/35">
                          <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-white/[0.07] text-[7px] font-bold text-white/50">{index + 1}</span>
                          {line}
                        </li>
                      ))}
                    </ol>
                    <p className="mt-1.5 flex items-start gap-1 text-[8px] leading-4 text-amber-200/60">
                      <AlertTriangle size={9} className="mt-0.5 shrink-0" />
                      إن نسيت صلاحية workflow سيفشل رفع ملف البناء — أعد إنشاء التوكن مع تفعيلها.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void startUpload()}
                  disabled={!tokenReady || uploading}
                  className="btn-gold h-12 w-full text-[12px] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {uploading ? <Loader2 size={16} className="animate-spin" /> : <Rocket size={16} />}
                  {uploading ? `جارٍ الرفع… ${percent}%` : "رفع المشروع كاملاً وبناء APK"}
                </button>

                {uploading && (
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full bg-brand-400 transition-all" style={{ width: `${percent}%` }} />
                  </div>
                )}

                {done && (
                  <div
                    className={cn(
                      "rounded-lg border px-3 py-2",
                      done.errors === 0 ? "border-emerald-400/25 bg-emerald-400/[0.07]" : "border-amber-400/25 bg-amber-400/[0.07]",
                    )}
                  >
                    <p className={cn("flex items-center gap-1.5 text-[10px] font-bold", done.errors === 0 ? "text-emerald-200" : "text-amber-200")}>
                      {done.errors === 0 ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                      {done.errors === 0
                        ? `تم رفع ${done.uploaded} ملفاً بنجاح — البناء بدأ تلقائياً`
                        : `رُفع ${done.uploaded}، وفشل ${done.errors}`}
                    </p>
                    {log.length > 0 && (
                      <p dir="ltr" className="mt-1 truncate text-left font-mono text-[8px] text-white/30">{log[log.length - 1]}</p>
                    )}
                  </div>
                )}

                <div className="rounded-lg border border-red-400/30 bg-red-400/[0.07] p-2.5">
                  <p className="flex items-center gap-1.5 text-[9px] font-extrabold text-red-200">
                    <AlertTriangle size={11} /> لا تشارك هذا الرمز مع أي شخص أبداً
                  </p>
                  <p className="mt-1 text-[8px] leading-4 text-white/40">
                    الرمز بمثابة كلمة مرور لحسابك. لا ترسله في محادثة أو منشور أو صورة. إن نشرته بالخطأ —
                    ألغِه فوراً من GitHub وأنشئ غيره.
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <a
                      href="https://github.com/settings/tokens"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center gap-1 rounded-md border border-red-400/30 bg-red-400/10 px-2 py-1 text-[8px] font-bold text-red-200"
                    >
                      <ExternalLink size={9} /> إلغاء الرمز الآن
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setToken("");
                        storeToken("");
                        onNotify("تم مسح الرمز من هذا الجهاز ✓");
                      }}
                      className="flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-[8px] font-bold text-white/55"
                    >
                      <ShieldCheck size={9} /> مسح الرمز من جهازي
                    </button>
                  </div>
                </div>

                {token.trim().length > 0 && !/^(ghp_|github_pat_)/.test(token.trim()) && (
                  <p className="text-[8px] font-bold text-amber-200/70">الرمز يجب أن يبدأ بـ ghp_ أو github_pat_</p>
                )}

                <p className="flex items-start gap-1.5 text-[8px] leading-4 text-white/25">
                  <ShieldCheck size={11} className="mt-0.5 shrink-0 text-emerald-400/60" />
                  التوكن يُخزَّن في متصفحك فقط، ولا يُرسل إلا إلى api.github.com. يمكنك حذفه من GitHub في أي وقت.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live status */}
        <section className="border-y border-white/[0.06] bg-white/[0.012] py-6">
          <div className="container-shell">
            <div className="mx-auto flex max-w-2xl flex-wrap items-center gap-2">
              <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold", inspection?.repo ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300" : "border-white/10 bg-white/[0.04] text-white/40")}>
                <span className={cn("h-1.5 w-1.5 rounded-full", inspection?.repo ? "bg-emerald-400" : "bg-white/30")} />
                {inspection?.repo ? "المستودع موجود" : "بانتظار الفحص"}
              </span>
              <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold", apk ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300" : building ? "border-brand-400/25 bg-brand-400/10 text-brand-300" : "border-white/10 bg-white/[0.04] text-white/40")}>
                <span className={cn("h-1.5 w-1.5 rounded-full", apk ? "bg-emerald-400" : building ? "animate-pulse bg-brand-400" : "bg-white/30")} />
                {apk ? "APK جاهز" : building ? "جارٍ البناء…" : runFailed ? "آخر بناء فشل" : "لم يُبنَ بعد"}
              </span>
              <button type="button" onClick={() => void refresh(true)} disabled={checking} className="btn-ghost h-8 px-2.5 text-[9px]">
                {checking ? <Loader2 size={10} className="animate-spin" /> : <RefreshCw size={10} />} تحديث
              </button>
              <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="mr-auto flex items-center gap-1 text-[9px] font-bold text-brand-300">
                فتح المستودع <ExternalLink size={9} />
              </a>
            </div>
          </div>
        </section>

        {/* After upload */}
        <section className="py-10">
          <div className="container-shell">
            <h2 className="mx-auto max-w-2xl text-xl font-extrabold text-white">ماذا يحدث بعد الرفع؟</h2>
            <div className="mx-auto mt-4 grid max-w-2xl gap-2.5">
              {AFTER_STEPS.map((step, index) => (
                <div key={step.title} className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.022] p-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400/10 text-brand-300">
                    <step.icon size={13} />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold text-white/80">
                      <span className="ml-1 text-brand-300">{index + 1}.</span> {step.title}
                    </p>
                    <p className="mt-1 text-[9px] leading-5 text-white/32">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-3 flex max-w-2xl flex-wrap gap-2">
              <a href={releasesUrl} target="_blank" rel="noreferrer noopener" className="btn-ghost h-9 px-3 text-[9px]">
                <Package size={11} /> صفحة Releases
              </a>
              <a href={actionsUrl} target="_blank" rel="noreferrer noopener" className="btn-ghost h-9 px-3 text-[9px]">
                <Rocket size={11} /> صفحة Actions
              </a>
              <a href={settingsActions} target="_blank" rel="noreferrer noopener" className="btn-ghost h-9 px-3 text-[9px]">
                <Terminal size={11} /> تفعيل Actions
              </a>
              <button type="button" onClick={() => void install()} className="btn-gold h-9 px-3 text-[9px]">
                <Smartphone size={11} /> {installed ? "التطبيق مثبّت ✓" : "ثبّت نسخة الويب فوراً"}
              </button>
            </div>

            <div className="mx-auto mt-4 flex max-w-2xl items-start gap-2 rounded-xl border border-amber-400/20 bg-amber-400/[0.045] p-3.5">
              <AlertTriangle size={13} className="mt-0.5 shrink-0 text-amber-300/80" />
              <div className="text-[8.5px] leading-5 text-white/35">
                <p className="font-bold text-amber-200/80">إن ظهر خطأ:</p>
                <p className="mt-0.5">• «Resource not accessible» ⟵ التوكن يفتقد صلاحية workflow.</p>
                <p>• «Not Found» ⟵ اسم المستخدم أو المستودع غير صحيح.</p>
                <p>• «Workflows aren’t being run» ⟵ فعّل Actions من Settings ← Actions ← Allow all actions.</p>
              </div>
            </div>

            <p className="mx-auto mt-4 max-w-2xl flex items-start gap-1.5 text-[8px] leading-4 text-white/22">
              <Copy size={10} className="mt-0.5 shrink-0" />
              هذا يمنحك حزمة APK حقيقية تعرض واجهة التطبيق. تشغيل بث قنوات IPTV يحتاج بيانات مزوّد صالح ومشغّل HLS — جزء لم يُنفَّذ بعد.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.07] bg-[#060709] py-6">
        <div className="container-shell flex flex-col items-center justify-between gap-2 text-[8px] text-white/22 sm:flex-row">
          <p>© 2026 SADDAM STUDIO — APK عبر GitHub</p>
          <div className="flex items-center gap-3">
            <a href={releasesUrl} target="_blank" rel="noreferrer noopener" className="transition hover:text-brand-300">الإصدارات</a>
            <button type="button" onClick={onBack} className="transition hover:text-brand-300">الرئيسية</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
