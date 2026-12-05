# SADDAM PLAYER TV

مشغّل IPTV عربي بواجهة فاخرة، مبني بـ **React + Vite + Tailwind CSS**، ويعمل كتطبيق ويب قابل للتثبيت (PWA).

> **بصراحة:** هذه النسخة واجهة/معاينة كاملة، **ولا تبثّ قنوات IPTV حقيقية**. لا يوجد ملف APK مسبق داخل المستودع.
> هذا الدليل يشرح كيف تُحوّل المشروع إلى **تطبيق حقيقي** عبر GitHub: تطبيق ويب مثبَّت + حزمة APK فعلية.

---

## 1. التشغيل محلياً

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # ينتج مجلد dist
npm run preview    # معاينة نسخة الإنتاج
```

> تثبيت PWA يعمل على HTTPS أو `localhost` فقط.

---

## 2. الربط مع GitHub (3 أوامر)

1. أنشئ مستودعاً جديداً (Public) من <https://github.com/new> باسم `saddam-player-tv`.
2. داخل مجلد المشروع نفّذ:

```bash
git init
git add .
git commit -m "feat: SADDAM PLAYER TV PWA"
git branch -M main
git remote add origin https://github.com/USERNAME/saddam-player-tv.git
git push -u origin main
```

بدّل `USERNAME` باسم حسابك.

---

## 3. الطريقة المختصرة: APK بثلاث خطوات (بدون أي استضافة)

1. افتح صفحة التحميل داخل الموقع: `#/saddam-player`.
2. اضغط **فتح Codespace** ← Terminal ← New Terminal ← الصق **الكود** المنسوخ:
```bash
curl -fsSL "<رابط-موقعك>/downloads/saddam-player-source.zip" -o app.zip
unzip -oq app.zip && rm app.zip
git config user.name "Saddam"
git config user.email "USERNAME@users.noreply.github.com"
git add -A
git commit -m "SADDAM PLAYER TV"
git push -u origin main
```
> الكود موجود كاملاً بزر «نسخ الكود» في صفحة `#/saddam-player` (يُبنى برابط موقعك تلقائياً).
   ينسخ الأمر المشروع كاملاً داخل المستودع ويرفعه إلى `main`.
3. سير العمل `.github/workflows/build-apk.yml` يبدأ **تلقائياً** عند كل push، وبعد 5–10 دقائق
   ينشر إصداراً دائماً باسم `latest-apk` يحتوي `SADDAM-PLAYER-TV.apk`.

رابط التحميل الثابت:
```
https://github.com/USERNAME/saddam-player/releases/latest/download/SADDAM-PLAYER-TV.apk
```

لا تحتاج Netlify ولا أي استضافة مدفوعة — Actions وReleases مجانيان.

## 4. نشر تطبيق الويب المثبَّت على GitHub Pages (اختياري)

بعد دفع الكود:

1. من المستودع: **Settings → Pages**.
2. في **Build and deployment → Source** اختر **GitHub Actions**.
3. شغّل سير العمل **Deploy PWA to GitHub Pages** من تبويب **Actions** (أو ادفع أي تعديل إلى `main`).
4. سيصبح الرابط:
   `https://USERNAME.github.io/saddam-player-tv/`

افتح هذا الرابط في Chrome على الهاتف ← **⋮ → تثبيت التطبيق**، أو استخدم زر «تثبيت التطبيق على جهازي» داخل الموقع.

**كيف يتعامل المشروع مع مسار المستودع؟**
GitHub Pages يخدم المشروع تحت `/<repo>/`، بينما Vite ينتج مسارات مطلقة. لذلك يشغّل النشر
`node scripts/prepare-pages.mjs` الذي يحوّل كل مسار محلي إلى مسار نسبي (`./images/...`)،
ويضيف `.nojekyll` و`404.html`، ويحافظ على نطاق Service Worker تحت المستودع.

---

## 5. بناء ملف APK يدوياً عبر GitHub Actions

سير العمل `.github/workflows/build-apk.yml` يبني حزمة أندرويد فعلية (Capacitor + Android SDK):

1. افتح **Actions → Build Real Android APK → Run workflow → Run workflow**.
2. انتظر 5–10 دقائق حتى تنجح الخطوات.
3. من صفحة التشغيل، حمّل الملف **saddam-player-tv-apk** من قسم **Artifacts**.
4. فك الضغط ستحصل على:
   `SADDAM-PLAYER-TV-debug.apk` — حزمة **موقّعة بمفتاح debug وقابلة للتثبيت** على الهاتف وتلفاز أندرويد.

### تثبيت الحزمة

