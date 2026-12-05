import { useEffect, useState } from "react";
import { AlertCircle, ArrowLeft, Info, Link2, Lock, Plus, Server, UserRound } from "lucide-react";
import { AppIcon, Modal } from "./Brand";
import type { Subscription } from "../types";
import { cn } from "../utils/cn";

type Mode = "xtream" | "m3u";

const inputClass =
  "w-full rounded-xl border border-white/[0.1] bg-[#111216] px-3.5 py-3 text-[12px] text-white placeholder:text-white/22 transition focus:border-brand-400/50 focus:bg-[#14151a] focus:outline-none";

export function SubscriptionModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (subscription: Subscription) => void;
}) {
  const [mode, setMode] = useState<Mode>("xtream");
  const [host, setHost] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) {
      setErrors({});
      setMode("xtream");
      setHost("");
      setUsername("");
      setPassword("");
    }
  }, [open]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!host.trim()) nextErrors.host = mode === "xtream" ? "أدخل رابط الخادم" : "ألصق رابط قائمة M3U";
    if (mode === "xtream" && !username.trim()) nextErrors.username = "أدخل اسم المستخدم";
    if (mode === "xtream" && !password.trim()) nextErrors.password = "أدخل كلمة المرور";
    if (mode === "m3u" && host.trim() && !/^https?:\/\//i.test(host.trim())) {
      nextErrors.host = "يجب أن يبدأ الرابط بـ http:// أو https://";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onAdd({
      id: `${Date.now()}`,
      type: mode,
      label: mode === "xtream" ? username.trim() : "قائمة M3U الخاصة بي",
      host: host.trim().replace(/^https?:\/\//, ""),
      username: mode === "xtream" ? username.trim() : undefined,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-[500px]" label="إضافة اشتراك إلى التطبيق">
      <div className="relative overflow-hidden border-b border-white/[0.075] bg-gradient-to-br from-[#17140c] to-[#0c0d10] px-6 pb-5 pt-6 sm:px-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-brand-400/[0.08] blur-3xl" />
        <div className="relative flex items-center gap-3">
          <AppIcon className="h-10 w-10" />
          <div>
            <h2 className="text-lg font-extrabold text-white">إضافة اشتراك</h2>
            <p className="mt-0.5 text-[10px] text-white/35">اجمع مزوّديك في تطبيق واحد</p>
          </div>
        </div>
      </div>

      <form onSubmit={submit} className="max-h-[calc(85dvh-100px)] overflow-y-auto p-6 sm:p-7">
        <div>
          <label className="text-[11px] font-bold text-white/60">نوع الاشتراك</label>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => { setMode("xtream"); setErrors({}); }}
              aria-pressed={mode === "xtream"}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-[11px] font-extrabold transition",
                mode === "xtream"
                  ? "border-brand-300 bg-gradient-to-l from-brand-300 to-brand-400 text-[#171105] shadow-[0_8px_22px_-12px_rgba(245,196,90,0.8)]"
                  : "border-white/[0.09] bg-white/[0.025] text-white/45 hover:border-white/20",
              )}
            >
              Xtream Codes
            </button>
            <button
              type="button"
              onClick={() => { setMode("m3u"); setErrors({}); }}
              aria-pressed={mode === "m3u"}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-[11px] font-extrabold transition",
                mode === "m3u"
                  ? "border-brand-300 bg-gradient-to-l from-brand-300 to-brand-400 text-[#171105] shadow-[0_8px_22px_-12px_rgba(245,196,90,0.8)]"
                  : "border-white/[0.09] bg-white/[0.025] text-white/45 hover:border-white/20",
              )}
            >
              رابط M3U
            </button>
          </div>
          <p className="mt-2 flex items-start gap-1.5 text-[9px] leading-5 text-white/30">
            <Info size={11} className="mt-1 shrink-0 text-brand-400/60" />
            تحصل على هذه البيانات من مزوّد اشتراك IPTV الخاص بك.
          </p>
        </div>

        <div className="mt-5">
          <label htmlFor="subscription-host" className="text-[11px] font-bold text-white/60">
            {mode === "xtream" ? "رابط الخادم (مع المنفذ)" : "رابط قائمة M3U"}
          </label>
          <div className="relative mt-2">
            <Link2 size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25" />
            <input
              id="subscription-host"
              dir="ltr"
              value={host}
              onChange={(event) => setHost(event.target.value)}
              placeholder={mode === "xtream" ? "http://example.com:8080" : "https://example.com/playlist.m3u"}
              className={cn(inputClass, "pr-10 text-left", errors.host && "border-red-400/45")}
              autoComplete="off"
            />
          </div>
          {errors.host && <p className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-red-300"><AlertCircle size={10} /> {errors.host}</p>}
        </div>

        {mode === "xtream" ? (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="subscription-user" className="text-[11px] font-bold text-white/60">اسم المستخدم</label>
                <div className="relative mt-2">
                  <UserRound size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25" />
                  <input
                    id="subscription-user"
                    dir="ltr"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="username"
                    autoComplete="off"
                    className={cn(inputClass, "pr-10 text-left", errors.username && "border-red-400/45")}
                  />
                </div>
                {errors.username && <p className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-red-300"><AlertCircle size={10} /> {errors.username}</p>}
              </div>
              <div>
                <label htmlFor="subscription-password" className="text-[11px] font-bold text-white/60">كلمة المرور</label>
                <div className="relative mt-2">
                  <Lock size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25" />
                  <input
                    id="subscription-password"
                    dir="ltr"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className={cn(inputClass, "pr-10 text-left", errors.password && "border-red-400/45")}
                  />
                </div>
                {errors.password && <p className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-red-300"><AlertCircle size={10} /> {errors.password}</p>}
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <Server size={13} className="mt-0.5 shrink-0 text-brand-300/70" />
              <p className="text-[9px] leading-5 text-white/30">
                مثال: <span dir="ltr" className="font-display text-white/50">http://server.com:8080</span>. لا تشارك بيانات اشتراكك مع أي طرف آخر.
              </p>
            </div>
          </>
        ) : (
          <div className="mt-4 rounded-xl border border-brand-400/[0.14] bg-brand-400/[0.04] p-3.5">
            <p className="flex items-center gap-1.5 text-[10px] font-bold text-brand-200"><Info size={11} /> ما الذي تحتاجه؟</p>
            <p className="mt-1.5 text-[9px] leading-5 text-white/35">
              رابط M3U كامل من مزوّدك، أو ملف قائمة يمكنك لصقه. يدعم التطبيق أيضاً روابط M3U8 للقنوات المفردة.
            </p>
          </div>
        )}

        <div className="mt-6 flex gap-2.5">
          <button type="submit" className="btn-gold h-11 flex-1 text-[12px]">
            <Plus size={16} />
            إضافة الاشتراك
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-xl border border-white/[0.12] bg-white/[0.035] px-5 text-[11px] font-bold text-white/55 transition hover:border-white/25 hover:text-white"
          >
            إلغاء
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
          <p className="text-[8px] text-white/20">تطوير SADDAM Studio</p>
          <p className="flex items-center gap-1.5 text-[8px] text-white/20">
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            الإصدار 2.4.0
            <ArrowLeft size={9} className="text-white/15" />
          </p>
        </div>
      </form>
    </Modal>
  );
}
