import type { ReactNode } from "react";
import { CheckCircle2, X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "../utils/cn";

export const DOWNLOAD_URL = "https://saddamplayer.tv/download";
export const APP_VERSION = "2.4.0";
export const APK_SIZE = "42 MB";

export function AppIcon({
  className,
  glow = false,
  rounded = "rounded-[24%]",
}: {
  className?: string;
  glow?: boolean;
  rounded?: string;
}) {
  return (
    <span className={cn("relative inline-flex shrink-0 items-center justify-center", className)}>
      {glow && (
        <span className="pointer-events-none absolute inset-0 -z-10 animate-glow rounded-full bg-brand-400/30 blur-2xl" />
      )}
      <img
        src="/favicon.svg"
        alt="أيقونة تطبيق SADDAM PLAYER TV"
        width={512}
        height={512}
        className={cn(
          "relative h-full w-full object-cover shadow-[0_10px_35px_-12px_rgba(0,0,0,0.9)]",
          rounded,
        )}
        draggable={false}
      />
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
    </span>
  );
}

export function Brand({
  className,
  iconClass = "h-11 w-11",
  compact = false,
}: {
  className?: string;
  iconClass?: string;
  compact?: boolean;
}) {
  return (
    <a href="#top" className={cn("group flex items-center gap-3", className)} aria-label="SADDAM PLAYER TV — الرئيسية">
      <AppIcon className={iconClass} />
      <span className="flex min-w-0 flex-col items-start">
        <span className="font-display text-[15px] font-extrabold leading-none tracking-[0.14em] text-white">
          SADDAM
        </span>
        <span className="mt-1.5 font-display text-[8px] font-bold leading-none tracking-[0.25em] text-brand-400 transition-colors group-hover:text-brand-200">
          PLAYER TV
        </span>
        {!compact && (
          <span className="sr-only">مشغّل آي بي تي في للهاتف وتلفاز أندرويد</span>
        )}
      </span>
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_10px_#f5c45a]" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 text-balance font-sans text-3xl font-extrabold leading-[1.25] tracking-tight text-white sm:text-4xl md:text-[2.7rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-base leading-8 text-white/50 md:text-[17px]">{description}</p>
      )}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  children,
  maxWidth = "max-w-2xl",
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
  label?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto bg-black/80 px-0 backdrop-blur-md sm:items-center sm:px-5 sm:py-8"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cn(
          "relative z-10 my-0 w-full animate-modal-in overflow-hidden rounded-t-[28px] border border-white/10 bg-[#0c0d10] shadow-[0_-10px_80px_rgba(0,0,0,0.7)] sm:my-0 sm:rounded-[26px]",
          maxWidth,
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق النافذة"
          className="absolute left-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white/60 transition hover:border-brand-400/40 hover:bg-brand-400/10 hover:text-brand-300"
        >
          <X size={17} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[200] flex justify-center px-4 sm:bottom-6">
      <div
        role="status"
        aria-live="polite"
        className="flex animate-modal-in items-center gap-2.5 rounded-full border border-brand-400/30 bg-[#14130f]/95 px-5 py-3 text-sm font-bold text-brand-100 shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-xl"
      >
        <CheckCircle2 size={18} className="text-brand-400" />
        {message}
      </div>
    </div>,
    document.body,
  );
}

export function DownloadBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-white/55",
        className,
      )}
    >
      <span className="h-1 w-1 rounded-full bg-brand-400" />
      تثبيت مباشر • PWA
    </span>
  );
}
