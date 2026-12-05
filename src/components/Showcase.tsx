import { useEffect, useRef, useState } from "react";
import {
  Download,
  Heart,
  Home,
  MousePointerClick,
  Play,
  Smartphone,
  Sparkles,
  Trophy,
  Tv,
  UserRound,
} from "lucide-react";
import { AppIcon } from "./Brand";
import {
  ChannelsScreen,
  FavoritesScreen,
  HomeScreen,
  MiniHeader,
  PlayerMock,
  ProfileScreen,
  SportsScreen,
  tabs,
  type ScreenProps,
} from "./showcase/MockScreens";
import { content } from "../data";
import type { PlayingItem, Subscription, TabId } from "../types";
import { cn } from "../utils/cn";

const tabIcons = {
  home: Home,
  channels: Tv,
  sports: Trophy,
  favorites: Heart,
  profile: UserRound,
} as const;

const tabDescriptions: Record<TabId, string> = {
  home: "محتوى مقترح وقنوات مميزة",
  channels: "بحث فوري ودليل منظّم",
  sports: "نتائج ومباريات مباشرة",
  favorites: "قائمتك الشخصية في مكان واحد",
  profile: "اشتراكاتك وإدارة مزوّديك",
};

function PhoneFrame({
  activeTab,
  onTabChange,
  onNotify,
  screenProps,
  media,
  setMedia,
}: {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  onNotify: (message: string) => void;
  screenProps: ScreenProps;
  media: PlayingItem | null;
  setMedia: (media: PlayingItem | null) => void;
}) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(34);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  useEffect(() => {
    if (!media || media.live || !isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((value) => (value >= 99.2 ? 4 : value + 0.18));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [media, isPlaying]);

  const openMedia = (item: PlayingItem) => {
    setProgress(item.live ? 100 : 34);
    setIsPlaying(true);
    setMedia(item);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "channels":
        return <ChannelsScreen {...screenProps} onPlay={openMedia} />;
      case "sports":
        return <SportsScreen {...screenProps} onPlay={openMedia} />;
      case "favorites":
        return <FavoritesScreen {...screenProps} onPlay={openMedia} />;
      case "profile":
        return <ProfileScreen {...screenProps} />;
      default:
        return <HomeScreen {...screenProps} onPlay={openMedia} />;
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[354px]">
      <div className="pointer-events-none absolute inset-0 -z-10 translate-y-6 scale-[0.92] rounded-[58px] bg-brand-400/20 blur-3xl" />
      <div className="relative rounded-[48px] border border-white/[0.14] bg-gradient-to-b from-[#2a2b30] via-[#16171b] to-[#0b0c0e] p-[8px] shadow-[0_45px_100px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)]">
        <div className="relative h-[652px] overflow-hidden rounded-[40px] border border-black/60 bg-[#08090c]">
          <div className="pointer-events-none absolute left-1/2 top-2 z-40 h-[17px] w-[76px] -translate-x-1/2 rounded-full bg-black" />
          <div className="flex h-full flex-col">
            <div dir="ltr" className="flex items-center justify-between px-5 pb-1 pt-2.5 text-[8px] font-bold text-white/70">
              <span className="tracking-tight">21:51</span>
              <div className="flex items-center gap-1.5">
                <span className="flex items-end gap-[2px]">
                  <span className="block h-[3px] w-[2px] rounded-sm bg-white/75" />
                  <span className="block h-[5px] w-[2px] rounded-sm bg-white/75" />
                  <span className="block h-[7px] w-[2px] rounded-sm bg-white/75" />
                  <span className="block h-[9px] w-[2px] rounded-sm bg-white/75" />
                </span>
                <span className="flex items-center gap-0.5 text-white/65">
                  <span className="h-2 w-1 rotate-12 rounded-full border border-white/60" />
                  <span className="h-2 w-1 rotate-45 rounded-full border border-white/60" />
                  <span className="h-2 w-1 rounded-full border border-white/60" />
                </span>
                <span className="text-[7px] text-white/55">4G</span>
                <span className="relative h-[9px] w-[18px] rounded-[3px] border border-white/45 p-[1.5px]">
                  <span className="block h-full w-[72%] rounded-[1px] bg-white/75" />
                  <span className="absolute -right-[3px] top-1/2 h-[3px] w-[2px] -translate-y-1/2 rounded-r bg-white/50" />
                </span>
              </div>
            </div>
            {media ? (
              <div className="relative flex-1">
                <PlayerMock
                  item={media}
                  playing={isPlaying}
                  onTogglePlay={() => setIsPlaying((value) => !value)}
                  onClose={() => setMedia(null)}
                  onNotify={onNotify}
                  progress={progress}
                  setProgress={setProgress}
                />
              </div>
            ) : (
              <>
                <MiniHeader onTabChange={onTabChange} onNotify={onNotify} />
                <div ref={scrollRef} className="screen-scroll relative flex-1 overflow-y-auto">
                  {renderScreen()}
                </div>
                <nav className="relative z-20 shrink-0 border-t border-white/[0.07] bg-[#0a0b0e]/95 px-2 pb-4 pt-2 backdrop-blur-xl" aria-label="تنقل معاينة التطبيق">
                  <div className="flex items-center justify-between">
                    {tabs.map((tab) => {
                      const Icon = tabIcons[tab.id];
                      const active = activeTab === tab.id;
                      return (
                        <button
                          type="button"
                          key={tab.id}
                          onClick={() => onTabChange(tab.id)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-w-[46px] flex-col items-center gap-1 rounded-lg px-1 py-1 transition-colors",
                            active ? "text-brand-300" : "text-white/30 hover:text-white/60",
                          )}
                        >
                          <Icon size={14} strokeWidth={active ? 2.3 : 1.8} />
                          <span className="text-[6.5px] font-bold">{tab.label}</span>
                          {active && <span className="h-[2px] w-4 rounded-full bg-brand-400" />}
                        </button>
                      );
                    })}
                  </div>
                </nav>
              </>
            )}
          </div>
        </div>
      </div>
      <span className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r-md bg-[#24252a]" />
      <span className="absolute -right-[3px] top-44 h-9 w-[3px] rounded-r-md bg-[#24252a]" />
      <span className="absolute -left-[3px] top-36 h-16 w-[3px] rounded-l-md bg-[#24252a]" />
    </div>
  );
}

export function Showcase({
  onDownload,
  onNotify,
  onAddSubscription,
  onRemoveSubscription,
  subscriptions,
}: {
  onDownload: () => void;
  onNotify: (message: string) => void;
  onAddSubscription: () => void;
  onRemoveSubscription: (id: string) => void;
  subscriptions: Subscription[];
}) {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [favorites, setFavorites] = useState<string[]>(["city-shadow", "beyond-orbit"]);
  const [media, setMedia] = useState<PlayingItem | null>(null);

  const toggleFavorite = (id: string) => {
    const item = content.find((entry) => entry.id === id);
    setFavorites((current) => {
      const exists = current.includes(id);
      onNotify(exists ? `تمت إزالة «${item?.title ?? "العنصر"}» من قائمتك` : `تمت إضافة «${item?.title ?? "العنصر"}» إلى قائمتك`);
      return exists ? current.filter((entry) => entry !== id) : [...current, id];
    });
  };

  const screenProps: ScreenProps = {
    onPlay: setMedia,
    onTabChange: setActiveTab,
    onNotify,
    onAddSubscription,
    onRemoveSubscription,
    favorites,
    onToggleFavorite: toggleFavorite,
    subscriptions,
  };

  return (
    <section id="preview" className="relative overflow-hidden border-y border-white/[0.06] py-20 sm:py-28" aria-labelledby="preview-title">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-fade absolute inset-0 opacity-50" />
        <div className="absolute -left-32 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-brand-500/[0.08] blur-[120px]" />
        <div className="absolute -right-24 top-16 h-[320px] w-[320px] rounded-full bg-[#7b5317]/10 blur-[100px]" />
        <span className="absolute right-[5%] top-16 select-none font-display text-[220px] font-extrabold leading-none text-white/[0.015]">
          TV
        </span>
      </div>

      <div className="container-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="eyebrow">
              <Sparkles size={13} />
              معاينة تفاعلية حيّة
            </span>
            <h2 id="preview-title" className="mt-5 max-w-lg text-3xl font-extrabold leading-[1.3] text-white sm:text-4xl md:text-[2.7rem]">
              شاهد النتيجة
              <br />
              <span className="text-gold-gradient">قبل أن تثبّت التطبيق.</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-8 text-white/45">
              جرّب واجهة SADDAM PLAYER TV كما ستظهر على هاتفك. تنقّل بين الأقسام، ابحث عن
              قناة، افتح مشغّل البث، وأضف اشتراكك — كل شيء هنا يعمل.
            </p>

            <div className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {tabs.map((tab, index) => {
                const Icon = tabIcons[tab.id];
                const active = activeTab === tab.id;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMedia(null);
                    }}
                    aria-pressed={active}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-right transition-all duration-200",
                      active
                        ? "border-brand-400/35 bg-gradient-to-l from-brand-400/[0.11] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                        : "border-white/[0.06] bg-white/[0.018] hover:border-white/15 hover:bg-white/[0.035]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition",
                        active
                          ? "border-brand-400/25 bg-brand-400/15 text-brand-300"
                          : "border-white/[0.08] bg-white/[0.03] text-white/35 group-hover:text-white/60",
                      )}
                    >
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cn("block text-[12px] font-extrabold", active ? "text-brand-100" : "text-white/70")}>
                        {tab.label}
                      </span>
                      <span className="mt-0.5 block text-[9px] text-white/30">{tabDescriptions[tab.id]}</span>
                    </span>
                    <span className={cn("font-display text-[9px] font-bold", active ? "text-brand-400/70" : "text-white/15")}>
                      0{index + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="flex items-center gap-2 text-[10px] font-bold text-white/35">
                <MousePointerClick size={13} className="text-brand-400/70" />
                كل العناصر في المعاينة قابلة للنقر
              </span>
              <span className="flex items-center gap-2 text-[10px] font-bold text-white/35">
                <Smartphone size={13} className="text-brand-400/70" />
                Android 7+
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onDownload} className="btn-gold h-11 px-5 text-[13px]">
                <Download size={16} />
                حمّل وابدأ الآن
              </button>
              <span className="flex items-center gap-1.5 text-[10px] text-white/30">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                تجربة سلسة على الهاتف والتلفاز
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute right-1/2 top-10 hidden translate-x-1/2 items-center gap-2 rounded-full border border-brand-400/20 bg-[#11120f]/85 px-3 py-1.5 text-[9px] font-bold text-brand-200 backdrop-blur-lg sm:flex">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-400 text-black">
                <Play size={7} fill="currentColor" />
              </span>
              اضغط على أي بطاقة لتجربتها
            </div>
            <PhoneFrame
              activeTab={activeTab}
              onTabChange={(tab) => {
                setActiveTab(tab);
                setMedia(null);
              }}
              onNotify={onNotify}
              screenProps={screenProps}
              media={media}
              setMedia={setMedia}
            />

            <div className="absolute -right-3 bottom-24 z-20 hidden animate-float-slow items-center gap-2 rounded-xl border border-white/10 bg-[#111217]/90 px-3 py-2 shadow-xl backdrop-blur-lg xl:flex">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-brand-400/10 text-brand-300">
                <AppIcon className="h-5 w-5" rounded="rounded-[22%]" />
              </span>
              <div>
                <p className="text-[8px] font-extrabold text-white">يعمل على Android TV</p>
                <p className="mt-0.5 text-[6.5px] text-white/30">تنقّل كامل بالريموت</p>
              </div>
            </div>
            <div className="absolute -left-2 bottom-40 z-20 hidden animate-float items-center gap-1.5 rounded-full border border-white/10 bg-[#111217]/90 px-3 py-1.5 text-[8px] font-bold text-white/50 backdrop-blur-lg xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              واجهة عربية 100%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
