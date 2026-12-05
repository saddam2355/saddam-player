import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Check,
  CircleCheck,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Info,
  Link2,
  Rocket,
  ShieldCheck,
  Smartphone,
  Terminal,
  Tv,
  Wifi,
  Workflow,
  Zap,
} from "lucide-react";
import { APK_SIZE, APP_VERSION, AppIcon, DownloadBadge, Modal, SectionHeading } from "./Brand";
import { copyText, usePwaInstall } from "../lib/pwa";
import { cn } from "../utils/cn";

export type DownloadDevice = "phone" | "tv" | "apk";

const quickTrouble = [
  "افتح الرابط داخل Chrome أو Edge، وليس داخل تطبيق فيسبوك أو إنستغرام.",
  "التثبيت يعمل فقط على HTTPS أو localhost — وليس عند فتح الملف من الجهاز مباشرة.",
  "إن لم يظهر زر التثبيت: قائمة ⋮ ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».",
];

const steps: Record<DownloadDevice, { title: string; description: string; hint?: string }[]> = {
  phone: [
    {
      title: "افتح هذه الصفحة في Chrome على هاتفك",
      description:
        "استخدم متصفح Chrome أو Edge على أندرويد. افتح رابط هذه الصفحة نفسه، وليس لقطة شاشة أو ملفاً محمّلاً.",
      hint: "التثبيت الحقيقي يحتاج HTTPS أو localhost.",
    },
    {
      title: "اضغط «تثبيت التطبيق الآن»",
      description:
        "سيظهر مربع تأكيد من المتصفح. اضغط «تثبيت». سيُضاف SADDAM PLAYER TV إلى شاشة هاتفك بأيقونته الذهبية.",
      hint: "لو لم يظهر الزر، استخدم قائمة ⋮ ← «إضافة إلى الشاشة الرئيسية».",
    },
    {
      title: "أكّد ثم افتح من الشاشة الرئيسية",
      description:
        "يعمل التطبيق في نافذة مستقلة بدون شريط المتصفح، ويُخزَّن هيكل الصفحة للعمل عند ضعف الاتصال.",
    },
    {
      title: "أضف اشتراكك وجرّب الواجهة",
      description:
        "من «حسابي» داخل المعاينة أضف بيانات Xtream Codes أو رابط M3U. هذه النسخة تجريبية لواجهة الاستخدام ولا تبثّ قنوات فعلية.",
      hint: "لتشغيل IPTV حقيقي يلزم ربط مشغّل الفيديو (HLS) وبيانات مزوّد صالحة — هذا خارج نطاق هذه النسخة.",
    },
  ],
  tv: [
    {
      title: "ثبّت متصفحاً على تلفاز أندرويد",
      description:
        "من متجر Play على التلفاز ثبّت Puffin TV أو TV Bro، ثم افتح رابط الصفحة داخل المتصفح. بعض واجهات التلفاز لا تدعم تثبيت PWA.",
      hint: "تثبيت PWA على واجهة Android TV محدود؛ الحل الأنسب هو حزمة APK.",
    },
    {
      title: "أضف الصفحة إلى الشاشة الرئيسية",
      description:
        "من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت». ستفتح الصفحة كتطبيق مستقل إن دعم المتصفح ذلك.",
    },
    {
      title: "أو استخرج حزمة APK حقيقية",
      description:
        "استخدم PWABuilder على رابط الموقع بعد نشره على نطاق HTTPS. الأداة تولّد APK/AAB موقّعاً يُثبَّت على التلفاز مباشرة.",
      hint: "هذه هي الطريقة المعتمدة للحصول على ملف APK فعلي من موقع ويب.",
    },
    {
      title: "ثبّت الحزمة على التلفاز",
      description:
        "انقل APK عبر USB أو نزّله بتطبيق Downloader، ثم اسمح بالمصادر غير المعروفة وثبّت. بعدها أضف اشتراكك.",
    },
  ],
  apk: [
    {
      title: "انشر الموقع على HTTPS أولاً",
      description:
        "ارفع الموقع على GitHub Pages أولاً. PWABuilder يحتاج رابطاً عاماً لا localhost.",
      hint: "الأمر: npm run build ثم ارفع محتوى مجلد dist.",
    },
    {
      title: "ولّد الحزمة عبر PWABuilder",
      description:
        "افتح pwabuilder.com وألصق رابط موقعك. سيتعرّف على manifest.webmanifest وService Worker. اختر Android ثم Generate وحمّل الحزمة الموقّعة.",
    },
    {
      title: "أو استخدم Capacitor داخل المشروع",
      description: "أضف Capacitor Android إلى هذا المشروع وابنِ APK من Android Studio. الأوامر جاهزة في الدليل بالأسفل.",
    },
    {
      title: "أضف الملف للموقع",
      description: `ضع الحزمة الناتجة في public/downloads/saddam-player-tv.apk وحدّث زر APK ليشير إليه. الحجم المتوقع نحو ${APK_SIZE}.`,
      hint: "لا يمكن لأي بيئة ويب توليد APK موقّع من تلقاء نفسها — البناء يحتاج Android SDK أو خدمة بناء.",
    },
  ],
};

