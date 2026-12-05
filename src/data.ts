export type ContentItem = {
  id: string;
  title: string;
  image: string;
  meta: string;
  rating: string;
  badge: string;
  type: string;
  description: string;
};

export const content: ContentItem[] = [
  {
    id: "sand-war",
    title: "حرب الرمال",
    image: "/images/hero-desert.jpg",
    meta: "2026 • أكشن ومغامرة • 2س 04د",
    rating: "8.7",
    badge: "جديد • 4K",
    type: "فيلم",
    description:
      "في قلب الصحراء، محارب وحيد يحمل سرّاً قديماً. رحلة مليئة بالخطر، الولاء، والخيارات التي تغيّر كل شيء.",
  },
  {
    id: "city-shadow",
    title: "ظلّ المدينة",
    image: "/images/noir-city.jpg",
    meta: "2026 • جريمة وغموض • 8 حلقات",
    rating: "9.1",
    badge: "حصري",
    type: "مسلسل",
    description:
      "محقق مخضرم يعود إلى أزقة المدينة التي تركها خلفه، ليكتشف أن الماضي لم ينتهِ بعد. كل زقاق يخفي حكاية.",
  },
  {
    id: "beyond-orbit",
    title: "ما وراء المدار",
    image: "/images/space-odyssey.jpg",
    meta: "2025 • خيال علمي • 1س 58د",
    rating: "8.4",
    badge: "4K HDR",
    type: "فيلم",
    description:
      "الرحلات الأخيرة لطاقم فقد الاتصال بالأرض. بين النجوم، يبدأ البحث عن معنى العودة إلى بيت لا يشبه ما تركوه.",
  },
  {
    id: "stars-league",
    title: "ملاعب النجوم",
    image: "/images/stadium-night.jpg",
    meta: "مباشر الآن • استوديو التحليل",
    rating: "LIVE",
    badge: "مباشر",
    type: "رياضة",
    description:
      "كل المباريات، كل اللحظات. تغطية مباشرة واستوديو تحليلي احترافي على مدار الأسبوع.",
  },
];

export type Channel = {
  id: string;
  number: string;
  name: string;
  arabicName: string;
  category: string;
  categoryLabel: string;
  image: string;
  program: string;
  quality: string;
  color: string;
};

export const channels: Channel[] = [
  {
    id: "sp-sport-1",
    number: "01",
    name: "SP SPORTS 1",
    arabicName: "صدّام سبورت ١",
    category: "sport",
    categoryLabel: "رياضة",
    image: "/images/stadium-night.jpg",
    program: "استوديو ملاعب النجوم • مباشر",
    quality: "FHD",
    color: "#9a6b1f",
  },
  {
    id: "sp-cinema",
    number: "02",
    name: "SP CINEMA",
    arabicName: "صدّام سينما",
    category: "movies",
    categoryLabel: "أفلام",
    image: "/images/hero-desert.jpg",
    program: "حرب الرمال • 21:00",
    quality: "4K",
    color: "#8f5a2b",
  },
  {
    id: "sp-series",
    number: "03",
    name: "SP SERIES",
    arabicName: "صدّام دراما",
    category: "series",
    categoryLabel: "مسلسلات",
    image: "/images/noir-city.jpg",
    program: "ظلّ المدينة • الحلقة 4",
    quality: "FHD",
    color: "#4a4e5e",
  },
  {
    id: "sp-kids",
    number: "04",
    name: "SP KIDS",
    arabicName: "صدّام كيدز",
    category: "kids",
    categoryLabel: "أطفال",
    image: "/images/space-odyssey.jpg",
    program: "مغامرات المدار • صباحاً",
    quality: "HD",
    color: "#315b66",
  },
  {
    id: "sp-news",
    number: "05",
    name: "SP NEWS 24",
    arabicName: "صدّام نيوز ٢٤",
    category: "news",
    categoryLabel: "أخبار",
    image: "/images/noir-city.jpg",
    program: "النشرة الإخبارية • الآن",
    quality: "HD",
    color: "#5b3333",
  },
  {
    id: "sp-sport-2",
    number: "06",
    name: "SP SPORTS 2",
    arabicName: "صدّام سبورت ٢",
    category: "sport",
    categoryLabel: "رياضة",
    image: "/images/stadium-night.jpg",
    program: "دوري الأبطال • 23:00",
    quality: "FHD",
    color: "#725626",
  },
  {
    id: "sp-docs",
    number: "07",
    name: "SP DOCS",
    arabicName: "صدّام وثائقيات",
    category: "series",
    categoryLabel: "وثائقيات",
    image: "/images/space-odyssey.jpg",
    program: "عجائب الكون • 20:30",
    quality: "4K",
    color: "#2d5060",
  },
  {
    id: "sp-family",
    number: "08",
    name: "SP FAMILY",
    arabicName: "صدّام عائلة",
    category: "kids",
    categoryLabel: "عائلة",
    image: "/images/hero-desert.jpg",
    program: "حكايات الصحراء • 19:00",
    quality: "HD",
    color: "#6a4c2e",
  },
];

