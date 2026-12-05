import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Check,
  CircleCheck,
  Copy,
  ExternalLink,
  FileCode2,
  GitBranch,
  Globe2,
  KeyRound,
  Rocket,
  ShieldCheck,
  Smartphone,
  Terminal,
  Tv,
  Workflow,
  Zap,
} from "lucide-react";
import { SectionHeading } from "./Brand";
import { copyText } from "../lib/pwa";
import { cn } from "../utils/cn";

function GithubIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const pushCommands = [
  "git init",
  "git add .",
  "git commit -m \"feat: SADDAM PLAYER TV PWA\"",
  "git branch -M main",
  "git remote add origin https://github.com/USERNAME/saddam-player-tv.git",
  "git push -u origin main",
];

const keystoreCommands = [
  "keytool -genkeypair -v -keystore release.keystore \\",
  "  -alias saddamtv -keyalg RSA -keysize 2048 -validity 10000",
  "base64 -w0 release.keystore > keystore.b64",
];

const steps = [
  {
    icon: GithubIcon,
    title: "أنشئ مستودعاً على GitHub",
    description:
      "مستودع Public باسم saddam-player-tv، ثم ادفع كود المشروع إليه. كل الملفات جاهزة: سير العمل، إعداد Capacitor، وسكربت مسار Pages.",
    hint: "بدّل USERNAME باسم حسابك في أوامر الطرفية.",
    badge: "خطوة 1",
  },
  {
    icon: Globe2,
    title: "فعّل GitHub Pages",
    description:
      "Settings → Pages → Source: GitHub Actions، ثم شغّل سير العمل Deploy PWA to GitHub Pages. ستحصل على رابط HTTPS حقيقي — وهو شرط تثبيت التطبيق.",
    hint: "الرابط: https://USERNAME.github.io/saddam-player-tv/",
    badge: "تطبيق ويب مثبَّت",
  },
  {
    icon: FileCode2,
    title: "ابنِ APK حقيقياً",
    description:
      "Actions → Build Real Android APK → Run workflow. سير العمل يثبّت Capacitor وAndroid SDK ويبني حزمة APK فعلية، ثم يرفعها في Artifacts.",
    hint: "المدة 5–10 دقائق. حمّل saddam-player-tv-apk ثم فك الضغط.",
    badge: "APK حقيقي",
  },
  {
    icon: Smartphone,
    title: "ثبّت على الهاتف أو التلفاز",
    description:
      "افتح SADDAM-PLAYER-TV-debug.apk على الجهاز، اسمح بالمصادر غير المعروفة، ثم تثبيت. يعمل على Android 7+ وعلى تلفاز أندرويد.",
    hint: "للنسخة الموقّعة أضف أسرار التوقيع وأصدر وسم v2.4.0.",
    badge: "جاهز للتثبيت",
  },
];

const secrets = [
  { name: "ANDROID_KEYSTORE_BASE64", value: "محتوى keystore.b64" },
  { name: "ANDROID_KEYSTORE_PASSWORD", value: "كلمة مرور المفتاح" },
  { name: "ANDROID_KEY_ALIAS", value: "saddamtv" },
  { name: "ANDROID_KEY_PASSWORD", value: "كلمة مرور المفتاح" },
];

