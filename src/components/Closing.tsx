import { useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  Camera,
  Download,
  Mail,
  MessageCircle,
  Play,
  Plus,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tv,
  Video,
} from "lucide-react";
import { APK_SIZE, APP_VERSION, AppIcon, SectionHeading } from "./Brand";
import { faqs } from "../data";
import { cn } from "../utils/cn";

export function FAQ({ onNotify }: { onNotify: (message: string) => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative border-t border-white/[0.06] py-20 sm:py-28" aria-labelledby="faq-title">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 top-16 h-[420px] w-[420px] rounded-full bg-brand-500/[0.055] blur-[110px]" />
      </div>
      <div className="container-shell relative">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="الأسئلة الشائعة"
              title={<span id="faq-title">كل ما تريد <span className="text-gold-gradient">معرفته.</span></span>}
              description="إجابات سريعة عن التحميل، الاشتراكات، والتوافق مع أجهزتك. إن لم تجد إجابتك، نحن قريبون."
            />
            <div className="surface-card mt-7 rounded-2xl p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-400/10 text-brand-300">
                <MessageCircle size={18} />
              </span>
              <h3 className="mt-3 text-[14px] font-extrabold text-white">ما زال لديك سؤال؟</h3>
              <p className="mt-1.5 text-[10px] leading-6 text-white/35">
                تحتاج مساعدة في اختيار الإصدار أو إعداد قائمة القنوات؟ فريق الدعم سيسعد بمساعدتك.
              </p>
              <button
                type="button"
                onClick={() => onNotify("تم تسجيل طلبك — سيتواصل معك الدعم قريباً")}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-brand-400/20 bg-brand-400/[0.06] py-2.5 text-[10px] font-bold text-brand-200 transition hover:bg-brand-400/[0.1]"
              >
                <Mail size={12} /> تواصل مع الدعم
              </button>
            </div>
          </div>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className="group flex w-full items-start gap-4 py-5 text-right"
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors",
                        isOpen
                          ? "border-brand-400/40 bg-brand-400/15 text-brand-300"
                          : "border-white/10 bg-white/[0.03] text-white/35 group-hover:border-brand-400/25 group-hover:text-brand-300",
                      )}
                    >
                      <Plus size={12} className={cn("transition-transform duration-300", isOpen && "rotate-45")} />
                    </span>
                    <span className="flex-1">
                      <span className={cn("block text-[13px] font-extrabold leading-6 transition-colors sm:text-[14px]", isOpen ? "text-brand-100" : "text-white/70 group-hover:text-white")}>
                        {faq.q}
                      </span>
                      <span
                        id={`faq-panel-${index}`}
                        className={cn(
                          "grid overflow-hidden transition-all duration-300",
                          isOpen ? "grid-rows-[1fr] pt-2 opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <span className="min-h-0 text-[11px] leading-7 text-white/35 sm:text-[12px]">{faq.a}</span>
                      </span>
                    </span>
                    <ChevronDown
                      size={14}
                      className={cn("mt-1.5 shrink-0 text-white/20 transition-transform duration-300", isOpen && "rotate-180 text-brand-400/60")}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA({
  onDownload,
  onIntro,
}: {
  onDownload: () => void;
  onIntro: () => void;
}) {
  return (
    <section className="relative pb-20 pt-4 sm:pb-28" aria-labelledby="final-cta-title">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[30px] border border-brand-200/25 bg-gradient-to-br from-[#ffe49b] via-[#f3c45a] to-[#d49b2f] px-6 py-10 shadow-[0_40px_100px_-40px_rgba(245,196,90,0.6)] sm:px-10 sm:py-12 lg:px-14">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.65) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.65) 1px, transparent 1px)", backgroundSize: "46px 46px" }} />
            <span className="absolute -bottom-24 left-[-10px] select-none font-display text-[300px] font-extrabold leading-none text-black/[0.055]">S</span>
            <span className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/20 blur-[60px]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/60 to-transparent" />
          </div>

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-black/[0.07] px-3 py-1 text-[10px] font-extrabold text-black/60">
                <Sparkles size={11} />
                {APP_VERSION} • {APK_SIZE} • Android 7+
              </span>
              <h2 id="final-cta-title" className="mt-4 text-3xl font-extrabold leading-[1.25] text-[#171105] sm:text-4xl md:text-[2.8rem]">
                شاشتك تنتظرك الليلة.
                <br />
                اجعلها تجربة لا تُنسى.
              </h2>
              <p className="mt-3 max-w-md text-[12px] font-medium leading-7 text-black/50 sm:text-[13px]">
                حمّل SADDAM PLAYER TV، أضف اشتراكك، واستمتع بقنواتك وأفلامك في واجهة
                عربية صُممت لتبقى.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={onDownload}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#141209] px-6 text-[13px] font-extrabold text-brand-100 shadow-[0_18px_35px_-15px_rgba(0,0,0,0.65)] transition hover:-translate-y-0.5 hover:bg-[#201c10]"
                >
                  <Download size={17} />
                  ثبّت التطبيق
                </button>
                <button
                  type="button"
                  onClick={onIntro}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-black/15 bg-white/20 px-5 text-[12px] font-extrabold text-[#171105] backdrop-blur-sm transition hover:bg-white/30"
                >
                  <Play size={14} fill="currentColor" />
                  شاهد الإنترو
                </button>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[9px] font-bold text-black/40">
                <span className="flex items-center gap-1"><ShieldCheck size={11} /> تثبيت آمن</span>
                <span className="flex items-center gap-1"><Smartphone size={11} /> هاتف</span>
                <span className="flex items-center gap-1"><Tv size={11} /> تلفاز</span>
              </div>
            </div>

            <div className="relative mx-auto shrink-0 lg:mx-0">
              <div className="absolute inset-0 animate-glow rounded-full bg-white/30 blur-3xl" />
              <div className="relative rotate-[-4deg] rounded-[30px] border border-white/30 bg-black/10 p-3 backdrop-blur-sm">
                <AppIcon className="h-32 w-32 sm:h-40 sm:w-40" rounded="rounded-[24%]" />
              </div>
              <div className="absolute -bottom-4 right-1/2 flex translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-black/10 bg-[#f9e7b8] px-3 py-1.5 text-[9px] font-extrabold text-[#3d2d0e] shadow-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                الإصدار الجديد متاح
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({
  onDownload,
  onIntro,
  onNotify,
}: {
  onDownload: () => void;
  onIntro: () => void;
  onNotify: (message: string) => void;
}) {
  const appLinks = [
    { label: "مميزات التطبيق", href: "#features" },
    { label: "معاينة الواجهة", href: "#preview" },
    { label: "تثبيت التطبيق", href: "#download" },
    { label: "دليل التثبيت", href: "#install" },
    { label: "تحميل الموقع والتطبيق (ZIP)", href: "#/saddam-player" },
  ];
  const supportLinks = [
    { label: "الأسئلة الشائعة", href: "#faq" },
    { label: "توافق الأجهزة", href: "#install" },
    { label: "إنترو التطبيق", action: onIntro },
    { label: "تواصل معنا", action: () => onNotify("راسلنا على support@saddamplayer.tv") },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#060709] pt-14" id="legal">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-400/20 to-transparent" />
      <div className="pointer-events-none absolute -bottom-28 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-brand-500/[0.055] blur-[100px]" />
      <div className="container-shell relative">
        <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <AppIcon className="h-12 w-12" />
              <div>
                <p className="font-display text-[13px] font-extrabold tracking-[0.13em] text-white">SADDAM PLAYER TV</p>
                <p className="mt-1 text-[9px] text-white/30">مشغّل IPTV للهاتف وتلفاز أندرويد</p>
              </div>
            </div>
            <p className="mt-4 max-w-[300px] text-[11px] leading-6 text-white/32">
              تجربة ترفيه عربية واحدة تجمع قنواتك ومحتواك المفضّل في مشغّل سريع وأنيق.
              تطوير فريق <span className="font-bold text-white/55">SADDAM Studio</span>.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { Icon: Send, label: "تيليجرام" },
                { Icon: Camera, label: "إنستغرام" },
                { Icon: Video, label: "يوتيوب" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNotify(`تابعنا قريباً على ${label} — الحساب الرسمي SADDAM PLAYER TV`)}
                  aria-label={label}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-white/35 transition hover:border-brand-400/25 hover:bg-brand-400/[0.07] hover:text-brand-300"
                >
                  <Icon size={13} />
                </button>
              ))}
              <button
                type="button"
                onClick={() => onNotify("البريد الرسمي: support@saddamplayer.tv")}
                aria-label="البريد الإلكتروني"
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-white/35 transition hover:border-brand-400/25 hover:bg-brand-400/[0.07] hover:text-brand-300"
              >
                <Mail size={13} />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold text-white/75">التطبيق</h3>
            <ul className="mt-4 space-y-2.5">
              {appLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group flex items-center gap-1.5 text-[10px] text-white/32 transition hover:text-brand-200">
                    <ArrowLeft size={9} className="opacity-0 transition group-hover:opacity-100" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold text-white/75">المساعدة</h3>
            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a href={link.href} className="group flex items-center gap-1.5 text-[10px] text-white/32 transition hover:text-brand-200">
                      <ArrowLeft size={9} className="opacity-0 transition group-hover:opacity-100" />
                      {link.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={link.action}
                      className="group flex items-center gap-1.5 text-[10px] text-white/32 transition hover:text-brand-200"
                    >
                      <ArrowLeft size={9} className="opacity-0 transition group-hover:opacity-100" />
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold text-white/75">حمّل التطبيق</h3>
            <button
              type="button"
              onClick={onDownload}
              className="mt-4 flex w-full items-center gap-3 rounded-xl border border-brand-400/20 bg-brand-400/[0.06] p-3 text-right transition hover:border-brand-400/40 hover:bg-brand-400/[0.1]"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-400 text-black">
                <Download size={14} />
              </span>
              <span>
                <span className="block text-[9px] font-extrabold text-brand-200">تثبيت التطبيق</span>
                <span className="mt-0.5 block text-[8px] text-white/30">يعمل الآن • بدون متجر</span>
              </span>
            </button>
            <div className="mt-3 flex items-center justify-between text-[8px] text-white/25">
              <span className="flex items-center gap-1"><Smartphone size={9} /> Android</span>
              <span className="flex items-center gap-1"><Tv size={9} /> Android TV</span>
            </div>
            <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
              <p className="flex items-center gap-1.5 text-[8px] font-bold text-white/40">
                <span className="h-1 w-1 rounded-full bg-emerald-400" />
                آخر تحديث: يونيو 2026
              </p>
            </div>
          </div>
        </div>

        <div className="mb-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-brand-400/15 bg-brand-400/[0.045] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-brand-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              نسخة الويب قابلة للتثبيت الآن — بدون متجر
            </p>
            <p className="mt-1 text-[9px] text-white/30">ثبّت الصفحة كتطبيق على شاشتك، أو استخرج حزمة APK حقيقية باتباع الدليل.</p>
          </div>
          <button type="button" onClick={onDownload} className="btn-gold h-9 shrink-0 px-4 text-[10px]">
            <Download size={12} /> فتح مركز التثبيت
          </button>
        </div>

        <div className="rounded-xl border border-white/[0.055] bg-white/[0.018] p-3.5">
          <p className="text-[9px] leading-5 text-white/25">
            <span className="font-bold text-white/40">إخلاء مسؤولية: </span>
            SADDAM PLAYER TV هو مشغّل وسائط IPTV فقط ولا يوفّر أو يبثّ أي قنوات أو أفلام أو مسلسلات،
            ولا يبيع اشتراكات. جميع المحتويات تُشغّل من خلال بيانات اشتراكك لدى مزوّد خدمة مستقل ومرخّص.
            يتحمّل المستخدم مسؤولية استخدام المحتوى وفق القوانين المعمول بها.
          </p>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-5 text-[9px] text-white/20 sm:flex-row">
          <p>© 2026 SADDAM STUDIO. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onNotify("سياسة الخصوصية ستتوفر قبل الإطلاق الرسمي")} className="transition hover:text-white/50">
              الخصوصية
            </button>
            <button type="button" onClick={() => onNotify("شروط الاستخدام ستتوفر قبل الإطلاق الرسمي")} className="transition hover:text-white/50">
              الشروط
            </button>
            <a href="#top" className="flex items-center gap-1 transition hover:text-brand-300">
              العودة للأعلى <ArrowLeft size={10} className="rotate-90" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
