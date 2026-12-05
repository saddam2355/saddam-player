import { Check, Heart, ListVideo, Search, Server, Smartphone, Tv, Zap } from "lucide-react";
import { SectionHeading } from "./Brand";
import { features } from "../data";
import { cn } from "../utils/cn";

const iconMap = {
  servers: Server,
  list: ListVideo,
  zap: Zap,
  devices: Tv,
  heart: Heart,
  search: Search,
} as const;

export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28" aria-labelledby="features-title">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-20 h-[400px] w-[400px] rounded-full bg-[#6c4a12]/10 blur-[100px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/10 to-transparent" />
      </div>
      <div className="container-shell relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="لماذا SADDAM PLAYER TV؟"
            title={
              <span id="features-title">
                كل ما تحتاجه لمشاهدة
                <br className="hidden sm:block" /> <span className="text-gold-gradient">بأسلوبك أنت.</span>
              </span>
            }
          />
          <div className="flex max-w-xs flex-col gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="flex items-center gap-2 text-[11px] font-bold text-white/65">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-400/10">
                <Check size={11} className="text-brand-400" />
              </span>
              بدون إعلانات مزعجة أو نوافذ منبثقة
            </p>
            <p className="flex items-center gap-2 text-[11px] font-bold text-white/65">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-400/10">
                <Check size={11} className="text-brand-400" />
              </span>
              تحديثات دورية وأداء محسّن
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            const wide = index === 0;
            return (
              <article
                key={feature.id}
                className={cn(
                  "surface-card group relative overflow-hidden rounded-[22px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/25 hover:shadow-[0_20px_50px_-30px_rgba(245,196,90,0.25)]",
                  wide && "md:col-span-2 lg:col-span-2",
                  wide && "min-h-[220px]",
                )}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(245,196,90,0.09),transparent_42%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-brand-300/15 bg-gradient-to-br from-brand-400/15 to-brand-400/[0.03] text-brand-300 transition-transform duration-300 group-hover:scale-105">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-[11px] font-bold tracking-wider text-white/15">
                    0{index + 1}
                  </span>
                </div>

                <div className={cn(wide && "sm:max-w-[62%]")}>
                  <div className="mt-5 flex items-center gap-2">
                    <h3 className="text-[16px] font-extrabold text-white">{feature.title}</h3>
                    {feature.tag && (
                      <span className="rounded-full border border-brand-400/20 bg-brand-400/10 px-2 py-0.5 text-[8px] font-bold text-brand-300">
                        {feature.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-[12px] leading-6 text-white/40">{feature.description}</p>
                </div>

                {wide && (
                  <div className="absolute bottom-6 left-6 hidden w-[31%] flex-col gap-2.5 rounded-2xl border border-white/[0.08] bg-[#090a0c]/80 p-3.5 sm:flex">
                    {[
                      { name: "Xtream Codes", icon: Server, status: "متصل" },
                      { name: "قائمة M3U", icon: ListVideo, status: "جاهزة" },
                      { name: "Android TV", icon: Smartphone, status: "نشط" },
                    ].map((row) => (
                      <div key={row.name} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-[9px] font-bold text-white/55">
                          <row.icon size={11} className="text-brand-400/80" />
                          {row.name}
                        </span>
                        <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-1.5 py-0.5 text-[7px] font-bold text-emerald-300">
                          <span className="h-1 w-1 rounded-full bg-emerald-400" />
                          {row.status}
                        </span>
                      </div>
                    ))}
                    <div className="mt-0.5 h-px bg-white/[0.07]" />
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] text-white/25">إدارة الاشتراكات</span>
                      <span className="flex -space-x-1 space-x-reverse">
                        {[1, 2, 3].map((i) => (
                          <span key={i} className="grid h-4 w-4 place-items-center rounded-full border border-[#0b0c0e] bg-brand-400/20 text-[6px] font-bold text-brand-200">
                            {i}
                          </span>
                        ))}
                      </span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-400/[0.13] bg-gradient-to-l from-brand-400/[0.055] to-transparent px-5 py-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-400/10 text-brand-300">
              <Smartphone size={16} />
            </span>
            <p className="text-[12px] font-bold text-white/60">
              نفس التجربة على الهاتف والتلفاز <span className="text-white/25">— واجهة واحدة، شاشتان.</span>
            </p>
          </div>
          <a href="#preview" className="text-[11px] font-extrabold text-brand-300 transition hover:text-brand-200">
            شاهد الواجهة على الهاتف ←
          </a>
        </div>
      </div>
    </section>
  );
}