export function GitHubDeploy({ onNotify }: { onNotify: (message: string) => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (key: string, text: string) => {
    const ok = await copyText(text);
    setCopied(ok ? key : null);
    window.setTimeout(() => setCopied(null), 2200);
    onNotify(ok ? "تم النسخ — الصقه في الطرفية أو GitHub ✓" : "تعذّر النسخ — حدّد النص يدوياً");
  };

  return (
    <section id="github" className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28" aria-labelledby="github-title">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-24 h-[480px] w-[480px] rounded-full bg-brand-500/[0.06] blur-[120px]" />
        <div className="absolute -left-24 bottom-10 h-[360px] w-[360px] rounded-full bg-[#5d4a1a]/10 blur-[100px]" />
        <span className="absolute left-[3%] top-10 hidden select-none font-display text-[220px] font-extrabold leading-none text-white/[0.016] lg:block">
          GH
        </span>
      </div>

      <div className="container-shell relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="GitHub → تطبيق حقيقي"
            title={
              <span id="github-title">
                اربطه بـ GitHub،
                <br className="hidden sm:block" /> <span className="text-gold-gradient">واخرج بحزمة APK فعلية.</span>
              </span>
            }
            description="المشروع يحتوي مسبقاً على سيرَي عمل جاهزين: أحدهما ينشر التطبيق كـ PWA على GitHub Pages، والآخر يبني ملف APK حقيقياً بتوقيع قابل للتثبيت."
          />
          <div className="flex flex-wrap gap-2 self-start md:self-auto">
            <a href="https://github.com/new" target="_blank" rel="noreferrer noopener" className="btn-gold h-11 px-4 text-[12px]">
              <GithubIcon size={16} />
              إنشاء مستودع
              <ExternalLink size={12} className="opacity-60" />
            </a>
            <a href="https://docs.github.com/ar/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages" target="_blank" rel="noreferrer noopener" className="btn-ghost h-11 px-4 text-[11px]">
              دليل GitHub Pages
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        <div className="mt-11 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative">
            <div className="absolute bottom-8 right-[23px] top-8 w-px bg-gradient-to-b from-brand-400/35 via-white/10 to-transparent sm:right-[27px]" />
            <ol className="space-y-3">
              {steps.map((step, index) => {
                const last = index === steps.length - 1;
                return (
                  <li
                    key={step.title}
                    className={cn(
                      "relative flex gap-4 rounded-2xl border border-white/[0.065] bg-white/[0.022] p-4 transition hover:border-brand-400/20 hover:bg-white/[0.035] sm:gap-5 sm:p-5",
                      last && "border-brand-400/15 bg-brand-400/[0.04]",
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl border sm:h-[54px] sm:w-[54px]",
                        last ? "border-brand-400/35 bg-brand-400 text-[#171105]" : "border-white/[0.1] bg-[#111216] text-brand-300",
                      )}
                    >
                      <step.icon size={19} />
                      <span
                        className={cn(
                          "absolute -left-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full border text-[7px] font-bold",
                          last ? "border-brand-400 bg-brand-400 text-black" : "border-white/10 bg-[#0b0c0f] text-white/45",
                        )}
                      >
                        {index + 1}
                      </span>
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[14px] font-extrabold text-white sm:text-[15px]">{step.title}</h3>
                        <span className="rounded-full border border-brand-400/20 bg-brand-400/[0.08] px-2 py-0.5 text-[8px] font-bold text-brand-300">
                          {step.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-6 text-white/40 sm:text-[12px]">{step.description}</p>
                      {step.hint && (
                        <p className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-white/[0.06] bg-black/20 px-2.5 py-2 text-[9px] leading-5 text-white/35">
                          <CircleCheck size={11} className="mt-1 shrink-0 text-brand-400/70" />
                          {step.hint}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
                <span className="flex items-center gap-2 text-[10px] font-bold text-white/55">
                  <Terminal size={12} className="text-brand-300" /> ادفع المشروع إلى GitHub
                </span>
                <button
                  type="button"
                  onClick={() => copy("push", pushCommands.join("\n"))}
                  className="flex items-center gap-1 text-[9px] font-bold text-brand-300"
                >
                  {copied === "push" ? <Check size={10} /> : <Copy size={10} />}
                  {copied === "push" ? "تم النسخ" : "نسخ"}
                </button>
              </div>
              <pre dir="ltr" className="overflow-x-auto p-4 text-left font-mono text-[10px] leading-6 text-white/55">
                {pushCommands.map((command) => `$ ${command}`).join("\n")}
              </pre>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="surface-card relative overflow-hidden rounded-2xl p-5">
              <div className="relative flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-400/10 text-brand-300">
                  <Workflow size={14} />
                </span>
                <h3 className="text-[13px] font-extrabold text-white">سيرا العمل الجاهزان</h3>
              </div>
              <div className="relative mt-4 space-y-2.5">
                {[
                  { file: "deploy-pages.yml", label: "نشر PWA على GitHub Pages", icon: Globe2, badge: "HTTPS + تثبيت" },
                  { file: "build-apk.yml", label: "بناء APK حقيقي عبر Capacitor", icon: FileCode2, badge: "قابل للتثبيت" },
                ].map((item) => (
                  <div key={item.file} className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-black/25 p-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400/[0.09] text-brand-300">
                      <item.icon size={13} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold text-white/70">{item.label}</p>
                      <p dir="ltr" className="mt-0.5 truncate text-left font-mono text-[8px] text-white/25">.github/workflows/{item.file}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-1.5 py-0.5 text-[7px] font-bold text-emerald-300">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
              <div className="relative mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[8px] text-white/25">
                <span className="flex items-center gap-1"><GitBranch size={10} /> يعمل عند كل push إلى main</span>
                <span className="flex items-center gap-1"><Zap size={10} className="text-brand-400/70" /> دقائق معدودة</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-400/10 text-amber-300">
                  <KeyRound size={14} />
                </span>
                <h3 className="text-[12px] font-extrabold text-white">توقيع نسخة Release (اختياري)</h3>
              </div>
              <p className="mt-2 text-[9px] leading-5 text-white/30">
                بدون أسرار التوقيع تحصل على APK موقّع بمفتاح debug وقابل للتثبيت. للحصول على نسخة موقّعة
                للنشر أضف هذه الأسرار في Settings → Secrets and variables → Actions:
              </p>
              <div className="mt-2.5 space-y-1.5">
                {secrets.map((secret) => (
                  <div key={secret.name} className="flex items-center justify-between gap-2 rounded-md border border-white/[0.055] bg-black/20 px-2 py-1.5">
                    <span dir="ltr" className="truncate text-left font-mono text-[7.5px] text-brand-200/70">{secret.name}</span>
                    <span className="shrink-0 text-[7px] text-white/25">{secret.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[8px] text-white/25"><ShieldCheck size={10} /> يظل المفتاح سرياً</span>
                <button
                  type="button"
                  onClick={() => copy("keys", keystoreCommands.join("\n"))}
                  className="flex items-center gap-1 rounded-md border border-brand-400/20 bg-brand-400/[0.06] px-2 py-1 text-[8px] font-bold text-brand-200"
                >
                  {copied === "keys" ? <Check size={9} /> : <Copy size={9} />}
                  أوامر المفتاح
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] p-4">
              <p className="flex items-center gap-1.5 text-[10px] font-bold text-amber-200/80">
                <AlertTriangle size={12} /> ما يجب أن تعرفه قبل الاستخراج
              </p>
              <ul className="mt-2 space-y-2 text-[9px] leading-5 text-white/35">
                <li>• بناء APK يتم على GitHub — لا يحتاج Android Studio على جهازك.</li>
                <li>• الحزمة الناتجة تغلّف نفس واجهة الموقع، وليست مشغّل IPTV كامل البث.</li>
                <li>• تشغيل قنوات حقيقية يحتاج مشغّل HLS وبيانات مزوّد صالح.</li>
                <li>• النشر على Google Play يحتاج حساب Play Console ومراجعة.</li>
              </ul>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-3">
              <BadgeCheck size={16} className="shrink-0 text-emerald-400/80" />
              <p className="text-[9px] leading-5 text-white/40">
                كل الأوامر موجودة أيضاً في ملف <span dir="ltr" className="font-mono text-white/60">README.md</span> داخل المشروع.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-brand-400/[0.14] bg-gradient-to-l from-brand-400/[0.08] to-transparent p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-400/10 text-brand-300">
              <Rocket size={17} />
            </span>
            <div>
              <p className="text-[12px] font-extrabold text-white/80">جاهز للبدء؟ اربط المستودع الآن</p>
              <p className="mt-0.5 text-[9px] text-white/30">سير العمل موجود ويُفعّل تلقائياً بمجرد الدفع إلى main.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="#/saddam-player" className="btn-gold h-10 px-4 text-[11px]">
              <GithubIcon size={14} /> فتح بوابة Saddam Player
              <ArrowLeft size={12} className="opacity-60" />
            </a>
            <a href="https://github.com/new" target="_blank" rel="noreferrer noopener" className="btn-ghost h-10 px-3.5 text-[10px]">
              <GithubIcon size={12} /> إنشاء مستودع
            </a>
            <a href="https://github.com/settings/tokens" target="_blank" rel="noreferrer noopener" className="btn-ghost h-10 px-3.5 text-[10px]">
              <KeyRound size={12} /> إعداد الوصول
            </a>
            <a href="https://docs.github.com/ar/actions" target="_blank" rel="noreferrer noopener" className="btn-ghost h-10 px-3.5 text-[10px]">
              <Tv size={12} /> GitHub Actions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
