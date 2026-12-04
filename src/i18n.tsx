import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "ar" | "en";

const ar = {
  meta: {
    title: "التقويم الهجري وإمساكية رمضان",
  },
  nav: {
    home: "الرئيسية",
    hijri: "التقويم الهجري",
    imsakiya: "إمساكية رمضان",
    datepicker: "منتقي التاريخ",
    switchLang: "English",
    switchLangLabel: "Switch to English",
    menu: "القائمة",
    skip: "تخطَّ إلى المحتوى",
  },
  common: {
    copy: "نسخ",
    copied: "نُسخ",
    calendar: "التقويم",
    umalqura: "أم القرى",
    civil: "الجدولي المدني",
    tbla: "الجدولي الفلكي",
    gregorian: "ميلادي",
    hijri: "هجري",
    prev: "الشهر السابق",
    next: "الشهر التالي",
    today: "اليوم",
    year: "السنة",
    month: "الشهر",
    day: "اليوم",
  },
  dial: {
    caption: "الشهر الهجري الحالي في تقويم أم القرى. كل نقطة يوم، وشكلها يتبع طور القمر.",
    hint: "مرّر على أي يوم لترى ما يقابله ميلاديًا.",
  },
  home: {
    title: "التقويم الهجري ومواقيت رمضان، داخل تطبيقك وموقعك",
    lead: "مكتبتان مفتوحتا المصدر: التقويم الهجري لتحويل التاريخ في ‎.NET‎ وجافاسكربت، وإمساكية رمضان التي تضيفها إلى أي موقع بسطر واحد.",
    exploreHijri: "شرح التقويم الهجري",
    exploreImsakiya: "شرح الإمساكية",
    hijriTitle: "التقويم الهجري",
    hijriLine: "تحويل بين الهجري والميلادي بنتائج متطابقة في ‎.NET‎ وجافاسكربت، مع تنسيق عربي وإنجليزي.",
    hijriFacts: [
      "تقويم أم القرى من 1318 إلى 1500 هـ، والتقويم الجدولي حتى 9665 هـ",
      "اعتماد الإعلانات الرسمية لبدايات الأشهر",
      "نتائج مختبرة مقابل مراجع مستقلة",
      "منتقي تاريخ هجري جاهز للنماذج وReact",
    ],
    tryIt: "جرّبه الآن",
    imsakiyaTitle: "إمساكية رمضان",
    imsakiyaLine: "سطر واحد في صفحتك يعرض مواقيت الإمساك والإفطار والعدّ التنازلي، بخمسة تصاميم ولـ41 مدينة حول العالم.",
    imsakiyaFacts: [
      "يعمل في أي موقع، وفي ووردبريس وReact",
      "حساب كامل داخل المتصفح بدون أي API",
      "طريقة الحساب الرسمية لكل دولة",
    ],
    liveBar: "هذا هو شريط الإمساكية الحقيقي، يعمل مباشرة في الصفحة:",
    contact: "للتواصل مع المطوّر أو المساهمة",
  },
  hijri: {
    title: "التقويم الهجري",
    lead: "مكتبة لتحويل التاريخ بين الهجري والميلادي، لمطوّري ‎.NET‎ وجافاسكربت. تعمل بدون إنترنت، وبلا اعتماديات، وتعطي النتيجة نفسها في المنصتين لكل تاريخ مدعوم.",
    installTitle: "التثبيت",
    converterTitle: "حوّل أي تاريخ",
    converterLead: "هذه الأداة تستخدم المكتبة نفسها التي ستثبّتها، وليست محاكاة.",
    toHijri: "من ميلادي إلى هجري",
    toGregorian: "من هجري إلى ميلادي",
    gregorianInput: "التاريخ الميلادي",
    result: "النتيجة",
    weekday: "يوم الأسبوع",
    iso: "الصيغة القياسية",
    outOfRange: (min: string, max: string) => `هذا التاريخ خارج نطاق هذا التقويم (${min} إلى ${max}).`,
    notExist: (days: number) => `هذا الشهر فيه ${days} يومًا فقط في هذا التقويم.`,
    monthTitle: "عرض الشهر للتقويمات ومنتقي التاريخ",
    monthLead: "دالة واحدة ترجع الشهر الهجري مرتّبًا في أسابيع، مع ما يقابل كل يوم ميلاديًا. اختر أول يوم في الأسبوع، وتنقّل بين الأشهر.",
    firstDay: "أول يوم في الأسبوع",
    announce: "طبّق إعلانًا رسميًا افتراضيًا لهذا الشهر",
    announceOn: (calc: string, announced: string) => `افتراض: أُعلن أول الشهر يوم ${announced}، والحساب يقول ${calc}. لاحظ كيف تغيّر طول الشهر السابق تلقائيًا.`,
    announceOff: "بدون إعلان: التواريخ كما يحسبها تقويم أم القرى.",
    announceNone: "لا يمكن تحريك بداية هذا الشهر يومًا دون أن يصبح شهر بـ28 أو 31 يومًا، والمكتبة ترفض ذلك.",
    daysInMonth: (n: string) => `${n} يومًا`,
    codeTitle: "الاستخدام في الكود",
    codeLead: "الواجهة نفسها في المنصتين، بأسماء مألوفة لكل لغة.",
    qualityTitle: "كيف تم التحقق منها",
    quality: [
      { k: "1,629", v: "حالة تحويل مشتركة بين المنصتين، كلها من مراجع مستقلة وليست من مخرجات المكتبة" },
      { k: "3,462", v: "حالة اختبار في ‎.NET‎ على الإصدارين 8 و10" },
      { k: "3,429", v: "اختبار في TypeScript باستخدام Vitest" },
      { k: "64,850", v: "يومًا من أم القرى مع التنسيق العربي والإنجليزي، تعطي بصمة متطابقة في المنصتين" },
    ],
    packagesTitle: "الحزم",
    pickerTitle: "منتقي تاريخ هجري جاهز",
    pickerLead: "إذا كنت تحتاج خانة تاريخ هجري في نموذج، فهي جاهزة: حزمة مبنية على هذه المكتبة، تعمل في أي صفحة وفي React.",
    pickerLink: "شرح منتقي التاريخ",
  },
  imsakiya: {
    title: "إمساكية رمضان لموقعك بسطر واحد",
    lead: "ويدجت فخم يعرض مواقيت الإمساك والإفطار والصلاة لشهر رمضان، مع عدّ تنازلي مباشر. تضيفه إلى أي موقع بسطر واحد، ويحسب كل شيء داخل متصفح الزائر.",
    studioTitle: "صمّم إمساكيتك",
    studioLead: "غيّر الخيارات وشاهد النتيجة مباشرة، ثم انسخ الكود.",
    city: "المدينة",
    design: "التصميم",
    layout: "شكل العرض",
    theme: "الوضع",
    language: "اللغة",
    designs: { royal: "ملكي", emerald: "زمردي", desert: "صحراوي", midnight: "ليلي", minimal: "بسيط" },
    layouts: { full: "كامل", compact: "مدمج", bar: "شريط" },
    themes: { light: "فاتح", dark: "داكن", auto: "تلقائي" },
    langs: { ar: "العربية", en: "English" },
    snippetScript: "سطر واحد",
    snippetElement: "Web Component",
    snippetReact: "React",
    loading: "جارٍ تحميل الإمساكية…",
    featuresTitle: "ماذا يقدّم",
    groups: [
      {
        title: "لزوّار موقعك",
        items: [
          "عدّ تنازلي مباشر للإمساك والإفطار، ونسبة ما مضى من الصيام",
          "اختيار المدينة أو تحديد الموقع، ويتذكّره المتصفح",
          "مشاركة صورة جاهزة لواتساب لمواقيت اليوم أو الشهر كاملًا",
          "إضافة تذكير الإمساك والإفطار إلى التقويم",
        ],
      },
      {
        title: "لصاحب الموقع",
        items: [
          "خمسة تصاميم، وثلاثة أشكال عرض، ووضع فاتح وداكن",
          "تنسيقات معزولة داخل Shadow DOM فلا تتعارض مع تصميم موقعك",
          "إضافة ووردبريس مع Block وShortcode وصفحة إعدادات",
          "طباعة جدول الشهر كاملًا",
        ],
      },
      {
        title: "للمطوّر",
        items: [
          "Script tag أو Web Component أو حزمة npm",
          "آمن مع Next.js وSSR، وحوالي 20KB مضغوطًا",
          "دوال بيانات فقط: getTimetable وgetTimes",
          "تعديل الدقائق لكل صلاة، والعصر الحنفي، وتاريخ بداية محلي",
        ],
      },
    ],
    methodsTitle: "طريقة الحساب الرسمية لكل دولة",
    methodsLead: "كل مدينة تستخدم طريقة دولتها تلقائيًا، مع تعديلات الدقائق التي تضيفها بعض الجهات. وتبقى المقارنة مع الجهة المحلية ضرورية.",
    methodCols: ["الطريقة", "الفجر", "العشاء", "التعديلات", "التحقق"],
    platformsTitle: "طرق التركيب",
    platforms: [
      { title: "أي موقع", text: "في ووردبريس استخدم Custom HTML، وفي بلوجر HTML/JavaScript gadget، وفي Wix عنصر Embed Code." },
      { title: "ووردبريس", text: "ابحث عن «إمساكية» في محرر المكوّنات، أو استخدم الكود القصير [imsakiya city=\"amman\"]، والإعدادات من Settings ← Imsakiya." },
      { title: "npm وReact", text: "ثبّت الحزمة، واستدعِ render داخل useEffect. الاستيراد على السيرفر آمن." },
    ],
    seoTitle: "صفحات المدن لمحركات البحث",
    seoText: "أمر واحد يولّد موقعًا ثابتًا فيه صفحة لكل مدينة بالعربية والإنجليزية: إمساكية حيّة، وجدول الشهر كنص، وأسئلة شائعة ببيانات منظّمة، وخريطة موقع.",
    packagesTitle: "الحزم",
  },
  datepicker: {
    title: "منتقي التاريخ الهجري",
    lead: "خانة تاريخ هجري جاهزة لأي نموذج: يكتب المستخدم التاريخ أو يختاره من تقويم أم القرى، ويصل إلى الخادم بالميلادي أو بالهجري. تعمل في أي صفحة بسطر واحد، وفي React.",
    installTitle: "التثبيت",
    installScript: "في أي صفحة",
    heroLabel: "تقويم أم القرى من منتقي التاريخ",
    formTitle: "جرّبه في نموذج حقيقي",
    formLead: "هذا نموذج عادي فيه خانتان من المنتقي. اختر تاريخًا أو اكتبه، ثم اضغط إرسال لترى ما يصل إلى الخادم بالضبط.",
    expiry: "تاريخ انتهاء الهوية",
    expiryHint: "مطلوب، ولا يقبل تاريخًا قبل اليوم",
    birth: "تاريخ الميلاد",
    birthHint: "يُرسل بالهجري",
    submit: "إرسال",
    sentTitle: "ما يصل إلى الخادم",
    sentEmpty: "لم يُرسل النموذج بعد.",
    invalid: "النموذج غير مكتمل: المتصفح أوقف الإرسال وأظهر رسالة الخطأ على الخانة.",
    studioTitle: "خصّصه",
    studioLead: "غيّر الخيارات وشاهد المنتقي يتغيّر، ثم انسخ الكود.",
    language: "اللغة",
    langs: { ar: "العربية", en: "English" },
    theme: "الوضع",
    themes: { light: "فاتح", dark: "داكن" },
    valueFormat: "يُرسل إلى الخادم",
    valueFormats: { gregorian: "ميلادي", hijri: "هجري" },
    firstDay: "أول يوم في الأسبوع",
    gregorianCells: "اليوم الميلادي داخل كل خانة",
    chosen: "القيمة الحالية",
    nothing: "لم يُختر تاريخ",
    codeHtml: "HTML",
    codeReact: "React",
    featuresTitle: "ماذا يقدّم",
    groups: [
      {
        title: "للمستخدم",
        items: [
          "تقويم أم القرى بالعربية، والأسبوع يبدأ بالسبت",
          "اليوم الميلادي المقابل داخل كل خانة",
          "يكتب التاريخ بأي شكل: 24/6/1448 أو ١٤٤٨/٠٦/٢٤",
          "رسالة واضحة إذا كان التاريخ غير موجود أو خارج المسموح",
        ],
      },
      {
        title: "للمطوّر",
        items: [
          "Web Component يعمل في أي صفحة، ومكوّن React",
          "يرسل الميلادي أو الهجري مع النموذج مثل أي input",
          "required وmin وmax وdisabled وإعادة ضبط النموذج",
          "يدعم الإعلانات الرسمية لبدايات الأشهر",
        ],
      },
      {
        title: "للجميع",
        items: [
          "لوحة المفاتيح وقارئ الشاشة حسب معايير WAI-ARIA",
          "يعمل على الجوال ويفتح فوق الخانة إذا ضاقت الشاشة",
          "ألوان قابلة للتغيير لتطابق تصميم موقعك",
          "مختبر في المتصفح الحقيقي وليس بالمحاكاة فقط",
        ],
      },
    ],
    keysTitle: "لوحة المفاتيح",
    keysLead: "كل شيء ممكن بدون فأرة. الأسهم تتبع اتجاه القراءة، ففي العربية السهم الأيسر هو اليوم التالي.",
    keys: [
      { k: "↓", v: "يفتح التقويم من الخانة" },
      { k: "← →", v: "اليوم التالي أو السابق" },
      { k: "↑ ↓", v: "الأسبوع السابق أو التالي" },
      { k: "Home  End", v: "أول الأسبوع أو آخره" },
      { k: "PageUp  PageDown", v: "الشهر الهجري السابق أو التالي، ومع Shift السنة" },
      { k: "Enter", v: "يختار اليوم" },
      { k: "Esc", v: "يغلق التقويم ويرجع إلى الخانة" },
    ],
    packagesTitle: "الحزمة",
  },
  footer: {
    name: "التقويم الهجري والإمساكية",
    line: "مشاريع مفتوحة المصدر برخصة MIT.",
    built: "هذا الموقع نفسه يستخدم المكتبتين.",
  },
};