export const channelCategories = [
  { id: "all", label: "الكل" },
  { id: "sport", label: "رياضة" },
  { id: "movies", label: "أفلام" },
  { id: "series", label: "مسلسلات" },
  { id: "kids", label: "أطفال" },
  { id: "news", label: "أخبار" },
];

export type Match = {
  id: string;
  league: string;
  round: string;
  time: string;
  home: string;
  away: string;
  homeShort: string;
  awayShort: string;
  homeScore: string;
  awayScore: string;
  status: "live" | "ended" | "soon";
  homeColor: string;
  awayColor: string;
};

export const matches: Match[] = [
  {
    id: "m1",
    league: "الدوري العراقي",
    round: "الجولة 16",
    time: "12:00 م",
    home: "الشرطة",
    away: "النجف",
    homeShort: "ش",
    awayShort: "ن",
    homeScore: "2",
    awayScore: "1",
    status: "ended",
    homeColor: "#d5a533",
    awayColor: "#607a66",
  },
  {
    id: "m2",
    league: "الدوري السوري",
    round: "الجولة 8",
    time: "1:00 م",
    home: "الجيش",
    away: "الطليعة",
    homeShort: "ج",
    awayShort: "ط",
    homeScore: "1",
    awayScore: "1",
    status: "ended",
    homeColor: "#b63a2f",
    awayColor: "#c94246",
  },
  {
    id: "m3",
    league: "دوري أبطال آسيا",
    round: "دور الـ 16",
    time: "9:00 م",
    home: "بغداد",
    away: "الرياض",
    homeShort: "ب",
    awayShort: "ر",
    homeScore: "0",
    awayScore: "0",
    status: "live",
    homeColor: "#2f6d59",
    awayColor: "#936f2f",
  },
  {
    id: "m4",
    league: "دوري أبطال أوروبا",
    round: "الربع نهائي",
    time: "11:00 م",
    home: "ريال مدريد",
    away: "بايرن ميونخ",
    homeShort: "R",
    awayShort: "B",
    homeScore: "—",
    awayScore: "—",
    status: "soon",
    homeColor: "#d1d4dc",
    awayColor: "#b53b46",
  },
];

export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: "servers" | "list" | "zap" | "devices" | "heart" | "search";
  tag?: string;
};

