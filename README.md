# ProjectsForProjects

موقع React يشرح مكتبتين مفتوحتي المصدر:

- **HijriCalendar**: تحويل التاريخ بين الهجري والميلادي في ‎.NET‎ وجافاسكربت (`HijriCalendar` على NuGet و`@hijricalendar/core` على npm).
- **منتقي التاريخ الهجري** (`@hijricalendar/datepicker`): خانة تاريخ هجري جاهزة للنماذج وReact، من نفس مشروع HijriCalendar.
- **إمساكية رمضان (imsakiya)**: إمساكية تُضاف إلى أي موقع بسطر واحد.

الموقع عربي من اليمين لليسار افتراضيًا، مع نسخة إنجليزية من زر اللغة في الأعلى. كل الأمثلة فيه حيّة: المحوّل وعرض الشهر والإمساكية تعمل بالمكتبتين الحقيقيتين داخل المتصفح.

## التشغيل

يحتاج Node.js 20.19 أو أحدث.

```bash
npm install
npm run dev        # خادم التطوير على http://localhost:5173
npm run build      # فحص الأنواع ثم البناء إلى dist/
npm run preview    # معاينة نسخة البناء
```

البناء يولّد موقعًا ثابتًا في `dist/`: كل صفحة لها رابط حقيقي وملف HTML جاهز بمحتواه، حتى تقرأه محركات البحث بدون JavaScript:

| الصفحة | العربية | English |
|---|---|---|
| الرئيسية | `/` | `/en/` |
| التقويم الهجري | `/hijri/` | `/en/hijri/` |
| منتقي التاريخ | `/datepicker/` | `/en/datepicker/` |
| إمساكية رمضان | `/imsakiya/` | `/en/imsakiya/` |
| المسبحة العالمية | `/globaldhikr/` | `/en/globaldhikr/` |
| سحابة | `/sahaba/` | `/en/sahaba/` |

ومعها `sitemap.xml` و`robots.txt` و`404.html`. الروابط القديمة بالشكل `#/hijri` تتحوّل تلقائيًا إلى الجديدة.

## الاعتماد على الحزم

المشروع يحمل نسخًا من الحزم الثلاث داخل مجلد `vendor/`، فيُبنى في أي مكان (مثل Cloudflare) بدون الحاجة لمجلدي `Hijri` و`imsakiya`:

```json
"@hijricalendar/core": "file:vendor/hijricalendar-core-1.1.0.tgz",
"@hijricalendar/datepicker": "file:vendor/hijricalendar-datepicker-1.0.0.tgz",
"imsakiya": "file:vendor/imsakiya-1.1.0.tgz"
```

بعد نشر هذه الإصدارات على npm، استبدلها بالمنشورة واحذف مجلد `vendor/`:

```bash
npm install @hijricalendar/core@^1.1.0 @hijricalendar/datepicker@^1.0.0 imsakiya@^1.1.0
```

## محركات البحث (Google Search Console)

- أضف الموقع في Search Console كـ Domain property لـ `hijri-imsakiya.ahmadnedal.me` (التحقق بسجل TXT في Cloudflare DNS)، أو كـ URL prefix.
- أرسل خريطة الموقع: `https://hijri-imsakiya.ahmadnedal.me/sitemap.xml`.
- إذا تغيّر النطاق، عدّل `SITE_URL` في `src/router.ts` وسطر Sitemap في `public/robots.txt`.

## النشر على Cloudflare

ملف `wrangler.jsonc` يرفع مجلد `dist/` كموقع ثابت. في إعدادات المشروع على Cloudflare:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`

## البنية

```
src/
  main.tsx, App.tsx      نقطة البدء والتوجيه
  i18n.tsx               كل نصوص الموقع بالعربية والإنجليزية
  router.ts              روابط الصفحات واللغة، وعنوان الموقع SITE_URL
  seo.ts                 العنوان والوصف وcanonical وhreflang وOpen Graph وJSON-LD وsitemap لكل صفحة
  entry-server.tsx       توليد HTML الصفحات أثناء البناء (scripts/prerender.mjs)
  components/            الرأس والتذييل والإسطرلاب وكتل الكود والتبويبات
  hijri/                 المحوّل وعرض الشهر
  datepicker/            نموذج تجريبي واستوديو منتقي التاريخ
  imsakiya/              استوديو الإمساكية وجدول طرق الحساب
  globaldhikr/           المناسبات القادمة، وتحميل بوصلة القبلة وحاسبة الزكاة من موقع المسبحة العالمية
  sahaba/                روابط صفحات منصة سحابة (aws.ahmadnedal.me)
  pages/                 الصفحات الثلاث
  styles/global.css      نظام التصميم كاملًا
```

لتعديل أي نص، عدّل `src/i18n.tsx` فقط: النسخة الإنجليزية مقيّدة بنوع النسخة العربية، فلا يمكن نسيان ترجمة.

---

# ProjectsForProjects (English)

A React site that explains two open-source libraries: **HijriCalendar** (Hijri/Gregorian conversion for .NET and JavaScript) and **imsakiya** (a Ramadan timetable you add to any website with one line). Arabic and right-to-left by default, with an English version from the language button. Every demo runs the real libraries in the browser. It also presents **Global Dhikr** at `/globaldhikr/`: its upcoming Islamic occasions are worked out locally with HijriCalendar, and the Qibla and zakat demos load the real widgets from globaldhikr.ahmadnedal.me. **Sahaba**, an Arabic platform for learning AWS and designing cloud architecture, is presented at `/sahaba/`.

```bash
npm install
npm run dev
npm run build      # type-check, then build a static site into dist/
```

The packages are installed from copies in `vendor/` because these versions are not on npm yet, so the site builds anywhere (Cloudflare included). Once they are published, run `npm install @hijricalendar/core@^1.1.0 @hijricalendar/datepicker@^1.0.0 imsakiya@^1.1.0` and delete `vendor/`. `wrangler.jsonc` deploys `dist/` to Cloudflare Workers (build: `npm run build`, deploy: `npx wrangler deploy`).

Built with Vite, React 19 and TypeScript. Fonts are bundled with Fontsource (Reem Kufi, IBM Plex Sans Arabic, IBM Plex Mono), so the site makes no requests to external font services.

للتواصل مع المطوّر أو المساهمة: [ahmadnedal.me](https://ahmadnedal.me)
