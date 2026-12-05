import { useMemo, useState } from "react";
import {
  Bell,
  CalendarDays,
  Check,
  ChevronLeft,
  Crown,
  Heart,
  Info,
  KeyRound,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Trash2,
  Trophy,
  UserRound,
  Wifi,
  Zap,
} from "lucide-react";
import { AppIcon } from "../Brand";
import { channels, channelCategories, content, matches } from "../../data";
import type { Subscription, TabId, PlayingItem } from "../../types";
import { cn } from "../../utils/cn";

export type ScreenProps = {
  onPlay: (item: PlayingItem) => void;
  onTabChange: (tab: TabId) => void;
  onNotify: (message: string) => void;
  onAddSubscription: () => void;
  onRemoveSubscription: (id: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  subscriptions: Subscription[];
};

export function MiniBrand({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-2 text-right">
      <AppIcon className="h-7 w-7" rounded="rounded-[24%]" />
      <span className="flex flex-col items-start">
        <span className="font-display text-[8px] font-extrabold leading-none tracking-[0.13em] text-white">
          SADDAM
        </span>
        <span className="mt-1 font-display text-[5.5px] font-semibold leading-none tracking-[0.18em] text-brand-400/80">
          PLAYER TV
        </span>
      </span>
    </button>
  );
}

export function MiniHeader({
  onTabChange,
  onNotify,
}: {
  onTabChange: (tab: TabId) => void;
  onNotify: (message: string) => void;
}) {
  return (
    <div className="flex items-center justify-between px-4 pb-3 pt-1">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onNotify("لا توجد إشعارات جديدة حالياً")}
          aria-label="الإشعارات"
          className="relative grid h-7 w-7 place-items-center rounded-full border border-white/[0.08] bg-white/[0.035] text-white/55 transition hover:text-brand-300"
        >
          <Bell size={12} />
          <span className="absolute right-1.5 top-1.5 h-1 w-1 rounded-full bg-brand-400" />
        </button>
        <button
          type="button"
          onClick={() => onTabChange("channels")}
          aria-label="البحث"
          className="grid h-7 w-7 place-items-center rounded-full border border-white/[0.08] bg-white/[0.035] text-white/55 transition hover:text-brand-300"
        >
          <Search size={12} />
        </button>
        <button
          type="button"
          onClick={() => onTabChange("profile")}
          aria-label="الإعدادات"
          className="grid h-7 w-7 place-items-center rounded-full border border-white/[0.08] bg-white/[0.035] text-white/55 transition hover:text-brand-300"
        >
          <Settings size={12} />
        </button>
      </div>
      <MiniBrand onClick={() => onTabChange("home")} />
    </div>
  );
}

function PosterCard({
  item,
  favorite,
  onFavorite,
  onPlay,
  compact = false,
}: {
  item: (typeof content)[number];
  favorite: boolean;
  onFavorite: () => void;
  onPlay: () => void;
  compact?: boolean;
}) {
  return (
    <article className={cn("group/poster shrink-0", compact ? "w-[118px]" : "w-full")}>
      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#15161a]">
        <button
          type="button"
          onClick={onPlay}
          aria-label={`تشغيل ${item.title}`}
          className={cn("relative block w-full overflow-hidden text-right", compact ? "h-[146px]" : "h-[106px]")}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover/poster:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent" />
          <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover/poster:opacity-100">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md">
              <Play size={13} fill="currentColor" className="-mr-px" />
            </span>
          </span>
          <span className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded border border-white/15 bg-black/45 px-1.5 py-0.5 text-[6px] font-bold text-white/80 backdrop-blur-sm">
            <Play size={6} fill="currentColor" /> {item.type}
          </span>
          <span className="absolute left-1.5 top-1.5 rounded bg-black/55 px-1.5 py-0.5 text-[6px] font-extrabold text-brand-300 backdrop-blur-md">
            {item.badge}
          </span>
        </button>
        <button
          type="button"
          aria-label={favorite ? `إزالة ${item.title} من قائمتي` : `إضافة ${item.title} إلى قائمتي`}
          aria-pressed={favorite}
          onClick={onFavorite}
          className={cn(
            "absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full border backdrop-blur-md transition",
            favorite
              ? "border-brand-400/35 bg-brand-400/20 text-brand-300"
              : "border-white/15 bg-black/40 text-white/60 hover:text-brand-300",
          )}
        >
          <Heart size={10} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <button type="button" onClick={onPlay} className="mt-1.5 block w-full truncate text-right text-[9.5px] font-bold text-white/80">
        {item.title}
      </button>
      <p className="mt-0.5 truncate text-[7px] text-white/30">{item.meta}</p>
    </article>
  );
}

