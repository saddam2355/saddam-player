import { ArrowLeft, Download, Layers, Play, Sparkles, Volume2 } from "lucide-react";
import { AppIcon } from "./Brand";

export function Identity({ onIntro }: { onIntro: () => void }) {
  return (
    <section id="identity" className="relative py-20 sm:py-28" aria-labelledby="identity-title">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/[0.055] blur-[100px]" />
      </div>
      <div className="container-shell relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="eyebrow">
              <Sparkles size={13} />
              هوية التطبيق
            </span>
            <h2 id="identity-title" className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-[2.4rem]">
              أيقونة تُعرف من أول نظرة،
              <br />
              <span className="text-gold-gradient">وإنترو يليق بشاشتك.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/45">
            صمّمنا كل تفصيل في SADDAM PLAYER TV ليكون هادئاً، فاخراً وسريعاً. حتى لحظة فتح
            التطبيق… صارت تجربة بحد ذاتها.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="surface-card noise group relative overflow-hidden rounded-[28px] p-6 sm:p-8">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-brand-500/10 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-brand-400/70">
                  <Layers size={12} />
                  APP ICON
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">أيقونة التطبيق</h3>
                <p className="mt-2 max-w-[260px] text-[12px] leading-6 text-white/40">
                  علامة ذهبية أنيقة بحرف S، مصممة لتظهر بوضوح على شاشة الهاتف والتلفاز.
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-bold text-white/35">
                512 × 512
              </span>
            </div>

            <div className="relative flex min-h-[230px] items-center justify-center gap-5 py-4 sm:min-h-[260px]">
              <div className="pointer-events-none absolute h-40 w-40 rounded-full border border-brand-300/10 sm:h-52 sm:w-52" />
              <div className="pointer-events-none absolute h-48 w-48 animate-spin-slow rounded-full border border-dashed border-brand-300/10 sm:h-64 sm:w-64" />
              <AppIcon
                className="relative h-[132px] w-[132px] rotate-[-5deg] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03] sm:h-[166px] sm:w-[166px]"
                glow
                rounded="rounded-[24%]"
              />
              <div className="absolute bottom-3 left-2 flex items-end gap-1.5 sm:left-6">
                <AppIcon className="h-10 w-10 opacity-80" rounded="rounded-[24%]" />
                <AppIcon className="h-7 w-7 opacity-45" rounded="rounded-[24%]" />
                <AppIcon className="h-5 w-5 opacity-25" rounded="rounded-[24%]" />
              </div>
              <span className="absolute right-2 top-6 hidden rounded-xl border border-white/[0.08] bg-[#0a0b0e]/85 px-3 py-2 text-[9px] font-bold text-white/50 backdrop-blur sm:block">
                جاهزة لمتاجر التطبيقات
              </span>
            </div>

            <div className="relative mt-1 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-black/25 px-3 py-2.5">
                <AppIcon className="h-8 w-8" rounded="rounded-[22%]" />
                <div>
                  <p className="text-[10px] font-extrabold text-white">SADDAM PLAYER TV</p>
                  <p className="text-[8px] text-white/35">إصدار 2.4.0 • Android</p>
                </div>
              </div>
              <a
                href="/favicon.svg"
                download="SADDAM-PLAYER-TV-icon.svg"
                className="btn-ghost h-10 px-4 text-[11px]"
              >
                <Download size={14} />
                تحميل الأيقونة
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-brand-400/20 bg-[#0b0b0d] p-6 shadow-[0_30px_80px_-30px_rgba(245,196,90,0.2)] sm:p-8">
            <div className="absolute inset-0">
              <img
                src="/images/space-odyssey.jpg"
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover opacity-[0.16] blur-[1px]"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#090a0c]/80 via-[#0a0a0c]/90 to-[#100d07]/95" />
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(245,196,90,0.3), transparent 50%)" }} />
            </div>

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-brand-400/70">
                  <Play size={11} fill="currentColor" />
                  CUSTOM INTRO
                </div>
                <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">إنترو التطبيق</h3>
                <p className="mt-2 max-w-[280px] text-[12px] leading-6 text-white/40">
                  حركة سينمائية قصيرة تظهر مباشرة عند فتح التطبيق، بهوية SADDAM الذهبية.
                </p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[9px] font-bold text-white/50">
                <Volume2 size={11} />
                00:08
              </span>
            </div>

            <div className="relative my-6 overflow-hidden rounded-2xl border border-white/[0.09] bg-black/40 p-5 shadow-inner backdrop-blur-sm sm:p-7">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,196,90,0.11),transparent_65%)]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-300/30 to-transparent" />
              <div className="relative flex flex-col items-center justify-center gap-3 py-4">
                <div className="relative">
                  <span className="absolute inset-0 animate-glow rounded-full bg-brand-400/20 blur-2xl" />
                  <AppIcon className="relative h-16 w-16 sm:h-20 sm:w-20" rounded="rounded-[24%]" />
                </div>
                <div className="text-center">
                  <p className="font-display text-[22px] font-extrabold leading-none tracking-[0.16em] text-white sm:text-[27px]">
                    SADDAM
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="h-px w-7 bg-gradient-to-l from-brand-400/70 to-transparent" />
                    <p className="font-display text-[9px] font-bold tracking-[0.42em] text-brand-300 sm:text-[10px]">
                      PLAYER TV
                    </p>
                    <span className="h-px w-7 bg-gradient-to-r from-brand-400/70 to-transparent" />
                  </div>
                  <p className="mt-3 text-[9px] font-medium tracking-[0.3em] text-white/25">YOUR WORLD. ONE SCREEN.</p>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex h-4 items-end gap-[3px]">
                    {[0, 0.15, 0.3, 0.15, 0.4].map((delay, i) => (
                      <span key={i} className="eq-bar" style={{ height: `${25 + i * 10}%`, animationDelay: `${delay}s` }} />
                    ))}
                  </div>
                  <span className="font-display text-[8px] tracking-widest text-white/25">PRODUCT INTRO</span>
                </div>
              </div>
              <div className="relative mt-3 h-[2px] overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[72%] bg-gradient-to-l from-brand-200 to-brand-500" />
              </div>
            </div>

            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[10px] text-white/30">
                بدون صوت افتراضياً • يمكن تخطّيه
              </p>
              <button
                type="button"
                onClick={onIntro}
                className="btn-gold group h-11 px-5 text-[12px]"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-black/10">
                  <Play size={11} fill="currentColor" />
                </span>
                تشغيل الإنترو الكامل
                <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
