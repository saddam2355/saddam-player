import { useEffect, useState } from "react";
import { Download, Menu, Sparkles, X } from "lucide-react";
import { Brand } from "./Brand";
import { cn } from "../utils/cn";

const navItems = [
  { href: "#features", label: "المميزات" },
  { href: "#preview", label: "الواجهة" },
  { href: "#download", label: "التحميل" },
  { href: "#install", label: "طريقة التثبيت" },
  { href: "#/saddam-player", label: "تحميل APK" },
  { href: "#faq", label: "الأسئلة" },
];

export function Header({ onDownload }: { onDownload: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header id="top" className="sticky top-0 z-50">
      <div className="relative z-10 hidden border-b border-white/[0.06] bg-[#07080a] sm:block">
        <div className="container-shell flex h-9 items-center justify-between text-[11px]">
          <div className="flex items-center gap-2 font-medium text-white/45">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-400/10 text-brand-400">
              <Sparkles size={10} />
            </span>
            نسخة الويب قابلة للتثبيت الآن
            <span className="h-1 w-1 rounded-full bg-white/20" />
            دعم كامل لـ Android TV
          </div>
          <div className="flex items-center gap-3 text-white/35">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              الخوادم تعمل بكفاءة
            </span>
            <span className="h-3 w-px bg-white/10" />
            <span dir="ltr" className="font-display tracking-wider">SADDAMPLAYER.TV</span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-white/[0.08] bg-[#08090b]/90 backdrop-blur-xl"
            : "border-transparent bg-[#08090b]/60 backdrop-blur-md",
        )}
      >
        <div className="container-shell flex h-[72px] items-center justify-between gap-5">
          <Brand />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-[13px] font-bold text-white/55 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:block">
              <button
                type="button"
                onClick={onDownload}
                className="btn-gold h-10 whitespace-nowrap px-5 text-[13px]"
              >
                <Download size={16} strokeWidth={2.2} />
                ثبّت التطبيق
              </button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/80 transition hover:border-brand-400/40 hover:text-brand-300 lg:hidden"
              aria-expanded={open}
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-104px)] animate-fade-in overflow-y-auto overscroll-contain border-b border-white/10 bg-[#0b0c0f] lg:hidden">
          <nav className="container-shell flex flex-col py-4" aria-label="قائمة الهاتف">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/[0.06] py-4 text-[15px] font-bold text-white/75 last:border-0 hover:text-brand-300"
              >
                {item.label}
                <span className="text-brand-400/60">↙</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onDownload();
              }}
              className="btn-gold mt-4 h-12 w-full text-sm"
            >
              <Download size={18} />
              تثبيت SADDAM PLAYER TV
            </button>
            <p className="mt-3 text-center text-[11px] text-white/30">
              نسخة ويب قابلة للتثبيت • بدون متجر
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