export function HomeScreen(props: ScreenProps) {
  const hero = content[0];
  return (
    <div className="pb-4">
      <div className="mb-3 flex items-end justify-between px-4">
        <div>
          <p className="text-[8px] font-bold text-brand-300/70">مساء الخير</p>
          <h3 className="mt-1 text-[17px] font-extrabold leading-none text-white">ماذا تشاهد اليوم؟</h3>
        </div>
        <button
          type="button"
          onClick={() => props.onNotify("كل المحتوى المعروض توضيحي داخل الموقع")}
          className="text-[8px] font-bold text-white/30"
        >
          تصفّح الكل
        </button>
      </div>

      <div className="px-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/10">
          <img src={hero.image} alt={hero.title} className="h-[196px] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/25 to-[#08090b]/20" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2.5">
            <span className="rounded-md bg-red-600 px-2 py-0.5 text-[6px] font-extrabold text-white">حصري</span>
            <span className="flex items-center gap-1 rounded-md border border-white/15 bg-black/35 px-1.5 py-0.5 text-[6px] font-bold text-white/65 backdrop-blur">
              <span className="h-1 w-1 rounded-full bg-brand-400" /> 4K UHD
            </span>
          </div>
          <button
            type="button"
            onClick={() => props.onPlay({ title: hero.title, image: hero.image, subtitle: hero.meta })}
            aria-label={`شاهد ${hero.title}`}
            className="absolute inset-0 grid place-items-center"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:scale-105">
              <Play size={17} fill="currentColor" className="-mr-0.5" />
            </span>
          </button>
          <div className="absolute inset-x-0 bottom-0 p-3">
            <div className="mb-1.5 flex items-center gap-1">
              <span className="rounded bg-brand-400 px-1.5 py-0.5 text-[6px] font-extrabold text-black">جديد</span>
              <span className="rounded border border-white/15 bg-black/25 px-1.5 py-0.5 text-[6px] font-bold text-white/65">
                أكشن
              </span>
              <span className="flex items-center gap-1 text-[6px] font-bold text-brand-300">
                <span className="h-1 w-1 rounded-full bg-brand-300" /> {hero.rating}
              </span>
            </div>
            <h4 className="text-[19px] font-extrabold leading-tight text-white">{hero.title}</h4>
            <p className="mt-1 text-[7px] font-medium text-white/40">{hero.meta}</p>
            <div className="mt-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => props.onPlay({ title: hero.title, image: hero.image, subtitle: hero.meta })}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-brand-400 py-1.5 text-[8px] font-extrabold text-black"
              >
                <Play size={9} fill="currentColor" /> شاهد الآن
              </button>
              <button
                type="button"
                onClick={() => props.onToggleFavorite(hero.id)}
                aria-label="إضافة إلى قائمتي"
                className={cn(
                  "grid h-7 w-7 place-items-center rounded-lg border transition",
                  props.favorites.includes(hero.id)
                    ? "border-brand-400/40 bg-brand-400/15 text-brand-300"
                    : "border-white/15 bg-black/30 text-white/65",
                )}
              >
                <Plus
                  size={12}
                  className={cn("transition", props.favorites.includes(hero.id) && "rotate-45")}
                />
              </button>
              <button
                type="button"
                onClick={() => props.onNotify("المزيد من التفاصيل ستتوفر في التطبيق")}
                aria-label="التفاصيل"
                className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-black/30 text-white/65"
              >
                <Info size={11} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 overflow-x-auto px-4 pb-0.5 no-scrollbar">
        {["مميز", "أفلام", "مسلسلات", "رياضة", "أطفال", "وثائقيات"].map((chip, i) => (
          <button
            type="button"
            key={chip}
            onClick={() => props.onNotify(`قسم «${chip}» متاح داخل التطبيق`)}
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-1 text-[7px] font-bold transition",
              i === 0
                ? "border-brand-400/30 bg-brand-400/15 text-brand-200"
                : "border-white/[0.09] bg-white/[0.025] text-white/40",
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="mt-4 px-4">
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-[11px] font-extrabold text-white">أحدث الإضافات</h4>
          <span className="text-[7px] text-white/30">عرض الكل</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {content.slice(1).map((item) => (
            <PosterCard
              key={item.id}
              item={item}
              favorite={props.favorites.includes(item.id)}
              onFavorite={() => props.onToggleFavorite(item.id)}
              onPlay={() => props.onPlay({ title: item.title, image: item.image, subtitle: item.meta })}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 px-4">
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-[11px] font-extrabold text-white">قنوات مباشرة</h4>
          <button type="button" onClick={() => props.onTabChange("channels")} className="text-[7px] font-bold text-brand-300">
            كل القنوات
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {channels.slice(0, 3).map((channel) => (
            <button
              type="button"
              key={channel.id}
              onClick={() =>
                props.onPlay({
                  title: channel.arabicName,
                  image: channel.image,
                  subtitle: channel.program,
                  live: true,
                })
              }
              className="group relative h-[80px] w-[130px] shrink-0 overflow-hidden rounded-xl border border-white/[0.08] text-right"
            >
              <img src={channel.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/40 to-transparent" />
              <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded bg-red-600 px-1 py-0.5 text-[5px] font-extrabold text-white">
                <span className="h-1 w-1 animate-pulse rounded-full bg-white" /> مباشر
              </span>
              <span className="absolute inset-x-0 bottom-0 p-2">
                <span className="block font-display text-[7px] font-bold tracking-wider text-brand-300">{channel.name}</span>
                <span className="mt-0.5 block truncate text-[8px] font-bold text-white">{channel.arabicName}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChannelsScreen(props: ScreenProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const term = query.trim();
    return channels.filter((channel) => {
      const matchesCategory = category === "all" || channel.category === category;
      const matchesTerm =
        !term ||
        channel.arabicName.includes(term) ||
        channel.name.toLowerCase().includes(term.toLowerCase()) ||
        channel.number.includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [query, category]);

  return (
    <div className="pb-4">
      <div className="flex items-end justify-between px-4 pb-3">
        <div>
          <p className="text-[7px] font-bold text-brand-300/70">البث المباشر</p>
          <h3 className="mt-1 text-[17px] font-extrabold leading-none text-white">كل القنوات</h3>
        </div>
        <span className="rounded-full border border-white/[0.09] px-2 py-1 text-[6.5px] font-bold text-white/40">
          {channels.length} قناة
        </span>
      </div>
      <div className="px-4">
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2">
          <Search size={12} className="shrink-0 text-white/35" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث باسم القناة أو رقمها"
            className="w-full bg-transparent text-[8px] font-medium text-white outline-none placeholder:text-white/25"
            aria-label="البحث في القنوات"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="text-[7px] text-white/30">
              مسح
            </button>
          )}
        </div>
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {channelCategories.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setCategory(item.id)}
              className={cn(
                "shrink-0 rounded-full border px-2.5 py-1 text-[7px] font-bold transition",
                category === item.id
                  ? "border-brand-400/30 bg-brand-400 text-[#191206]"
                  : "border-white/[0.09] bg-white/[0.025] text-white/40",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 px-4">
        {filtered.map((channel) => (
          <button
            type="button"
            key={channel.id}
            onClick={() =>
              props.onPlay({
                title: channel.arabicName,
                image: channel.image,
                subtitle: channel.program,
                live: true,
              })
            }
            className="group overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02] text-right transition hover:border-brand-400/25"
          >
            <div className="relative h-[78px] overflow-hidden">
              <img
                src={channel.image}
                alt={channel.arabicName}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover brightness-[0.6] transition group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0b0c0e] via-transparent to-black/30" />
              <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded bg-red-600 px-1.5 py-0.5 text-[5.5px] font-extrabold text-white">
                <span className="h-1 w-1 animate-pulse rounded-full bg-white" /> مباشر
              </span>
              <span className="absolute left-1.5 top-1.5 rounded border border-white/15 bg-black/40 px-1 py-0.5 text-[5.5px] font-bold text-white/60">
                {channel.quality}
              </span>
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition group-hover:bg-brand-400 group-hover:text-black">
                  <Play size={9} fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-1.5 right-2 font-display text-[8px] font-bold tracking-wider text-brand-300">
                {channel.number}
              </span>
            </div>
            <div className="p-2">
              <p className="truncate text-[8.5px] font-extrabold text-white">{channel.arabicName}</p>
              <p className="mt-0.5 truncate text-[6px] text-white/30">{channel.program}</p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mx-4 mt-3 rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
          <Search size={18} className="mx-auto text-white/20" />
          <p className="mt-2 text-[9px] font-bold text-white/50">لا توجد نتائج مطابقة</p>
          <button type="button" onClick={() => { setQuery(""); setCategory("all"); }} className="mt-2 text-[7px] font-bold text-brand-300">
            إعادة ضبط البحث
          </button>
        </div>
      )}
    </div>
  );
}

export function SportsScreen(props: ScreenProps) {
  const [day, setDay] = useState<"today" | "tomorrow">("today");
  const visible = day === "today" ? matches : matches.filter((m) => m.status === "soon");

  return (
    <div className="pb-4">
      <div className="flex items-end justify-between px-4">
        <div>
          <p className="text-[7px] font-bold text-brand-300/70">تغطية مباشرة</p>
          <h3 className="mt-1 text-[17px] font-extrabold leading-none text-white">رياضة</h3>
        </div>
        <span className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[6.5px] font-bold text-white/40">
          <CalendarDays size={9} /> مباريات اليوم
        </span>
      </div>

      <div className="mt-3 flex gap-1.5 px-4">
        {[
          { id: "today" as const, label: "اليوم" },
          { id: "tomorrow" as const, label: "غداً" },
        ].map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setDay(item.id)}
            className={cn(
              "rounded-full border px-3 py-1 text-[7px] font-bold",
              day === item.id
                ? "border-brand-400/30 bg-brand-400 text-[#171105]"
                : "border-white/[0.09] bg-white/[0.025] text-white/40",
            )}
          >
            {item.label}
          </button>
        ))}
        <span className="mr-auto self-center text-[6.5px] text-white/25">{visible.length} مباريات</span>
      </div>

      <div className="mt-3 space-y-2 px-4">
        {visible.map((match) => (
          <article key={match.id} className="overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.025]">
            <div className="flex items-center justify-between border-b border-white/[0.055] px-2.5 py-1.5">
              <span className="truncate text-[6.5px] font-bold text-white/35">
                {match.league} • {match.round}
              </span>
              {match.status === "live" ? (
                <span className="flex items-center gap-1 rounded bg-red-600/90 px-1.5 py-0.5 text-[5.5px] font-extrabold text-white">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-white" /> مباشر
                </span>
              ) : match.status === "ended" ? (
                <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[5.5px] font-bold text-white/40">انتهت</span>
              ) : (
                <span className="rounded bg-brand-400/10 px-1.5 py-0.5 text-[5.5px] font-bold text-brand-300">
                  {match.time}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 p-2.5">
              <div className="flex flex-1 flex-col items-center gap-1">
                <span
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-[8px] font-extrabold text-white/80"
                  style={{ background: `linear-gradient(145deg, ${match.homeColor}55, #111318)` }}
                >
                  {match.homeShort}
                </span>
                <span className="max-w-[62px] truncate text-[6.5px] font-bold text-white/65">{match.home}</span>
              </div>
              <div className="shrink-0 text-center">
                {match.status === "soon" ? (
                  <p className="font-display text-[11px] font-bold text-brand-300">{match.time}</p>
                ) : (
                  <p className="font-display text-[15px] font-extrabold tracking-wider text-white">
                    {match.homeScore} <span className="mx-0.5 text-white/25">-</span> {match.awayScore}
                  </p>
                )}
                <span className="mt-0.5 block text-[5.5px] text-white/25">
                  {match.status === "live" ? "الشوط الثاني" : match.status === "ended" ? "نهاية المباراة" : "لم تبدأ"}
                </span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-1">
                <span
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-[8px] font-extrabold text-white/80"
                  style={{ background: `linear-gradient(145deg, ${match.awayColor}55, #111318)` }}
                >
                  {match.awayShort}
                </span>
                <span className="max-w-[62px] truncate text-[6.5px] font-bold text-white/65">{match.away}</span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.055] px-2.5 py-1.5">
              <span className="flex items-center gap-1 text-[6px] text-white/25">
                <Trophy size={8} className="text-brand-400/60" /> SP SPORTS 1
              </span>
              <button
                type="button"
                onClick={() =>
                  match.status === "soon"
                    ? props.onNotify("سنذكّرك قبل بداية المباراة 🔔")
                    : props.onPlay({
                        title: `${match.home} × ${match.away}`,
                        image: "/images/stadium-night.jpg",
                        subtitle: `${match.league} • ${match.round}`,
                        live: match.status === "live",
                      })
                }
                className={cn(
                  "rounded border px-2 py-0.5 text-[5.5px] font-bold",
                  match.status === "soon"
                    ? "border-brand-400/25 bg-brand-400/10 text-brand-300"
                    : "border-white/10 bg-white/[0.05] text-white/50",
                )}
              >
                {match.status === "soon" ? "ذكّرني" : "شاهد"}
              </button>
            </div>
          </article>
        ))}
        {visible.length === 0 && (
          <div className="rounded-xl border border-dashed border-white/10 py-8 text-center">
            <CalendarDays size={18} className="mx-auto text-white/20" />
            <p className="mt-2 text-[9px] font-bold text-white/45">لا مباريات غداً</p>
          </div>
        )}
      </div>

      <div className="mx-4 mt-3 flex items-center gap-2 rounded-xl border border-brand-400/10 bg-brand-400/[0.05] p-2.5">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-400/10 text-brand-300">
          <Zap size={11} />
        </span>
        <div>
          <p className="text-[7.5px] font-bold text-white/70">ملخصات وأهداف فورية</p>
          <p className="mt-0.5 text-[6px] text-white/30">فعّل التنبيهات لمتابعة فريقك أينما كنت.</p>
        </div>
      </div>
    </div>
  );
}

export function FavoritesScreen(props: ScreenProps) {
  const favoriteContent = content.filter((item) => props.favorites.includes(item.id));
  return (
    <div className="pb-4">
      <div className="flex items-end justify-between px-4">
        <div>
          <p className="text-[7px] font-bold text-brand-300/70">محفوظاتك</p>
          <h3 className="mt-1 text-[17px] font-extrabold leading-none text-white">قائمتي</h3>
        </div>
        <span className="rounded-full border border-white/[0.09] px-2 py-1 text-[6.5px] font-bold text-white/40">
          {favoriteContent.length} عناصر
        </span>
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto px-4 no-scrollbar">
        {[
          { label: "الكل", count: favoriteContent.length },
          { label: "أفلام", count: favoriteContent.filter((x) => x.type === "فيلم").length },
          { label: "مسلسلات", count: favoriteContent.filter((x) => x.type === "مسلسل").length },
          { label: "رياضة", count: favoriteContent.filter((x) => x.type === "رياضة").length },
        ].map((item, i) => (
          <span
            key={item.label}
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-1 text-[7px] font-bold",
              i === 0
                ? "border-brand-400/30 bg-brand-400 text-[#161004]"
                : "border-white/[0.09] bg-white/[0.025] text-white/40",
            )}
          >
            {item.label} • {item.count}
          </span>
        ))}
      </div>

      {favoriteContent.length > 0 ? (
        <div className="mt-3 grid grid-cols-2 gap-2 px-4">
          {favoriteContent.map((item) => (
            <PosterCard
              key={item.id}
              item={item}
              favorite
              onFavorite={() => props.onToggleFavorite(item.id)}
              onPlay={() => props.onPlay({ title: item.title, image: item.image, subtitle: item.meta })}
            />
          ))}
        </div>
      ) : (
        <div className="mx-4 mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.11] px-5 py-14 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-white/[0.08] bg-white/[0.025]">
            <Heart size={22} className="text-white/20" />
          </span>
          <h4 className="mt-4 text-[11px] font-extrabold text-white/60">قائمتك فارغة</h4>
          <p className="mt-1.5 max-w-[170px] text-[7.5px] leading-5 text-white/30">
            اضغط على «قائمتي» بجانب أي فيلم أو مسلسل ليظهر هنا.
          </p>
          <button
            type="button"
            onClick={() => props.onTabChange("home")}
            className="mt-4 rounded-lg bg-brand-400 px-3 py-1.5 text-[8px] font-extrabold text-black"
          >
            استكشف المحتوى
          </button>
        </div>
      )}

      <div className="mx-4 mt-4 flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5">
        <Info size={11} className="mt-0.5 shrink-0 text-white/25" />
        <p className="text-[6.5px] leading-4 text-white/30">
          تُحفظ قائمتك داخل التطبيق، وتستطيع الوصول إليها من أي جهاز مرتبط بحسابك.
        </p>
      </div>
    </div>
  );
}

export function ProfileScreen(props: ScreenProps) {
  const trialEnd = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });
  }, []);

  return (
    <div className="pb-4">
      <div className="flex items-center gap-2.5 px-4">
        <span className="rounded-[28%] bg-gradient-to-br from-brand-300 to-brand-600 p-[1.5px]">
          <AppIcon className="h-10 w-10" rounded="rounded-[26%]" />
        </span>
        <div>
          <h3 className="text-[13px] font-extrabold text-white">SADDAM PLAYER TV</h3>
          <p className="mt-0.5 text-[7px] text-white/30">الملف الشخصي • العضوية التجريبية</p>
        </div>
        <button
          type="button"
          onClick={() => props.onNotify("إعدادات الحساب متاحة داخل التطبيق")}
          className="mr-auto grid h-7 w-7 place-items-center rounded-lg border border-white/10 text-white/40"
          aria-label="إعدادات الحساب"
        >
          <Settings size={12} />
        </button>
      </div>

      <div className="mt-3 px-4">
        <div className="relative overflow-hidden rounded-2xl border border-brand-400/30 bg-gradient-to-br from-brand-400/[0.12] via-[#15130d] to-[#0c0d0f] p-3 shadow-[0_16px_35px_-24px_rgba(245,196,90,0.5)]">
          <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-brand-400/10 blur-xl" />
          <div className="relative flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-md bg-emerald-400/15 px-1.5 py-0.5 text-[5.5px] font-bold text-emerald-300">● نشط</span>
                <span className="rounded-md border border-brand-400/25 bg-brand-400/10 px-1.5 py-0.5 text-[5.5px] font-bold text-brand-200">
                  تجربة PRO
                </span>
              </div>
              <h4 className="mt-1.5 font-display text-[11px] font-bold tracking-wide text-white">SADDAM PLAYER TV</h4>
              <p className="mt-0.5 text-[6px] text-white/35">اشتراك التطبيق • عضوية تجريبية</p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-brand-300 to-brand-600 text-[#1b1305]">
              <Crown size={17} fill="currentColor" />
            </span>
          </div>

          <div className="relative mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/[0.07] bg-black/15 p-2">
              <p className="flex items-center gap-1 text-[6px] text-white/30"><CalendarDays size={8} /> صالح حتى</p>
              <p className="mt-1 text-[8px] font-bold text-white/80">{trialEnd}</p>
            </div>
            <div className="rounded-lg border border-white/[0.07] bg-black/15 p-2">
              <p className="text-[6px] text-white/30">المتبقي</p>
              <p className="mt-1 text-[8px] font-bold text-brand-300">7 أيام</p>
            </div>
          </div>

          <div className="relative mt-2 flex gap-1.5">
            <button type="button" onClick={props.onAddSubscription} className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-brand-400 py-1.5 text-[7.5px] font-extrabold text-black">
              <Plus size={9} /> إضافة اشتراك قنوات
            </button>
            <button
              type="button"
              onClick={() => props.onNotify("أدخل كود التفعيل داخل التطبيق لتفعيل اشتراكك")}
              className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5 text-[7px] font-bold text-white/55"
            >
              <KeyRound size={8} /> الكود
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between px-4">
        <h4 className="text-[10px] font-extrabold text-white">اشتراكات القنوات</h4>
        <button type="button" onClick={props.onAddSubscription} className="flex items-center gap-1 text-[7px] font-bold text-brand-300">
          <Plus size={9} /> إضافة
        </button>
      </div>

      <div className="mt-2 space-y-2 px-4">
        {props.subscriptions.length === 0 ? (
          <button
            type="button"
            onClick={props.onAddSubscription}
            className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-brand-400/20 bg-brand-400/[0.025] px-4 py-6 text-center transition hover:bg-brand-400/[0.06]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-brand-400/20 bg-brand-400/10 text-brand-300">
              <Server size={15} />
            </span>
            <span className="mt-2 text-[8px] font-extrabold text-white/65">أضف اشتراكك الأول</span>
            <span className="mt-1 text-[6.5px] text-white/30">Xtream Codes أو رابط M3U</span>
            <span className="mt-2 rounded-md bg-brand-400 px-3 py-1 text-[7px] font-extrabold text-black">إضافة اشتراك</span>
          </button>
        ) : (
          props.subscriptions.map((sub) => (
            <div key={sub.id} className="rounded-xl border border-brand-400/25 bg-gradient-to-br from-[#1b170f] to-[#0d0e10] p-2.5">
              <div className="flex items-start gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-400 text-[#1a1204]">
                  <Server size={13} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h5 className="truncate text-[8.5px] font-extrabold text-white">{sub.label}</h5>
                    <span className="shrink-0 rounded bg-emerald-400/10 px-1 py-0.5 text-[5px] font-bold text-emerald-300">
                      ● متصل
                    </span>
                  </div>
                  <p dir="ltr" className="mt-0.5 truncate text-left font-display text-[5.5px] text-white/30">{sub.host}</p>
                  <p className="mt-1 text-[5.5px] text-white/20">
                    {sub.type === "xtream" ? "Xtream Codes" : "M3U Playlist"} • لا ينتهي
                  </p>
                </div>
              </div>
              <div className="mt-2 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => props.onNotify("تم تحديث قائمة القنوات بنجاح ✓")}
                  className="flex flex-1 items-center justify-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.04] py-1 text-[6px] font-bold text-white/55"
                >
                  <RefreshCw size={7} /> تحديث القائمة
                </button>
                <button
                  type="button"
                  onClick={() => props.onNotify("يمكنك تعديل الاشتراك من داخل التطبيق")}
                  className="flex items-center justify-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[6px] font-bold text-white/55"
                >
                  <Pencil size={7} /> تعديل
                </button>
                <button
                  type="button"
                  onClick={() => props.onRemoveSubscription(sub.id)}
                  aria-label={`حذف ${sub.label}`}
                  className="flex items-center justify-center rounded-md border border-red-400/15 bg-red-400/[0.05] px-2 py-1 text-red-300/70 transition hover:bg-red-400/10"
                >
                  <Trash2 size={8} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mx-4 mt-3 grid grid-cols-2 gap-1.5">
        <button type="button" onClick={() => props.onNotify("إدارة الملفات الشخصية متاحة داخل التطبيق")} className="flex items-center justify-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.025] px-2 py-2 text-[6.5px] font-bold text-white/50">
          <UserRound size={9} /> الملفات الشخصية
        </button>
        <button type="button" onClick={() => props.onNotify("التطبيق محدّث على أحدث إصدار 2.4.0")} className="flex items-center justify-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.025] px-2 py-2 text-[6.5px] font-bold text-white/50">
          <ShieldCheck size={9} /> الأمان والخصوصية
        </button>
      </div>

      <p className="mt-3 px-4 text-center text-[5.5px] leading-4 text-white/20">
        التطبيق مشغّل وسائط فقط. تحتاج إلى اشتراك من مزوّد خدمة مرخّص.
      </p>
    </div>
  );
}

export function PlayerMock({
  item,
  playing,
  onTogglePlay,
  onClose,
  onNotify,
  progress,
  setProgress,
}: {
  item: PlayingItem;
  playing: boolean;
  onTogglePlay: () => void;
  onClose: () => void;
  onNotify: (message: string) => void;
  progress: number;
  setProgress: (value: number) => void;
}) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col overflow-hidden bg-black">
      <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover opacity-65" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/65" />
      <div className="relative flex items-center justify-between px-4 pb-3 pt-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق المشغّل"
          className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-black/40 text-white/75 backdrop-blur"
        >
          <ChevronLeft size={14} className="rotate-180" />
        </button>
        <div className="flex items-center gap-1.5">
          <AppIcon className="h-5 w-5" />
          <span className="font-display text-[7px] font-bold tracking-[0.16em] text-white/70">SADDAM TV</span>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-black/40 px-1.5 py-1 text-[5.5px] font-bold text-white/60 backdrop-blur">
          <Wifi size={7} className="text-emerald-400" /> {item.live ? "مباشر" : "1080p"}
        </div>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <span className={cn("rounded-md px-2 py-0.5 text-[6.5px] font-extrabold", item.live ? "bg-red-600 text-white" : "border border-brand-400/30 bg-brand-400/10 text-brand-300")}>
          {item.live ? "● بث مباشر" : "تشغيل تجريبي"}
        </span>
        <h4 className="text-[22px] font-extrabold leading-tight text-white">{item.title}</h4>
        <p className="text-[7px] text-white/45">{item.subtitle}</p>
      </div>

      <div className="relative px-4 pb-4">
        {!item.live && (
          <>
            <div
              role="slider"
              aria-label="شريط تقدم المشاهدة"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") setProgress(Math.min(100, progress + 5));
                if (event.key === "ArrowRight") setProgress(Math.max(0, progress - 5));
              }}
              className="relative h-1 w-full overflow-hidden rounded-full bg-white/20"
            >
              <div className="h-full rounded-full bg-brand-400" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[5.5px] font-bold text-white/35">
              <span>{Math.floor((progress / 100) * 124)}:00</span>
              <span>2:04:00</span>
            </div>
          </>
        )}
        {item.live && (
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-1 w-1 animate-pulse rounded-full bg-red-500" />
            <p className="text-[6px] font-bold text-white/45">أنت تشاهد البث المباشر</p>
          </div>
        )}

        <div className="flex items-center justify-center gap-4 py-2">
          <button
            type="button"
            onClick={() => {
              setProgress(Math.max(0, progress - 10));
              onNotify("رجوع 10 ثوانٍ");
            }}
            aria-label="رجوع عشر ثوانٍ"
            className="text-[7px] font-extrabold text-white/60"
          >
            <span className="block text-[12px]">↺</span>
            10
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? "إيقاف مؤقت" : "تشغيل"}
            className="grid h-11 w-11 place-items-center rounded-full bg-brand-400 text-black shadow-[0_0_25px_rgba(245,196,90,0.35)]"
          >
            {playing ? (
              <span className="flex gap-[3px]">
                <span className="block h-3.5 w-[3px] rounded-sm bg-black" />
                <span className="block h-3.5 w-[3px] rounded-sm bg-black" />
              </span>
            ) : (
              <Play size={16} fill="currentColor" className="-mr-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setProgress(Math.min(100, progress + 10));
              onNotify("تقديم 10 ثوانٍ");
            }}
            aria-label="تقديم عشر ثوانٍ"
            className="text-[7px] font-extrabold text-white/60"
          >
            <span className="block text-[12px]">↻</span>
            10
          </button>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-[6px] font-bold text-white/35">
            <Check size={8} className="text-emerald-400" /> مشغّل داخلي • بدون إعلانات
          </span>
          <button
            type="button"
            onClick={() => onNotify("اختر جهازك لعرض الصورة كاملة الشاشة")}
            className="rounded border border-white/10 px-1.5 py-0.5 text-[5.5px] text-white/35"
          >
            ملء الشاشة
          </button>
        </div>
      </div>
    </div>
  );
}

export const tabs = [
  { id: "home" as const, label: "الرئيسية", icon: "home" },
  { id: "channels" as const, label: "القنوات", icon: "tv" },
  { id: "sports" as const, label: "رياضة", icon: "trophy" },
  { id: "favorites" as const, label: "قائمتي", icon: "heart" },
  { id: "profile" as const, label: "حسابي", icon: "user" },
];