export const features: Feature[] = [
  {
    id: "codes",
    title: "اشتراكاتك في مكان واحد",
    description:
      "أضف أكثر من مزوّد، وبدّل بين قوائم Xtream Codes أو روابط M3U في ثوانٍ — دون تسجيل خروج ودخول.",
    icon: "servers",
    tag: "الأكثر استخداماً",
  },
  {
    id: "guide",
    title: "دليل قنوات ذكي",
    description:
      "EPG عربي منظّم، تصنيفات واضحة، وما يُعرض الآن على كل قناة لتصل إلى برنامجك مباشرة.",
    icon: "list",
  },
  {
    id: "speed",
    title: "تشغيل سريع وسلس",
    description:
      "قوائم خفيفة ومشغّل داخلي يدعم HD و4K مع تبديل فوري بين القنوات والأقسام.",
    icon: "zap",
  },
  {
    id: "devices",
    title: "مصمّم للهاتف والتلفاز",
    description:
      "واجهة عربية متجاوبة وتنقّل كامل بريموت التلفاز، مع تجربة أفقية مصمّمة للشاشات الكبيرة.",
    icon: "devices",
  },
  {
    id: "favorites",
    title: "قوائمك ومفضّلاتك",
    description:
      "احفظ أفلامك ومسلسلاتك، وتابع المشاهدة من حيث توقفت على كل أجهزتك.",
    icon: "heart",
  },
  {
    id: "search",
    title: "بحث عربي شامل",
    description:
      "ابحث باسم العمل أو القناة أو حتى رقمها، ونتائج ذكية تظهر أثناء الكتابة.",
    icon: "search",
  },
];

export type InstallStep = {
  title: string;
  description: string;
  hint?: string;
};

export const installSteps: Record<"phone" | "tv", InstallStep[]> = {
  phone: [
    {
      title: "حمّل ملف APK للهاتف",
      description:
        "اضغط زر التحميل وانتظر اكتمال ملف التطبيق (حوالي 42 ميجابايت). يمكنك تحميله مباشرة أو بمسح رمز QR.",
      hint: "تأكد من تفعيل «السماح بالمصادر غير المعروفة» قبل فتح الملف.",
    },
    {
      title: "اسمح للتطبيق بالتثبيت",
      description:
        "افتح ملف APK من إشعار التنزيل. إذا ظهرت رسالة حماية، اضغط «الإعدادات» ثم فعّل السماح بالمصادر غير المعروفة للمتصفح أو مدير الملفات.",
      hint: "Android 7 والإصدارات الأحدث.",
    },
    {
      title: "ثبّت ثم افتح SADDAM PLAYER TV",
      description:
        "اضغط «تثبيت» وانتظر بضع ثوانٍ. بعدها اضغط «فتح» لتبدأ رحلتك في عالم الترفيه.",
    },
    {
      title: "أضف اشتراكك وابدأ المشاهدة",
      description:
        "افتح «الاشتراكات» ← «إضافة اشتراك»، ثم اختر Xtream Codes أو M3U وأدخل البيانات من مزوّد خدمتك. التطبيق لا يوفّر محتوى بذاته.",
      hint: "تحتاج إلى اشتراك IPTV صالح من مزوّد مستقل.",
    },
  ],
  tv: [
    {
      title: "ثبّت تطبيق Downloader على التلفاز",
      description:
        "من متجر Google Play على تلفاز أندرويد، ابحث عن Downloader (من AFTVnews) وثبّته. يساعدك على فتح رابط التحميل بسهولة.",
      hint: "يتوفر للتحميل على تلفاز Android TV وGoogle TV.",
    },
    {
      title: "فعّل المصادر غير المعروفة",
      description:
        "افتح إعدادات التلفاز ← الأمان والقيود ← المصادر غير المعروفة، ثم اسمح لتطبيق Downloader. في بعض الأجهزة تجدها داخل إعدادات التطبيقات.",
    },
    {
      title: "أدخل رابط التحميل",
      description:
        "افتح Downloader واختر حقول الرابط، ثم أدخل رابط ملف APK الظاهر في نافذة التحميل. انتظر حتى يظهر إشعار اكتمال التنزيل.",
      hint: "بديل: انسخ ملف APK إلى USB ثم افتحه بمدير الملفات على التلفاز.",
    },
    {
      title: "ثبّت وافتح التطبيق",
      description:
        "افتح الملف المحمّل ← تثبيت ← فتح. أضف بيانات اشتراكك بريموت التلفاز وابدأ المشاهدة على شاشتك الكبيرة.",
    },
  ],
};

