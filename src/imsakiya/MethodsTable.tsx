import { useI18n } from "../i18n";

const ROWS = [
  { ar: "أم القرى (السعودية)", en: "Umm al-Qura (Saudi Arabia)", fajr: "18.5°", isha: { ar: "90 دقيقة (120 في رمضان)", en: "90 min (120 in Ramadan)" }, adj: { ar: "المغرب +1", en: "Maghrib +1" }, check: { ar: "مواقيت أم القرى المنشورة: الكل بفارق دقيقة أو أقل", en: "Published Umm al-Qura times: all within 1 minute" }, strong: true },
  { ar: "الهيئة المصرية", en: "Egyptian Authority", fajr: "19.5°", isha: { ar: "17.5°", en: "17.5°" }, adj: { ar: "إمساك قبل الفجر بـ20 دقيقة", en: "Imsak 20 min before Fajr" }, check: { ar: "رمضان 2026 في القاهرة: مطابقة تامة", en: "Cairo Ramadan 2026: exact match" }, strong: true },
  { ar: "الأوقاف الإماراتية", en: "UAE Awqaf", fajr: "18.2°", isha: { ar: "18.2°", en: "18.2°" }, adj: { ar: "الشروق −3، الظهر +3، العصر +1، المغرب +3", en: "Sunrise −3, Dhuhr +3, Asr +1, Maghrib +3" }, check: { ar: "جدول رمضان 2026: 27 من 28 مطابقة تامة", en: "UAE Ramadan 2026 table: 27 of 28 exact" }, strong: true },
  { ar: "الأوقاف الأردنية", en: "Jordan Awqaf", fajr: "18°", isha: { ar: "18°", en: "18°" }, adj: { ar: "المغرب +5", en: "Maghrib +5" }, check: { ar: "تعريف الطريقة فقط", en: "Method definition only" } },
  { ar: "الأوقاف الكويتية", en: "Kuwait Awqaf", fajr: "18°", isha: { ar: "17.5°", en: "17.5°" }, adj: { ar: "", en: "" }, check: { ar: "تعريف الطريقة فقط", en: "Method definition only" } },
  { ar: "الأوقاف القطرية", en: "Qatar Awqaf", fajr: "18°", isha: { ar: "90 دقيقة", en: "90 min" }, adj: { ar: "", en: "" }, check: { ar: "تعريف الطريقة فقط", en: "Method definition only" } },
  { ar: "الأوقاف المغربية", en: "Morocco Habous", fajr: "19°", isha: { ar: "17°", en: "17°" }, adj: { ar: "", en: "" }, check: { ar: "تعريف الطريقة فقط", en: "Method definition only" } },
  { ar: "الديانة التركية", en: "Diyanet (Turkey)", fajr: "18°", isha: { ar: "17°", en: "17°" }, adj: { ar: "الشروق −7، الظهر +5، العصر +4، المغرب +7", en: "Sunrise −7, Dhuhr +5, Asr +4, Maghrib +7" }, check: { ar: "تعريف الطريقة فقط", en: "Method definition only" } },
];

export function MethodsTable() {
  const { t, lang } = useI18n();
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={t.imsakiya.methodsTitle}>
      <table className="methods">
        <thead>
          <tr>
            {t.imsakiya.methodCols.map((c) => (
              <th key={c} scope="col">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.en} className={r.strong ? "is-verified" : undefined}>
              <th scope="row">{r[lang]}</th>
              <td dir="ltr">{r.fajr}</td>
              <td>{r.isha[lang]}</td>
              <td>{r.adj[lang] || "–"}</td>
              <td>{r.check[lang]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
