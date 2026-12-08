import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { todayIso, upcomingOccasions, type Occasion } from "./occasions";

const AR_MONTHS = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
const EN_MONTHS = ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qadah", "Dhu al-Hijjah"];

export function Upcoming({ limit = 5 }: { limit?: number }) {
  const { t, lang } = useI18n();
  const g = t.globaldhikr;
  const [list, setList] = useState<Occasion[] | null>(null);

  useEffect(() => {
    setList(upcomingOccasions(todayIso(), limit));
  }, [limit]);

  const dateFmt = new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const hijri = (o: Occasion) =>
    lang === "ar"
      ? `${o.hijri.day} ${AR_MONTHS[o.hijri.month - 1]} ${o.hijri.year} هـ`
      : `${o.hijri.day} ${EN_MONTHS[o.hijri.month - 1]} ${o.hijri.year} AH`;

  return (
    <ol className="gd-upcoming" aria-busy={list === null}>
      {(list ?? []).map((o) => (
        <li key={`${o.key}-${o.hijri.year}`}>
          <div>
            <b>{o.name[lang]}</b>
            <small>{hijri(o)} · {dateFmt.format(new Date(`${o.start}T00:00:00Z`))}</small>
          </div>
          <span className={o.ongoing ? "is-now" : undefined}>{o.ongoing ? g.now : o.daysLeft === 0 ? g.today : g.days(o.daysLeft)}</span>
        </li>
      ))}
    </ol>
  );
}
