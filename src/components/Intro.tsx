import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, Maximize2, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { AppIcon } from "./Brand";
import { cn } from "../utils/cn";

export function IntroOverlay({
  open,
  onClose,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}) {
  const [runId, setRunId] = useState(0);
  const [finished, setFinished] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; master: GainNode } | null>(null);

  useEffect(() => {
    if (!open) {
      setFinished(false);
      setSoundOn(false);
      return;
    }
    setRunId((value) => value + 1);
    setFinished(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setFinished(true), 8000);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSoundOn(false);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!soundOn) {
      if (audioRef.current) {
        const { ctx, master } = audioRef.current;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
        window.setTimeout(() => void ctx.close(), 700);
        audioRef.current = null;
      }
      return;
    }

    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.085, ctx.currentTime + 1.2);
    master.connect(ctx.destination);

    [55, 82.41, 110, 164.81].forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = index % 2 === 0 ? "sine" : "triangle";
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.01, ctx.currentTime + 7);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.32 / (index + 1), ctx.currentTime + 1.8 + index * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 8);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      oscillator.stop(ctx.currentTime + 8.2);
    });

    audioRef.current = { ctx, master };
    return () => {
      try {
        void ctx.close();
      } catch {
        // The context may already be closed by the toggle.
      }
    };
  }, [soundOn]);

  const close = () => {
    setSoundOn(false);
    onClose();
  };

  if (!open) return null;

  return createPortal(
    <div
      key={runId}
      className="fixed inset-0 z-[150] flex animate-fade-in flex-col overflow-hidden bg-[#060608]"
      role="dialog"
      aria-modal="true"
      aria-label="الإنترو الرسمي لتطبيق SADDAM PLAYER TV"
    >
      <img
        src="/images/space-odyssey.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-105 object-cover opacity-[0.28]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,12,5,0.45),#060608_75%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-[#060608]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
        <div className="grid-fade h-full w-full" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-l from-transparent via-brand-300/25 to-transparent" />
      <div className="intro-scan pointer-events-none" />

      <div className="relative z-20 flex items-center justify-between p-5 sm:p-7">
        <button
          type="button"
          onClick={close}
          aria-label="تخطي الإنترو"
          className="flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[11px] font-bold text-white/60 backdrop-blur-md transition hover:border-brand-400/35 hover:text-brand-200"
        >
          <X size={13} />
          تخطّي الإنترو
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundOn((value) => !value)}
            aria-label={soundOn ? "إيقاف صوت الإنترو" : "تشغيل صوت الإنترو"}
            aria-pressed={soundOn}
            className={cn(
              "flex h-9 items-center gap-2 rounded-full border px-3.5 text-[10px] font-bold backdrop-blur-md transition",
              soundOn
                ? "border-brand-400/40 bg-brand-400/10 text-brand-200"
                : "border-white/15 bg-black/30 text-white/45 hover:text-white/70",
            )}
          >
            {soundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span className="hidden sm:inline">{soundOn ? "الصوت مفعّل" : "بدون صوت"}</span>
          </button>
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-black/25 px-3 py-2 font-display text-[8px] font-bold tracking-[0.16em] text-white/30 backdrop-blur-md sm:flex">
            <Maximize2 size={10} /> 4K INTRO
          </span>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-20 pt-4 text-center">
        <div className="absolute inset-x-0 top-0 flex justify-center">
          <span className="font-display text-[9px] font-medium tracking-[0.65em] text-white/20 sm:text-[10px]">
            SADDAM STUDIO PRESENTS
          </span>
        </div>

        <div className="relative">
          <span className="absolute inset-0 animate-glow rounded-full bg-brand-400/20 blur-[70px]" />
          <span className="pointer-events-none absolute -inset-8 animate-spin-slow rounded-full border border-dashed border-brand-300/10" />
          <span className="pointer-events-none absolute -inset-16 rounded-full border border-brand-300/[0.045]" />
          <div className="animate-intro-pop">
            <AppIcon className="h-24 w-24 shadow-[0_30px_80px_rgba(0,0,0,0.8)] sm:h-32 sm:w-32" rounded="rounded-[24%]" />
          </div>
          <span className="pointer-events-none absolute inset-y-0 -left-24 w-16 animate-shine bg-gradient-to-l from-transparent via-white/50 to-transparent blur-md" />
        </div>

        <div className="relative mt-7 overflow-hidden pb-2">
          <h1 className="animate-intro-title font-display text-[clamp(2.7rem,9vw,5.6rem)] font-extrabold leading-none tracking-[0.02em] text-white">
            SADDAM
          </h1>
          <div dir="rtl" className="mt-2 flex items-center justify-center gap-3 sm:mt-3">
            <span className="h-px w-10 animate-intro-line bg-gradient-to-l from-brand-300 to-transparent sm:w-20" />
            <p className="animate-intro-sub font-display text-[12px] font-bold tracking-[0.55em] text-brand-300 sm:text-[17px]">
              PLAYER TV
            </p>
            <span className="h-px w-10 animate-intro-line bg-gradient-to-r from-brand-300 to-transparent sm:w-20" />
          </div>
        </div>

        <p className="mt-6 animate-intro-sub text-[11px] font-medium tracking-[0.18em] text-white/35 sm:text-[13px]">
          عالمك الترفيهي… على شاشتك
        </p>

        <div className="mt-8 flex animate-intro-sub flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[9px] font-bold tracking-[0.08em] text-white/25 sm:text-[10px]">
          <span className="flex items-center gap-1.5 text-brand-300/60">
            <span className="h-1 w-1 rounded-full bg-brand-400" /> 4K UHD
          </span>
          <span>أندرويد وتلفاز</span>
          <span className="h-3 w-px bg-white/10" />
          <span>Xtream Codes</span>
          <span className="h-3 w-px bg-white/10" />
          <span>M3U</span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <button
            type="button"
            onClick={() => onNotify("فكرة وتطوير SADDAM Studio ✦")}
            className="animate-intro-sub flex items-center gap-1.5 text-[9px] font-bold tracking-wider text-white/20 transition hover:text-white/45"
            aria-label="التطبيق من تطوير SADDAM Studio"
          >
            A PRODUCT BY SADDAM STUDIO <span className="text-brand-400/50">✦</span>
          </button>
        </div>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-3xl px-5 pb-5 sm:px-8 sm:pb-8">
        <div className="flex items-center gap-3">
          <span className="font-display text-[9px] font-bold tabular-nums text-white/30">00:00</span>
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="absolute inset-y-0 right-0 animate-progress rounded-full bg-gradient-to-l from-brand-200 via-brand-400 to-brand-500" />
          </div>
          <span className="font-display text-[9px] font-bold tabular-nums text-white/30">00:08</span>
        </div>
        <div className="mt-3 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[9px] leading-5 text-white/25">
            إنترو رسمي • إصدار 2.4.0 — يمكنك دائماً تخطّي الإنترو من إعدادات التطبيق.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFinished(false);
                setRunId((value) => value + 1);
              }}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-[10px] font-bold text-white/50 transition hover:border-brand-400/30 hover:text-white"
            >
              <RotateCcw size={12} />
              إعادة
            </button>
            <button
              type="button"
              onClick={close}
              className={cn("btn-gold h-9 px-4 text-[10px] transition", finished && "animate-glow")}
            >
              <Play size={11} fill="currentColor" />
              ادخل إلى الموقع
              <ArrowLeft size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