export const installNotes = [
  "لن يعمل التطبيق دون بيانات اشتراك صالحة من مزوّد IPTV.",
  "يتطلب اتصال إنترنت مستقراً؛ يُفضّل 10 ميجابت/ثانية للبث 4K.",
  "لا تشارك بيانات اشتراكك مع أشخاص آخرين حفاظاً على أمان حسابك.",
];

export const faqs = [
  {
    q: "هل يحتوي SADDAM PLAYER TV على قنوات مجانية؟",
    a: "لا. التطبيق مشغّل وسائط IPTV فقط، ولا يوفّر أي قنوات أو أفلام أو اشتراكات. تحتاج إلى بيانات Xtream Codes أو رابط M3U من مزوّد خدمة مرخّص تتعامل معه.",
  },
  {
    q: "هل يعمل التطبيق على هاتف وتلفاز أندرويد؟",
    a: "نعم. يعمل على الهواتف والأجهزة اللوحية وأجهزة Android TV وGoogle TV. الواجهة تتكيّف تلقائياً مع الشاشة، ويمكن التنقّل بريموت التلفاز بالكامل.",
  },
  {
    q: "كيف أحصل على بيانات Xtream Codes؟",
    a: "تسجّل لدى أحد مزوّدي خدمة IPTV، وسيرسل لك اسم المستخدم وكلمة المرور ورابط الخادم (Host) مع المنفذ. استخدم نفس البيانات عند إضافة الاشتراك داخل التطبيق.",
  },
  {
    q: "كيف أربط المشروع بـ GitHub وأخرج ملف APK حقيقياً؟",
    a: "أنشئ مستودعاً عاماً على GitHub وادفع المشروع إليه. المشروع يحتوي سيرَي عمل جاهزين: Deploy PWA to GitHub Pages لنشر التطبيق على رابط HTTPS قابل للتثبيت، وBuild Real Android APK الذي يبني حزمة APK فعلية عبر Capacitor وAndroid SDK ويضعها في Artifacts. افتح Actions ← Build Real Android APK ← Run workflow ثم حمّل saddam-player-tv-apk. راجع قسم «GitHub → تطبيق حقيقي» داخل الموقع، أو ملف README.md.",
  },
  {
    q: "هل يوجد ملف APK جاهز للتحميل الآن؟",
    a: "لا. هذه النسخة هي تطبيق ويب قابل للتثبيت (PWA)، ويمكنك تثبيته فوراً من المتصفح على شاشة الهاتف. للحصول على ملف APK حقيقي اتبع دليل «استخراج APK» داخل قسم التثبيت: انشر الموقع على نطاق HTTPS ثم استخدم PWABuilder أو Capacitor مع Android Studio لتوليد حزمة موقّعة. لا توجد أي حزمة APK فعلية داخل المشروع حتى الآن.",
  },
  {
    q: "لماذا يمنع الأندرويد تثبيت ملف APK؟",
    a: "لأن الملف يُحمّل من خارج متجر Google Play. افتح الإعدادات وامنح مدير الملفات أو المتصفح الذي حمّلت منه الملف إذن «السماح بالمصادر غير المعروفة»، ثم أعد محاولة التثبيت. لا تحتاج لتعطيل حماية الجهاز.",
  },
  {
    q: "هل يمكنني إضافة أكثر من اشتراك؟",
    a: "بالتأكيد. يدعم التطبيق عدة اشتراكات وقوائم من مزوّدين مختلفين، مع إمكانية التبديل بينها من شاشة الاشتراكات أو الدليل بسهولة.",
  },
  {
    q: "ما متطلبات تشغيل التطبيق؟",
    a: "هاتف أو تلفاز يعمل بنظام Android 7.0 أو أحدث، ذاكرة RAM 2 جيجابايت أو أكثر، مساحة فارغة 100 ميجابايت، واتصال إنترنت مستقر. البث بجودة 4K يحتاج اتصالاً أسرع.",
  },
];