const capacitorCommands = [
  "npm run build",
  "npm i @capacitor/core @capacitor/cli @capacitor/android",
  'npx cap init "SADDAM PLAYER TV" tv.saddamplayer.app --web-dir dist',
  "npx cap add android",
  "npx cap sync android",
  "npx cap open android",
];

function Icon36({ device }: { device: DownloadDevice }) {
  if (device === "apk") return <FileCode2 size={18} />;
  if (device === "tv") return <Tv size={18} />;
  return <Smartphone size={18} />;
}

function deviceLabel(device: DownloadDevice) {
  if (device === "apk") return "حزمة APK";
  if (device === "tv") return "تلفاز أندرويد";
  return "هاتف أندرويد";
}

function useCopyLink(onNotify: (message: string) => void) {
  const { link } = usePwaInstall();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const ok = await copyText(link);
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 2200);
    onNotify(ok ? "تم نسخ رابط الصفحة الحقيقي ✓" : "انسخ الرابط من شريط العنوان في المتصفح");
  };
  return { link, copied, copy };
}

export function DownloadSection({
  onDownload,
  onNotify,
}: {
  onDownload: (device: DownloadDevice) => void;
  onNotify: (message: string) => void;
}) {
  const { canInstall, installed, install, isSecure } = usePwaInstall();
  const { link, copied, copy } = useCopyLink(onNotify);

  const handleInstall = async () => {
    const result = await install();
    if (result === "accepted") onNotify("تم تثبيت التطبيق على جهازك ✓ ابحث عن أيقونته في الشاشة الرئيسية");
    else if (result === "dismissed") onNotify("أُلغي التثبيت — يمكنك المحاولة من جديد");
    else onNotify("التثبيت التلقائي غير متاح هنا — اتبع الخطوات اليدوية من زر «دليل التثبيت»");
  };

  return (
    <section id="download" className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="download-title">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-400/20 to-transparent" />
        <div className="absolute right-1/2 top-1/3 h-[450px] w-[800px] translate-x-1/2 rounded-full bg-brand-500/[0.08] blur-[130px]" />
      </div>

      <div className="container-shell relative">
        <SectionHeading
          align="center"
          eyebrow="التثبيت الحقيقي — يعمل الآن"
          title={
            <span id="download-title">
              ثبّت التطبيق على جهازك، <span className="text-gold-gradient">بدون متجر وبدون APK.</span>
            </span>
          }
          description="هذه الصفحة هي التطبيق. ثبّتها من المتصفح على شاشة الهاتف لتعمل كتطبيق مستقل. أما ملف APK فلا يوفّره المتصفح وحده — وشرح استخراجه الحقيقي بالأسفل."
        />

        <div className="relative mt-11 overflow-hidden rounded-[30px] border border-brand-400/20 bg-gradient-to-br from-[#191509] via-[#0f100f] to-[#0a0b0d] shadow-[0_40px_100px_-50px_rgba(245,196,90,0.35)]">
          <div className="pointer-events-none absolute inset-0">
            <div className="grid-fade absolute inset-0 opacity-40" />
            <div className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-brand-400/[0.1] blur-[70px]" />
            <span className="absolute -bottom-32 -left-4 select-none font-display text-[300px] font-extrabold leading-none text-brand-300/[0.035]">S</span>
          </div>

          <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-[1fr_300px] lg:items-center lg:gap-12 lg:p-11">
            <div>
              <div className="flex items-center gap-3">
                <AppIcon className="h-14 w-14" glow />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-sm font-bold tracking-wide text-white">SADDAM PLAYER TV</h3>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
                      نسخة الويب — قابلة للتثبيت
                    </span>
                  </div>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-white/35">
                    <span>إصدار {APP_VERSION}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span>يعمل على Android وTV وiOS وسطح المكتب</span>
                  </p>
                </div>
              </div>

              <div
                className={cn(
                  "mt-5 flex items-start gap-2.5 rounded-xl border p-3 text-[10px] leading-5",
                  installed
                    ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-200/80"
                    : canInstall
                      ? "border-brand-400/25 bg-brand-400/[0.07] text-brand-100/80"
                      : "border-white/[0.08] bg-white/[0.025] text-white/45",
                )}
              >
                {installed ? <BadgeCheck size={14} className="mt-0.5 shrink-0" /> : canInstall ? <Zap size={14} className="mt-0.5 shrink-0" /> : <Info size={14} className="mt-0.5 shrink-0" />}
                <span>
                  {installed
                    ? "التطبيق مثبّت بالفعل على هذا الجهاز. افتحه من الشاشة الرئيسية."
                    : canInstall
                      ? "هذا المتصفح يدعم التثبيت المباشر. اضغط الزر — سيظهر تأكيد من المتصفح."
                      : isSecure
                        ? "التثبيت التلقائي قد لا يظهر في المعاينة. استخدم قائمة المتصفح: ⋮ ← «تثبيت التطبيق»، أو اتبع الدليل."
                        : "أنت تتصفّح عبر اتصال غير آمن. التثبيت يتطلب HTTPS — بعد نشر الموقع سيعمل الزر تلقائياً."}
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleInstall}
                  disabled={installed}
                  className={cn("btn-gold relative h-[54px] overflow-hidden px-5 text-[13px]", installed && "opacity-60")}
                >
                  <Smartphone size={17} />
                  {installed ? "التطبيق مثبّت ✓" : "تثبيت التطبيق على جهازي"}
                  <ArrowLeft size={14} className="opacity-50" />
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onDownload("phone")}
                    className="btn-ghost h-[54px] px-3 text-[11px]"
                  >
                    <Download size={14} />
                    دليل التثبيت
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownload("apk")}
                    className="btn-ghost h-[54px] px-3 text-[11px]"
                  >
                    <FileCode2 size={14} />
                    استخراج APK
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[9px] font-bold text-white/30">
                <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-emerald-400/70" /> بدون متجر وبدون أذونات</span>
                <span className="flex items-center gap-1.5"><Wifi size={12} className="text-brand-400/70" /> يعمل عند ضعف الاتصال</span>
                <span className="flex items-center gap-1.5"><Zap size={12} className="text-brand-400/70" /> تثبيت فوري</span>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-400/15 bg-[#0b0c0f]/70 p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white/55">افتح نفس الصفحة على جهازك</span>
                <DownloadBadge className="border-0 bg-transparent p-0 text-[8px]" />
              </div>
              <div className="mx-auto mt-4 w-fit rounded-2xl border border-brand-400/20 bg-[#f5c45a] p-2.5 shadow-[0_18px_40px_-20px_rgba(245,196,90,0.45)]">
                <div className="rounded-xl bg-[#f8efdb] p-2">
                  <QRCodeSVG value={link} size={136} bgColor="#f8efdb" fgColor="#101114" level="M" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-black/20 p-2">
                <AppIcon className="h-7 w-7" rounded="rounded-[24%]" />
                <p dir="ltr" className="min-w-0 flex-1 truncate text-left font-display text-[7px] text-brand-300/70">
                  {link}
                </p>
                <button
                  type="button"
                  onClick={copy}
                  aria-label="نسخ رابط الصفحة"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/10 text-white/40 transition hover:border-brand-400/30 hover:text-brand-300"
                >
                  {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                </button>
              </div>
              <p className="mt-3 text-center text-[8px] leading-4 text-white/25">
                امسح الرمز بالهاتف لفتح هذه الصفحة وتثبيتها مباشرة.
              </p>
            </div>
          </div>

          <div className="relative border-t border-amber-400/15 bg-amber-400/[0.05] px-6 py-4 sm:px-9 lg:px-11">
            <p className="flex items-start gap-2 text-[10px] leading-6 text-amber-100/70">
              <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-300/80" />
              <span>
                <strong className="font-bold text-amber-200/90">بصراحة:</strong> هذا الموقع هو التطبيق القابل للتثبيت. لا يوجد ملف APK جاهز في المشروع،
                وأي زر يحمّل ملفاً وهمياً هو مجرد محاكاة. للحصول على APK حقيقي اتبع دليل «استخراج APK» — أو استخدم نسخة الويب المثبّتة فوراً.
              </span>
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Smartphone, title: "هاتف أندرويد", text: "تثبيت مباشر من Chrome", device: "phone" as const, badge: "يعمل الآن" },
            { icon: Tv, title: "تلفاز أندرويد", text: "متصفح TV أو APK حقيقي", device: "tv" as const, badge: "دليل" },
            { icon: FileCode2, title: "حزمة APK", text: "PWABuilder / Capacitor", device: "apk" as const, badge: "استخراج" },
          ].map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onDownload(item.device)}
              className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.018] px-4 py-3 text-right transition hover:border-brand-400/25 hover:bg-brand-400/[0.04]"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400/[0.08] text-brand-300">
                <item.icon size={14} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-extrabold text-white/65">{item.title}</span>
                <span className="mt-0.5 block text-[9px] text-white/30">{item.text}</span>
              </span>
              <span className="rounded-full border border-brand-400/20 bg-brand-400/[0.07] px-2 py-0.5 text-[8px] font-bold text-brand-300">
                {item.badge}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InstallGuide({
  onDownload,
  onNotify,
}: {
  onDownload: (device: DownloadDevice) => void;
  onNotify: (message: string) => void;
}) {
  const [device, setDevice] = useState<DownloadDevice>("phone");
  const { canInstall, installed, install, link } = usePwaInstall();
  const [copied, setCopied] = useState(false);

  const stepList = steps[device];

  const copyCommands = async () => {
    const ok = await copyText(capacitorCommands.join("\n"));
    onNotify(ok ? "تم نسخ أوامر Capacitor ✓" : "تعذّر النسخ — حدّد الأوامر يدوياً");
  };

  return (
    <section id="install" className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28" aria-labelledby="install-title">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-40 h-[500px] w-[500px] rounded-full bg-brand-500/[0.06] blur-[110px]" />
      </div>
      <div className="container-shell relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="خطوة بخطوة"
            title={
              <span id="install-title">
                من المتصفح إلى شاشتك،
                <br className="hidden sm:block" /> <span className="text-gold-gradient">في 4 خطوات حقيقية.</span>
              </span>
            }
            description="اختر ما تريد: تثبيت نسخة الويب الآن، تشغيلها على التلفاز، أو استخراج ملف APK حقيقي باستخدام أدوات البناء."
          />
          <div className="flex flex-wrap self-start rounded-xl border border-white/[0.09] bg-white/[0.03] p-1 md:self-auto">
            {(["phone", "tv", "apk"] as DownloadDevice[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDevice(item)}
                aria-pressed={device === item}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2.5 text-[11px] font-extrabold transition",
                  device === item ? "bg-brand-400 text-[#171105] shadow-md" : "text-white/45 hover:text-white/75",
                )}
              >
                <Icon36 device={item} />
                {deviceLabel(item)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="relative">
            <div className="absolute bottom-8 right-[23px] top-8 w-px bg-gradient-to-b from-brand-400/35 via-white/10 to-transparent sm:right-[27px]" />
            <ol className="space-y-3">
              {stepList.map((step, index) => {
                const last = index === stepList.length - 1;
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
                      <Icon36 device={device} />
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
                      <h3 className="text-[14px] font-extrabold text-white sm:text-[15px]">{step.title}</h3>
                      <p className="mt-1.5 text-[11px] leading-6 text-white/40 sm:text-[12px]">{step.description}</p>
                      {step.hint && (
                        <p className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-white/[0.06] bg-black/20 px-2.5 py-2 text-[9px] leading-5 text-white/35">
                          <Info size={11} className="mt-1 shrink-0 text-brand-400/70" />
                          {step.hint}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            {device === "apk" && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0c10]">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
                  <span className="flex items-center gap-2 text-[10px] font-bold text-white/55">
                    <Terminal size={12} className="text-brand-300" /> أوامر Capacitor
                  </span>
                  <button type="button" onClick={copyCommands} className="flex items-center gap-1 text-[9px] font-bold text-brand-300">
                    <Copy size={10} /> نسخ
                  </button>
                </div>
                <pre dir="ltr" className="overflow-x-auto p-4 text-left font-mono text-[10px] leading-6 text-white/55">
                  {capacitorCommands.map((command) => `$ ${command}`).join("\n")}
                </pre>
              </div>
            )}

            <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-brand-400/[0.14] bg-gradient-to-l from-brand-400/[0.08] to-transparent p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-400/10 text-brand-300">
                  {device === "apk" ? <FileCode2 size={16} /> : <Download size={16} />}
                </span>
                <div>
                  <p className="text-[11px] font-extrabold text-white/75">
                    {device === "phone" ? (installed ? "التطبيق مثبّت على جهازك" : "جاهز للتثبيت الآن") : device === "tv" ? "أفضل طريقة للتلفاز" : "ابنِ حزمتك الحقيقية"}
                  </p>
                  <p className="mt-0.5 text-[9px] text-white/30">
                    {device === "apk" ? "يحتاج نطاق HTTPS + Android SDK أو PWABuilder" : "بدون APK — مباشرة من المتصفح"}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    if (device !== "apk") {
                      const result = await install();
                      onNotify(
                        result === "accepted"
                          ? "تم تثبيت التطبيق ✓"
                          : result === "unavailable"
                            ? "التثبيت التلقائي غير متاح هنا — استخدم قائمة المتصفح أو الدليل"
                            : "أُلغي التثبيت",
                      );
                    } else {
                      onDownload("apk");
                    }
                  }}
                  className="btn-gold h-10 px-4 text-[11px]"
                >
                  {device === "apk" ? <FileCode2 size={14} /> : <Smartphone size={14} />}
                  {device === "apk" ? "تفاصيل الاستخراج" : installed ? "مثبّت ✓" : canInstall ? "تثبيت الآن" : "طريقة التثبيت"}
                </button>
                <a href="#/saddam-player" className="btn-gold h-10 px-3.5 text-[10px]">
                  <FileCode2 size={12} />
                  إنتاج APK عبر GitHub
                </a>
                <a href="https://www.pwabuilder.com/" target="_blank" rel="noreferrer noopener" className="btn-ghost h-10 px-3.5 text-[10px]">
                  <ExternalLink size={12} />
                  PWABuilder
                </a>
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="surface-card relative overflow-hidden rounded-2xl p-5">
              <div className="relative flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-400/10 text-emerald-300">
                  <CircleCheck size={14} />
                </span>
                <h3 className="text-[13px] font-extrabold text-white">ما الذي يعمل فعلاً؟</h3>
              </div>
              <ul className="relative mt-4 space-y-3 text-[10px] leading-5 text-white/40">
                {[
                  "تثبيت الموقع كتطبيق ويب على الهاتف مباشرة.",
                  "واجهة المشغّل التجريبية وكل تفاعلاتها.",
                  "إضافة اشتراكات Xtream/M3U (داخل المعاينة فقط).",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={12} className="mt-1 shrink-0 text-emerald-400/80" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="relative mt-4 border-t border-white/[0.07] pt-3">
                <p className="text-[9px] font-bold text-white/40">يحتاج بناءً إضافياً:</p>
                <ul className="mt-2 space-y-2 text-[9px] leading-5 text-white/25">
                  {["بث IPTV حقيقي وتشغيل HLS", "قراءة قوائم M3U من مزوّدك", "حزمة APK موقّعة للنشر"].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <AlertTriangle size={10} className="mt-1 shrink-0 text-amber-400/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-[13px] font-extrabold text-white">الرابط الحقيقي</h3>
                <Link2 size={13} className="text-brand-300/70" />
              </div>
              <p dir="ltr" className="mt-2 break-all text-left font-display text-[8px] leading-4 text-white/35">{link}</p>
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyText(link);
                  setCopied(ok);
                  onNotify(ok ? "تم نسخ الرابط ✓ أرسله لجهازك" : "انسخ الرابط يدوياً");
                  window.setTimeout(() => setCopied(false), 2000);
                }}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-brand-400/20 bg-brand-400/[0.06] py-2 text-[10px] font-bold text-brand-200 transition hover:bg-brand-400/[0.1]"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? "تم النسخ ✓" : "نسخ رابط التطبيق"}
              </button>
            </div>

            <div className="rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] p-4">
              <p className="flex items-center gap-1.5 text-[10px] font-bold text-amber-200/80">
                <AlertTriangle size={12} /> إذا لم يعمل التثبيت
              </p>
              <ul className="mt-2 space-y-2">
                {quickTrouble.map((item) => (
                  <li key={item} className="text-[9px] leading-5 text-white/35">• {item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function DownloadModal({
  open,
  device,
  onDeviceChange,
  onClose,
  onNotify,
}: {
  open: boolean;
  device: DownloadDevice;
  onDeviceChange: (device: DownloadDevice) => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}) {
  const { canInstall, installed, install, link, isSecure } = usePwaInstall();
  const [copied, setCopied] = useState(false);
  const [cmdCopied, setCmdCopied] = useState(false);

  const doInstall = async () => {
    const result = await install();
    onNotify(
      result === "accepted"
        ? "تم التثبيت ✓ افتح التطبيق من شاشة جهازك"
        : result === "dismissed"
          ? "أُلغي التثبيت — يمكنك إعادة المحاولة"
          : "التثبيت التلقائي غير متاح هنا — اتبع الخطوات اليدوية",
    );
  };

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-[640px]" label="تثبيت SADDAM PLAYER TV واستخراج APK">
      <div className="relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#1a160b] to-[#0c0d10] p-6 sm:p-7">
        <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-brand-400/10 blur-3xl" />
        <div className="relative flex items-center gap-3.5">
          <AppIcon className="h-14 w-14" glow />
          <div>
            <p className="text-[9px] font-bold tracking-[0.18em] text-brand-400/70">INSTALL CENTER • REAL PWA</p>
            <h2 className="mt-1 text-lg font-extrabold text-white sm:text-xl">تثبيت SADDAM PLAYER TV</h2>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[9px] text-white/35">
              الإصدار {APP_VERSION} <span className="text-white/15">•</span> نسخة ويب قابلة للتثبيت
              <span className="text-white/15">•</span> {installed ? "مثبّت" : canInstall ? "التثبيت متاح" : isSecure ? "تثبيت يدوي" : "يتطلب HTTPS"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-h-[calc(88dvh-110px)] overflow-y-auto p-5 sm:p-6">
        <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/[0.05] p-3.5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-extrabold text-emerald-200/90">
                <BadgeCheck size={13} /> {installed ? "التطبيق مثبّت على هذا الجهاز" : "تثبيت مباشر — بدون APK"}
              </p>
              <p className="mt-1 text-[9px] leading-5 text-white/35">
                {installed
                  ? "افتحه من أيقونة SADDAM على الشاشة الرئيسية."
                  : "يعمل على Chrome وEdge. إن لم يظهر المربع، استخدم قائمة المتصفح ← تثبيت التطبيق."}
              </p>
            </div>
            <button type="button" onClick={doInstall} disabled={installed} className={cn("btn-gold h-10 shrink-0 px-4 text-[11px]", installed && "opacity-60")}>
              <Smartphone size={14} />
              {installed ? "مثبّت ✓" : "تثبيت الآن"}
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-1.5" role="tablist" aria-label="خيارات التثبيت">
          {(["phone", "tv", "apk"] as DownloadDevice[]).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={device === item}
              onClick={() => onDeviceChange(item)}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-[10px] font-extrabold transition",
                device === item ? "bg-brand-400 text-[#171105]" : "text-white/45 hover:text-white",
              )}
            >
              <Icon36 device={item} />
              {deviceLabel(item)}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_150px]">
          <div className="rounded-xl border border-white/[0.08] bg-black/20 p-4">
            <p className="text-[10px] font-bold text-white/60">رابط التطبيق الحقيقي</p>
            <p dir="ltr" className="mt-1.5 break-all text-left font-display text-[8px] leading-4 text-white/35">{link}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyText(link);
                  setCopied(ok);
                  onNotify(ok ? "تم نسخ رابط الصفحة ✓" : "انسخ الرابط يدوياً");
                  window.setTimeout(() => setCopied(false), 2000);
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand-400/25 bg-brand-400/[0.07] py-2 text-[9px] font-bold text-brand-200"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                {copied ? "تم النسخ ✓" : "نسخ الرابط"}
              </button>
              <a href={link} target="_blank" rel="noreferrer noopener" className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[9px] font-bold text-white/50">
                <ExternalLink size={11} /> فتح
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#f6eedc] p-2.5">
            <QRCodeSVG value={link} size={108} bgColor="#f6eedc" fgColor="#111214" level="M" />
            <p className="mt-2 text-center text-[8px] font-bold text-[#6d6048]">افتحها على جهازك</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-extrabold text-white">الخطوات — {deviceLabel(device)}</h3>
            {device === "apk" && (
              <a href="https://www.pwabuilder.com/" target="_blank" rel="noreferrer noopener" className="flex items-center gap-1 text-[9px] font-bold text-brand-300">
                فتح PWABuilder <ExternalLink size={10} />
              </a>
            )}
          </div>
          <ol className="mt-2.5 space-y-2">
            {steps[device].map((step, index) => (
              <li key={step.title} className="flex gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-400/10 text-[8px] font-extrabold text-brand-300">
                  {index + 1}
                </span>
                <div>
                  <p className="text-[9.5px] font-bold text-white/65">{step.title}</p>
                  <p className="mt-0.5 text-[8px] leading-4 text-white/30">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {device === "apk" && (
          <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0c10]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
              <span className="flex items-center gap-1.5 text-[9px] font-bold text-white/50">
                <Terminal size={11} className="text-brand-300" /> Capacitor — بديل PWABuilder
              </span>
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyText(capacitorCommands.join("\n"));
                  setCmdCopied(ok);
                  onNotify(ok ? "تم نسخ الأوامر ✓" : "تعذّر النسخ");
                  window.setTimeout(() => setCmdCopied(false), 2000);
                }}
                className="flex items-center gap-1 text-[8px] font-bold text-brand-300"
              >
                {cmdCopied ? <Check size={9} /> : <Copy size={9} />} نسخ
              </button>
            </div>
            <pre dir="ltr" className="max-h-36 overflow-auto p-3 text-left font-mono text-[9px] leading-5 text-white/50">
              {capacitorCommands.map((command) => `$ ${command}`).join("\n")}
            </pre>
          </div>
        )}

        {device === "apk" && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-400/15 bg-amber-400/[0.05] p-3">
            <AlertTriangle size={13} className="mt-0.5 shrink-0 text-amber-300/80" />
            <p className="text-[9px] leading-5 text-white/35">
              لا يستطيع المتصفح أو هذه البيئة إنتاج APK موقّع. استخدم PWABuilder (مجاني) أو Android Studio/Capacitor.
              بعد الحصول على الملف ضعه في <span dir="ltr" className="font-mono text-white/50">public/downloads/</span> ليصبح التحميل متاحاً للجميع.
            </p>
          </div>
        )}

        {device !== "apk" && (
          <div className="mt-3 rounded-xl border border-white/[0.065] bg-white/[0.02] p-3">
            <p className="flex items-center gap-1.5 text-[9px] font-bold text-white/45">
              <Info size={11} className="text-brand-300/70" /> التثبيت لا يعمل داخل المعاينة المضمّنة؟
            </p>
            <p className="mt-1 text-[8px] leading-4 text-white/30">
              افتح رابط الصفحة في تبويب مستقل على Chrome. بعض المتصفحات المدمجة تمنع طلب التثبيت. يمكنك دائماً اختيار
              «إضافة إلى الشاشة الرئيسية» من القائمة — النتيجة نفسها.
            </p>
          </div>
        )}

        <div className="mt-4 flex flex-col items-stretch justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 sm:flex-row sm:items-center">
          <p className="flex items-center gap-1.5 text-[8px] leading-4 text-white/25">
            <Rocket size={11} className="shrink-0 text-brand-300/60" />
            نسخة الويب تعمل الآن فعلياً. تطبيق IPTV الكامل (بث M3U حقيقي) يحتاج ربط مشغّل وبيانات مزوّد.
          </p>
          <button type="button" onClick={onClose} className="btn-ghost h-9 shrink-0 px-4 text-[10px]">
            حسناً، فهمت
          </button>
        </div>
      </div>
    </Modal>
  );
}
