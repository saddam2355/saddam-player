import {
  ArrowLeft,
  Check,
  Download,
  Play,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Tv,
  Zap,
} from "lucide-react";
import { AppIcon, DownloadBadge } from "./Brand";

export function Hero({
  onDownload,
  onIntro,
}: {
  onDownload: () => void;
  onIntro: () => void;
}) {
  return (
    <section className="noise relative overflow-hidden pb-0 pt-10 sm:pt-16 lg:pt-20" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-fade absolute inset-0 opacity-70" />
        <div className="absolute -right-40 -top-52 h-[620px] w-[620px] rounded-full bg-brand-500/[0.11] blur-[120px]" />
        <div className="absolute -left-32 top-24 h-[450px] w-[450px] rounded-full bg-[#744d13]/[0.16] blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
        <span className="absolute -top-12 left-[4%] hidden select-none font-display text-[420px] font-extrabold leading-none tracking-tight text-white/[0.018] lg:block">
          S
        </span>
        <span className="absolute left-[23%] top-24 hidden h-2 w-2 rounded-full bg-brand-300/70 shadow-[0_0_24px_8px_rgba(245,196,90,0.25)] sm:block" />
        <span className="absolute bottom-28 right-[4%] hidden h-1.5 w-1.5 rounded-full bg-brand-200/50 lg:block" />
      </div>

      <div className="container-shell relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          <div className="text-center lg:text-right">
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              <span className="eyebrow">
                <Sparkles size={13} />
                الإصدار 2.4.0 • جديد
              </span>
              <span className="hidden items-center gap-1.5 text-[11px] font-bold text-white/35 sm:flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                جاهز للتثبيت على جهازك الآن
              </span>
            </div>

            <h1 id="hero-title" className="mt-6">
              <span className="block font-display text-[clamp(2.9rem,7.5vw,5.4rem)] font-extrabold leading-[0.92] tracking-[-0.055em] text-white">
                SADDAM
              </span>
              <span className="mt-1 block font-display text-[clamp(2.9rem,7.5vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.055em]">
                <span className="text-gold-gradient">PLAYER</span>
                <span className="text-white"> TV</span>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[510px] text-[22px] font-extrabold leading-relaxed text-white/90 sm:text-2xl lg:mx-0">
              كل الترفيه… على شاشتك.
            </p>
            <p className="mx-auto mt-2 max-w-[510px] text-pretty text-[15px] leading-8 text-white/50 sm:text-base lg:mx-0">
              قنوات مباشرة، أفلام، مسلسلات ورياضة في مشغّل واحد فاخر. اجمع اشتراكات
              <span className="mx-1 font-bold text-white/80">Xtream Codes</span>
              و
              <span className="mx-1 font-bold text-white/80">M3U</span>
              واستمتع بتجربة عربية مصمّمة للهاتف والتلفاز.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
              <button type="button" onClick={onDownload} className="btn-gold h-[52px] px-7 text-[15px]">
                <Download size={19} strokeWidth={2.3} />
                ثبّت التطبيق الآن
                <span className="mr-1 hidden text-[10px] font-bold text-black/50 sm:inline">مجاني</span>
              </button>
              <button type="button" onClick={onIntro} className="btn-ghost h-[52px] px-6 text-[15px]">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                  <Play size={13} className="mr-0.5" fill="currentColor" />
                </span>
                شاهد الإنترو
                <span className="text-[10px] font-bold tracking-wider text-white/30">00:08</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[11px] font-bold text-white/40 sm:text-xs lg:justify-start">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-brand-400/70" /> تثبيت بدون متجر
              </span>
              <span className="hidden h-3 w-px bg-white/10 sm:block" />
              <span className="flex items-center gap-1.5">
                <Smartphone size={14} className="text-brand-400/70" /> هاتف
              </span>
              <span className="flex items-center gap-1.5">
                <Tv size={14} className="text-brand-400/70" /> تلفاز أندرويد
              </span>
              <span className="hidden h-3 w-px bg-white/10 sm:block" />
              <span className="flex items-center gap-1.5">
                <Star size={13} className="fill-brand-400 text-brand-400" /> 4.9 تقييم المستخدمين
              </span>
            </div>

            <div className="mt-8 grid grid-cols-3 divide-x divide-x-reverse divide-white/[0.07] rounded-2xl border border-white/[0.07] bg-white/[0.025] px-2 py-4 backdrop-blur-sm sm:max-w-[470px]">
              {[
                { value: "4K", label: "جودة UHD" },
                { value: "AR", label: "واجهة عربية" },
                { value: "+12K", label: "قناة مدعومة" },
              ].map((stat) => (
                <div key={stat.label} className="px-2 text-center">
                  <p className="font-display text-xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-bold text-white/35 sm:text-[11px]">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-[10px] leading-5 text-white/25 sm:text-[11px] lg:text-right">
              * يختلف عدد القنوات حسب مزوّد الاشتراك. التطبيق مشغّل فقط ولا يوفّر محتوى.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[580px] lg:max-w-none">
            <div className="pointer-events-none absolute inset-x-[12%] top-[7%] h-[70%] rounded-full bg-brand-500/15 blur-[70px]" />
            <div className="pointer-events-none absolute -inset-6 rounded-[40px] border border-brand-300/[0.06]" />

            <div className="relative animate-float-slow">
              <div className="relative rounded-[26px] border border-white/[0.14] bg-gradient-to-b from-[#25262b] via-[#131418] to-[#0b0c0e] p-[7px] shadow-[0_50px_100px_-35px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)]">
                <div className="relative aspect-[16/10.4] overflow-hidden rounded-[19px] bg-[#0b0c0f]">
                  <img
                    src="/images/hero-desert.jpg"
                    alt="معاينة واجهة تطبيق SADDAM PLAYER TV أثناء عرض فيلم حرب الرمال"
                    className="absolute inset-0 h-full w-full scale-[1.03] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/20 to-[#07080a]/65" />
                  <div className="absolute inset-0 bg-gradient-to-l from-[#07080a]/60 via-transparent to-[#07080a]/10" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5 sm:p-4">
                    <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-2 py-1.5 backdrop-blur-md">
                      <AppIcon className="h-5 w-5" />
                      <span className="font-display text-[8px] font-bold tracking-[0.16em] text-white">
                        SADDAM <span className="text-brand-400">TV</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-1 rounded-md bg-red-600 px-2 py-1 text-[8px] font-extrabold text-white shadow-lg">
                        <span className="h-1 w-1 animate-pulse rounded-full bg-white" />
                        مباشر
                      </div>
                      <div className="hidden rounded-md border border-white/10 bg-black/30 px-2 py-1 text-[8px] font-bold text-white/65 backdrop-blur-md sm:block">
                        4K UHD
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={onIntro}
                      aria-label="تشغيل الإنترو الخاص بالتطبيق"
                      className="group relative grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-white/10 text-white shadow-[0_20px_45px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 hover:scale-105 sm:h-20 sm:w-20"
                    >
                      <span className="absolute inset-0 animate-pulse-ring rounded-full border border-brand-300/40" />
                      <span className="absolute inset-2.5 rounded-full bg-brand-400/90 transition-transform duration-300 group-hover:scale-105 sm:inset-3" />
                      <Play size={24} fill="#121005" className="-mr-0.5 text-[#121005] sm:size-7" />
                    </button>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="mb-2 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-brand-400 px-2 py-0.5 text-[8px] font-extrabold text-black">
                            جديد
                          </span>
                          <span className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-[8px] font-bold text-white/70 backdrop-blur-sm">
                            فيلم
                          </span>
                          <span className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 text-[8px] font-bold text-white/70 backdrop-blur-sm">
                            أكشن
                          </span>
                        </div>
                        <h3 className="truncate text-xl font-extrabold text-white sm:text-2xl">حرب الرمال</h3>
                        <p className="mt-1 flex items-center gap-2 text-[9px] font-medium text-white/55 sm:text-[10px]">
                          <span>2026</span>
                          <span className="h-1 w-1 rounded-full bg-white/35" />
                          <span>2س 04د</span>
                          <span className="h-1 w-1 rounded-full bg-white/35" />
                          <span className="rounded border border-white/20 px-1">+16</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onIntro}
                        className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-brand-400 px-3.5 py-2.5 text-[10px] font-extrabold text-black shadow-[0_8px_25px_rgba(245,196,90,0.28)] transition hover:brightness-110 sm:flex"
                      >
                        <Play size={12} fill="currentColor" />
                        شاهد الآن
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                        <div className="h-full w-[34%] rounded-full bg-brand-400" />
                      </div>
                      <span className="text-[8px] font-bold text-white/45">34:12 / 2:04:00</span>
                    </div>
                  </div>
                </div>
                <span className="pointer-events-none absolute -left-[3px] top-1/2 h-14 w-[3px] -translate-y-1/2 rounded-r-sm bg-white/10" />
              </div>

              <div className="mx-auto h-3 w-[26%] rounded-b-md bg-gradient-to-b from-[#24252a] to-[#0b0c0e]" />
              <div className="mx-auto h-1 w-[40%] rounded-full bg-black/60 blur-[3px]" />
            </div>

            <div className="absolute -left-1 top-8 z-20 flex animate-float items-center gap-2.5 rounded-2xl border border-white/10 bg-[#111217]/90 p-2.5 pr-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:-left-5 sm:top-12">
              <AppIcon className="h-11 w-11" />
              <div>
                <p className="text-[11px] font-extrabold text-white">SADDAM PLAYER TV</p>
                <p className="mt-0.5 flex items-center gap-1 text-[8px] font-bold text-brand-300">
                  <Check size={9} strokeWidth={3} className="rounded-full bg-brand-400/20 p-px" />
                  متوفر على Android TV
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-1 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111217]/95 px-3.5 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:-right-4">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-400/10 text-brand-300">
                <Download size={16} />
              </span>
              <div>
                <p className="text-[10px] font-extrabold text-white">الإصدار 2.4.0 جاهز</p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="text-[8px] text-white/40">نسخة ويب • PWA</span>
                  <DownloadBadge className="border-0 bg-transparent p-0 text-[8px]" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-2 -left-3 z-10 hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-[#0d1512]/90 px-3 py-1.5 text-[9px] font-bold text-emerald-300/90 backdrop-blur-md sm:flex">
              <Zap size={11} />
              تشغيل فوري
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-20 border-y border-white/[0.07] py-5 sm:mt-24">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="text-[11px] font-bold text-white/30">مصمّم ليتكامل مع اشتراكك الحالي</span>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-white/45">
              <span className="flex items-center gap-2 text-xs font-bold">
                <Server size={15} className="text-brand-400/70" />
                Xtream Codes
              </span>
              <span className="flex items-center gap-2 text-xs font-bold">
                <Play size={13} className="text-brand-400/70" />
                M3U / M3U8
              </span>
              <span className="flex items-center gap-2 text-xs font-bold">
                <ArrowLeft size={14} className="text-brand-400/70" />
                XMLTV EPG
              </span>
              <span className="flex items-center gap-2 text-xs font-bold">
                <Tv size={15} className="text-brand-400/70" />
                Android TV
              </span>
              <span className="flex items-center gap-2 text-xs font-bold">
                <ShieldCheck size={14} className="text-brand-400/70" />
                بث مشفّر
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
