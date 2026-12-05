import { useCallback, useEffect, useRef, useState } from "react";
import { Download as DownloadIcon, Play, Tv } from "lucide-react";
import { usePwaInstall } from "./lib/pwa";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Identity } from "./components/Identity";
import { Features } from "./components/Features";
import { Showcase } from "./components/Showcase";
import { DownloadSection, DownloadModal, InstallGuide, type DownloadDevice } from "./components/DownloadV2";
import { FAQ, FinalCTA, Footer } from "./components/Closing";
import { GitHubDeploy } from "./components/GitHubDeploy";
import { SaddamPortal } from "./components/SaddamPortal";
import { SimpleDownload } from "./components/SimpleDownload";
import { SubscriptionModal } from "./components/SubscriptionModal";
import { IntroOverlay } from "./components/Intro";
import { Toast } from "./components/Brand";
import type { Subscription } from "./types";

export default function App() {
  const { installed } = usePwaInstall();
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [downloadDevice, setDownloadDevice] = useState<DownloadDevice>("phone");
  const [introOpen, setIntroOpen] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const [route, setRoute] = useState(() => (typeof window !== "undefined" ? window.location.hash : ""));

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const isAdvanced = route.startsWith("#/advanced");
  const isPortal = route.startsWith("#/saddam-player");

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const openDownload = useCallback((device: DownloadDevice = "phone") => {
    setDownloadDevice(device);
    setDownloadOpen(true);
  }, []);

  const closeDownload = useCallback(() => setDownloadOpen(false), []);
  const closeIntro = useCallback(() => setIntroOpen(false), []);
  const closeSubscription = useCallback(() => setSubscriptionOpen(false), []);

  const addSubscription = (subscription: Subscription) => {
    setSubscriptions((current) => [...current, subscription]);
    notify("تمت إضافة الاشتراك بنجاح — القنوات جاهزة ✓");
  };

  const removeSubscription = (id: string) => {
    setSubscriptions((current) => current.filter((subscription) => subscription.id !== id));
    notify("تم حذف الاشتراك من قائمة التطبيق");
  };

  if (isPortal || isAdvanced) {
    return (
      <>
        {isAdvanced ? (
          <SaddamPortal
            onBack={() => {
              window.location.hash = "#/saddam-player";
            }}
            onNotify={notify}
          />
        ) : (
          <SimpleDownload
            onBack={() => {
              window.location.hash = "";
            }}
            onNotify={notify}
          />
        )}
        <Toast message={toast} />
      </>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 text-white">
      <a
        href="#main"
        className="sr-only z-[300] rounded-lg bg-brand-400 px-4 py-2 text-sm font-bold text-black focus:not-sr-only focus:fixed focus:right-3 focus:top-3"
      >
        تجاوز إلى المحتوى
      </a>

      <Header onDownload={() => openDownload("phone")} />

      <main id="main">
        <Hero onDownload={() => openDownload("phone")} onIntro={() => setIntroOpen(true)} />
        <Identity onIntro={() => setIntroOpen(true)} />
        <Features />
        <Showcase
          onDownload={() => openDownload("phone")}
          onNotify={notify}
          onAddSubscription={() => setSubscriptionOpen(true)}
          onRemoveSubscription={removeSubscription}
          subscriptions={subscriptions}
        />
        <DownloadSection onDownload={openDownload} onNotify={notify} />
        <InstallGuide onDownload={openDownload} onNotify={notify} />
        <GitHubDeploy onNotify={notify} />
        <FAQ onNotify={notify} />
        <FinalCTA onDownload={() => openDownload("phone")} onIntro={() => setIntroOpen(true)} />
      </main>

      <Footer
        onDownload={() => openDownload("phone")}
        onIntro={() => setIntroOpen(true)}
        onNotify={notify}
      />

      <DownloadModal
        open={downloadOpen}
        device={downloadDevice}
        onDeviceChange={setDownloadDevice}
        onClose={closeDownload}
        onNotify={notify}
      />
      <SubscriptionModal
        open={subscriptionOpen}
        onClose={closeSubscription}
        onAdd={addSubscription}
      />
      <IntroOverlay open={introOpen} onClose={closeIntro} onNotify={notify} />

      <Toast message={toast} />

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#0a0b0e]/95 px-4 py-2.5 backdrop-blur-xl sm:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openDownload("phone")}
            className="btn-gold h-10 flex-1 text-[12px]"
          >
            <DownloadIcon size={14} />
            {installed ? "مثبّت ✓" : "ثبّت التطبيق"}
          </button>
          <button
            type="button"
            onClick={() => setIntroOpen(true)}
            aria-label="تشغيل إنترو التطبيق"
            className="grid h-10 w-10 place-items-center rounded-xl border border-brand-400/25 bg-brand-400/10 text-brand-300"
          >
            <Play size={15} fill="currentColor" />
          </button>
          <a
            href="#/saddam-player"
            aria-label="صفحة تحميل APK وخانة التوكن"
            className="flex h-10 items-center gap-1 rounded-xl border border-brand-400/30 bg-brand-400/10 px-2.5 text-[9px] font-extrabold text-brand-200"
          >
            <Tv size={13} />
            APK
          </a>
        </div>
      </div>
      <div className="h-[60px] sm:hidden" aria-hidden="true" />
    </div>
  );
}
