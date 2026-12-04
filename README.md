# ProjectsForProjects

موقع React يشرح مكتبتين مفتوحتي المصدر:

- **HijriCalendar**: تحويل التاريخ بين الهجري والميلادي في ‎.NET‎ وجافاسكربت (`HijriCalendar` على NuGet و`@hijricalendar/core` على npm).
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

مجلد `dist/` بعد البناء موقع ثابت بالكامل (التنقل بـ `#/`)، فيمكن رفعه كما هو إلى GitHub Pages أو Netlify أو Vercel أو أي استضافة ملفات، وفي أي مسار فرعي.

## الاعتماد على المكتبتين

حاليًا يقرأ الموقع المكتبتين من المجلدات المجاورة على جهازك، لأن الإصدار 1.1.0 لم يُنشر بعد:

```json
"@hijricalendar/core": "file:../Hijri/artifacts/npm/hijricalendar-core-1.1.0.tgz",
"imsakiya": "file:../imsakiya"
```

لذلك يجب أن تبقى المجلدات `Hijri` و`imsakiya` و`ProjectsForProjects` بجانب بعضها على سطح المكتب. وإذا أعدت بناء حزمة Hijri فشغّل `npm install` مرة أخرى هنا.

بعد نشر الإصدار 1.1.0 من المكتبتين على npm، استبدل المصدرين المحليين بالمنشورين:

```bash
npm install @hijricalendar/core@^1.1.0 imsakiya@^1.1.0
```

## البنية

```
src/
  main.tsx, App.tsx      نقطة البدء والتوجيه
  i18n.tsx               كل نصوص الموقع بالعربية والإنجليزية
  router.ts              التوجيه بالـ hash: ‎#/‎ و‎#/hijri‎ و‎#/imsakiya‎
  components/            الرأس والتذييل والإسطرلاب وكتل الكود والتبويبات
  hijri/                 المحوّل وعرض الشهر
  imsakiya/              استوديو الإمساكية وجدول طرق الحساب
  pages/                 الصفحات الثلاث
  styles/global.css      نظام التصميم كاملًا
```

لتعديل أي نص، عدّل `src/i18n.tsx` فقط: النسخة الإنجليزية مقيّدة بنوع النسخة العربية، فلا يمكن نسيان ترجمة.

---

# ProjectsForProjects (English)

A React site that explains two open-source libraries: **HijriCalendar** (Hijri/Gregorian conversion for .NET and JavaScript) and **imsakiya** (a Ramadan timetable you add to any website with one line). Arabic and right-to-left by default, with an English version from the language button. Every demo runs the real libraries in the browser.

```bash
npm install
npm run dev
npm run build      # type-check, then build a static site into dist/
```

The libraries are currently installed from the sibling `Hijri` and `imsakiya` folders because 1.1.0 is not on npm yet. Once it is, run `npm install @hijricalendar/core@^1.1.0 imsakiya@^1.1.0`.

Built with Vite, React 19 and TypeScript. Fonts are bundled with Fontsource (Reem Kufi, IBM Plex Sans Arabic, IBM Plex Mono), so the site makes no requests to external font services.

للتواصل مع المطوّر أو المساهمة: [ahmadnedal.me](https://ahmadnedal.me)