export type Copy = typeof ar;

const en: Copy = {
  meta: {
    title: "HijriCalendar and Ramadan Imsakiya",
  },
  nav: {
    home: "Home",
    hijri: "HijriCalendar",
    imsakiya: "Imsakiya",
    datepicker: "Date picker",
    switchLang: "العربية",
    switchLangLabel: "التبديل إلى العربية",
    menu: "Menu",
    skip: "Skip to content",
  },
  common: {
    copy: "Copy",
    copied: "Copied",
    calendar: "Calendar",
    umalqura: "Umm al-Qura",
    civil: "Tabular (civil)",
    tbla: "Tabular (astronomical)",
    gregorian: "Gregorian",
    hijri: "Hijri",
    prev: "Previous month",
    next: "Next month",
    today: "Today",
    year: "Year",
    month: "Month",
    day: "Day",
  },
  dial: {
    caption: "The current Hijri month in the Umm al-Qura calendar. Each dot is a day, drawn as the moon's phase.",
    hint: "Hover over a day to see its Gregorian date.",
  },
  home: {
    title: "Hijri dates and Ramadan times, inside your app and website",
    lead: "Two open-source libraries: HijriCalendar for date conversion in .NET and JavaScript, and Imsakiya, a Ramadan timetable you add to any website with one line.",
    exploreHijri: "Explore HijriCalendar",
    exploreImsakiya: "Explore Imsakiya",
    hijriTitle: "التقويم الهجري",
    hijriLine: "Hijri ↔ Gregorian conversion with identical results in .NET and JavaScript, plus Arabic and English formatting.",
    hijriFacts: [
      "Umm al-Qura from 1318 to 1500 AH, tabular calendars up to 9665 AH",
      "Officially announced month starts take precedence",
      "Tested against independent reference data",
      "A ready-made Hijri date picker for forms and React",
    ],
    tryIt: "Try it now",
    imsakiyaTitle: "Ramadan Imsakiya",
    imsakiyaLine: "One line on your page shows Imsak and Iftar times with a live countdown, in five designs and for 41 cities worldwide.",
    imsakiyaFacts: [
      "Works on any site, in WordPress and in React",
      "Calculated entirely in the browser, no API",
      "Each country's official calculation method",
    ],
    liveBar: "This is the real Imsakiya bar, running live on this page:",
    contact: "To contact the developer or contribute",
  },
  hijri: {
    title: "HijriCalendar",
    lead: "A Hijri ↔ Gregorian date library for .NET and JavaScript developers. It works offline, has no dependencies, and returns the same answer on both platforms for every supported date.",
    installTitle: "Install",
    converterTitle: "Convert any date",
    converterLead: "This tool runs the same library you install. It is not a mock-up.",
    toHijri: "Gregorian to Hijri",
    toGregorian: "Hijri to Gregorian",
    gregorianInput: "Gregorian date",
    result: "Result",
    weekday: "Day of week",
    iso: "Standard form",
    outOfRange: (min: string, max: string) => `This date is outside this calendar's range (${min} to ${max}).`,
    notExist: (days: number) => `This month has only ${days} days in this calendar.`,
    monthTitle: "Month views for calendars and date pickers",
    monthLead: "One call returns a Hijri month laid out in weeks, with the Gregorian date of every day. Choose the first day of the week and move between months.",
    firstDay: "First day of the week",
    announce: "Apply a hypothetical official announcement to this month",
    announceOn: (calc: string, announced: string) => `Hypothetical: the month was announced to start on ${announced}; the calculation says ${calc}. Notice that the previous month's length changed automatically.`,
    announceOff: "No announcement: dates as calculated by the Umm al-Qura calendar.",
    announceNone: "This month's start cannot move by one day without creating a 28- or 31-day month, and the library rejects that.",
    daysInMonth: (n: string) => `${n} days`,
    codeTitle: "Using it in code",
    codeLead: "The same concepts on both platforms, with names that feel native to each language.",
    qualityTitle: "How it was verified",
    quality: [
      { k: "1,629", v: "shared conversion cases, all taken from independent references rather than the library's own output" },
      { k: "3,462", v: "test cases in .NET, on .NET 8 and .NET 10" },
      { k: "3,429", v: "TypeScript tests with Vitest" },
      { k: "64,850", v: "Umm al-Qura days, with Arabic and English formatting, produce an identical digest on both platforms" },
    ],
    packagesTitle: "Packages",
    pickerTitle: "A ready-made Hijri date picker",
    pickerLead: "If you need a Hijri date field in a form, it is ready: a package built on this library that works in any page and in React.",
    pickerLink: "Explore the date picker",
  },
  imsakiya: {
    title: "A Ramadan timetable for your website, in one line",
    lead: "An elegant widget showing Imsak, Iftar and prayer times for Ramadan, with a live countdown. Add it to any website with one line; everything is calculated in the visitor's browser.",
    studioTitle: "Design your Imsakiya",
    studioLead: "Change the options, watch the result live, then copy the code.",
    city: "City",
    design: "Design",
    layout: "Layout",
    theme: "Theme",
    language: "Language",
    designs: { royal: "Royal", emerald: "Emerald", desert: "Desert", midnight: "Midnight", minimal: "Minimal" },
    layouts: { full: "Full", compact: "Compact", bar: "Bar" },
    themes: { light: "Light", dark: "Dark", auto: "Auto" },
    langs: { ar: "العربية", en: "English" },
    snippetScript: "One line",
    snippetElement: "Web Component",
    snippetReact: "React",
    loading: "Loading the Imsakiya…",
    featuresTitle: "What it does",
    groups: [
      {
        title: "For your visitors",
        items: [
          "Live countdown to Imsak and Iftar, and how much of the fast has passed",
          "City picker or current location, remembered by the browser",
          "Share a WhatsApp-ready image of today's times or the whole month",
          "Add Imsak and Iftar reminders to their calendar",
        ],
      },
      {
        title: "For the site owner",
        items: [
          "Five designs, three layouts, light and dark modes",
          "Styles isolated in Shadow DOM, so they never clash with your theme",
          "WordPress plugin with a block, a shortcode and a settings page",
          "Print the full month timetable",
        ],
      },
      {
        title: "For developers",
        items: [
          "Script tag, Web Component or npm package",
          "Safe with Next.js and SSR, about 20 KB gzipped",
          "Data-only functions: getTimetable and getTimes",
          "Per-prayer minute adjustments, Hanafi Asr and a local start date",
        ],
      },
    ],
    methodsTitle: "Each country's official calculation method",
    methodsLead: "Each city uses its country's method automatically, including the minute adjustments some authorities add. Comparing with your local authority is still essential.",
    methodCols: ["Method", "Fajr", "Isha", "Adjustments", "Checked against"],
    platformsTitle: "Ways to install",
    platforms: [
      { title: "Any website", text: "In WordPress use a Custom HTML block, in Blogger the HTML/JavaScript gadget, in Wix the Embed Code element." },
      { title: "WordPress", text: "Search for “Ramadan” in the block inserter, or use the shortcode [imsakiya city=\"amman\"]. Defaults live under Settings → Imsakiya." },
      { title: "npm and React", text: "Install the package and call render inside useEffect. Importing on the server is safe." },
    ],
    seoTitle: "City pages for search engines",
    seoText: "One command generates a static site with a page per city in Arabic and English: a live widget, the month table as plain HTML, an FAQ with structured data, and a sitemap.",
    packagesTitle: "Packages",
  },
  datepicker: {
    title: "Hijri date picker",
    lead: "A ready-made Hijri date field for any form: people type the date or pick it from the Umm al-Qura calendar, and your server receives it as a Gregorian or Hijri date. One line in any page, or a React component.",
    installTitle: "Install",
    installScript: "In any page",
    heroLabel: "Umm al-Qura calendar from the date picker",
    formTitle: "Try it in a real form",
    formLead: "This is an ordinary form with two picker fields. Choose or type a date, then press Send to see exactly what reaches the server.",
    expiry: "ID expiry date",
    expiryHint: "Required, and not before today",
    birth: "Date of birth",
    birthHint: "Sent as a Hijri date",
    submit: "Send",
    sentTitle: "What the server receives",
    sentEmpty: "The form has not been sent yet.",
    invalid: "The form is incomplete: the browser stopped it and showed the message on the field.",
    studioTitle: "Customize it",
    studioLead: "Change the options, watch the picker follow, then copy the code.",
    language: "Language",
    langs: { ar: "العربية", en: "English" },
    theme: "Theme",
    themes: { light: "Light", dark: "Dark" },
    valueFormat: "Sent to the server",
    valueFormats: { gregorian: "Gregorian", hijri: "Hijri" },
    firstDay: "First day of the week",
    gregorianCells: "Gregorian day in each cell",
    chosen: "Current value",
    nothing: "No date chosen",
    codeHtml: "HTML",
    codeReact: "React",
    featuresTitle: "What it offers",
    groups: [
      {
        title: "For people",
        items: [
          "The Umm al-Qura calendar, in Arabic or English",
          "The matching Gregorian day in every cell",
          "Type the date any way: 24/6/1448 or ١٤٤٨/٠٦/٢٤",
          "A clear message when a date does not exist or is not allowed",
        ],
      },
      {
        title: "For developers",
        items: [
          "A Web Component for any page, and a React component",
          "Sends the Gregorian or Hijri date with the form, like any input",
          "required, min, max, disabled and form reset",
          "Supports officially announced month starts",
        ],
      },
      {
        title: "For everyone",
        items: [
          "Keyboard and screen-reader support following WAI-ARIA",
          "Works on phones and opens above the field when space is short",
          "Colors you can change to match your site",
          "Tested in a real browser, not only in a simulation",
        ],
      },
    ],
    keysTitle: "Keyboard",
    keysLead: "Everything works without a mouse. Arrows follow the reading direction, so in Arabic the left arrow is the next day.",
    keys: [
      { k: "↓", v: "Opens the calendar from the field" },
      { k: "← →", v: "Previous or next day" },
      { k: "↑ ↓", v: "Previous or next week" },
      { k: "Home  End", v: "Start or end of the week" },
      { k: "PageUp  PageDown", v: "Previous or next Hijri month, with Shift the year" },
      { k: "Enter", v: "Chooses the day" },
      { k: "Esc", v: "Closes the calendar and returns to the field" },
    ],
    packagesTitle: "Package",
  },
  footer: {
    name: "Hijri Calendar and Imsakiya",
    line: "Open-source projects under the MIT license.",
    built: "This website itself uses both libraries.",
  },
};

interface LangContextValue {
  lang: Lang;
  t: Copy;
  dir: "rtl" | "ltr";
  setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextValue | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("pfp-lang");
    if (saved === "ar" || saved === "en") return saved;
  } catch {
  }
  return "ar";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      t: lang === "ar" ? ar : en,
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang: (next) => {
        setLangState(next);
        try {
          localStorage.setItem("pfp-lang", next);
        } catch {
        }
      },
    }),
    [lang],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = value.dir;
    document.title = value.t.meta.title;
  }, [lang, value]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n(): LangContextValue {
  const value = useContext(LangContext);
  if (!value) throw new Error("useI18n must be used inside LangProvider");
  return value;
}