- **الهاتف:** انقل APK إلى الهاتف ← افتحه ← «السماح بالمصادر غير المعروفة» ← تثبيت.
- **التلفاز:** استخدم تطبيق Downloader لتنزيل الملف من رابط، أو انسخه عبر USB ثم افتحه بمدير الملفات ← تثبيت.
- إن ظهر تحذير Play Protect بسبب توقيع debug: اختر «تثبيت على أي حال».

### الحصول على نسخة موقّعة للنشر (Release-signed)

أنشئ مفتاح توقيع مرة واحدة، وأضف أسراره إلى المستودع:

```bash
keytool -genkeypair -v -keystore release.keystore -alias saddamtv \
  -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 release.keystore > keystore.b64     # على macOS: base64 -i release.keystore -o keystore.b64
```

ثم **Settings → Secrets and variables → Actions → New repository secret** وأضف:

| Secret | القيمة |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | محتوى `keystore.b64` |
| `ANDROID_KEYSTORE_PASSWORD` | كلمة مرور المفتاح |
| `ANDROID_KEY_ALIAS` | `saddamtv` |
| `ANDROID_KEY_PASSWORD` | كلمة مرور المفتاح |

بعدها أنشئ إصداراً:

```bash
git tag v2.4.0
git push origin v2.4.0
```

سيبني السير نسخة موقّعة ويرفقها في **Releases**، ليصبح لديك رابط تحميل APK ثابت.

---

## 6. ما الذي يعمل فعلاً الآن؟

- ✅ تثبيت الموقع كتطبيق PWA على هاتف/تلفاز (بدون متجر).
- ✅ واجهة المشغّل التجريبية وكل تفاعلاتها (قنوات، بحث، رياضة، قائمة، اشتراكات).
- ✅ توليد حزمة APK حقيقية قابلة للتثبيت من GitHub Actions.
- ⚠️ تشغيل بث IPTV فعلي: يحتاج مشغّل HLS (مثل `hls.js`) + بيانات مزوّد صالح.
- ⚠️ نشر التطبيق على Google Play: يحتاج حساب Play Console + مراجعة.

---

## 7. بوابة Saddam Player

الصفحة الثانية بهوية **Saddam Player** متاحة داخل نفس التطبيق على المسار:

```
https://USERNAME.github.io/<repo>/#/saddam-player
```

وهي **مربوطة فعلياً بـ GitHub API** (بدون أي توكن أو كلمة مرور):

1. أدخل اسم مستخدم GitHub واسم المستودع ← يُحفظان محلياً في متصفحك فقط.
2. يفحص الموقع عبر `api.github.com`:
   - وجود المستودع ونجومه وآخر تحديث.
   - تفعيل GitHub Pages.
   - آخر تشغيل لسير العمل `build-apk.yml` ونتيجته.
   - وجود حزمة `.apk` في آخر Release وتحميلها بزر مباشر.
3. تُبنى كل الروابط تلقائياً: المستودع، الموقع، Actions، Releases، Pages، Secrets.

> المستودع يجب أن يكون **Public** ليتمكن الموقع من قراءته دون تسجيل دخول.
> الموقع لا ينشئ مستودعات ولا يشغّل Actions نيابةً عنك — هذا يحتاج تسجيل دخولك إلى GitHub.
> للحصول على نطاق مستقل بالكامل: Settings → Pages → Custom domain.

### كيف أتأكد أن التطبيق على GitHub وقابل للتثبيت؟

| العلامة | أين تجدها |
| --- | --- |
| المستودع موجود ويُقرأ | صفحة GitHub + بوابة Saddam Player تعرض «موجود» |
| سير بناء APK موجود | `.github/workflows/build-apk.yml` داخل المستودع |
| آخر بناء ناجح | Actions ← Build Real Android APK ← علامة ✓ |
| APK منشور للتحميل | Releases ← ملف `.apk` (أو Artifacts في صفحة التشغيل) |
| الموقع منشور | `https://USER.github.io/<repo>/` يعمل بعد تفعيل Pages |

بعدها: حمّل APK ← اسمح بالمصادر غير المعروفة ← تثبيت.

## 8. بنية المشروع

```
.github/workflows/
  deploy-pages.yml      نشر PWA على GitHub Pages
  build-apk.yml         بناء APK حقيقي (debug أو signed release)
capacitor.config.ts     إعداد تطبيق أندرويد (appId: tv.saddamplayer.app)
scripts/prepare-pages.mjs  تحويل المسارات لمسار المستودع
public/                 أيقونات PWA، manifest.webmanifest، sw.js، الصور
src/                    واجهة React (الأقسام، المعاينة، التثبيت، الأسئلة)
```

## الرخصة

© 2026 SADDAM STUDIO — جميع الحقوق محفوظة.
التطبيق مشغّل وسائط فقط ولا يوفّر أي محتوى أو اشتراكات.
