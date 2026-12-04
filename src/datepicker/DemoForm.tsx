import { HijriDatePicker } from "@hijricalendar/datepicker/react";
import { useState, type FormEvent } from "react";
import { useI18n } from "../i18n";
import { todayLocal } from "../util";

export function DemoForm() {
  const { t, lang } = useI18n();
  const [sent, setSent] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const today = todayLocal().toString();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setSent(JSON.stringify(Object.fromEntries(new FormData(form)), null, 2));
  };

  return (
    <div className="demo-form">
      <form className="demo-form__form" noValidate onSubmit={onSubmit}>
        <label className="picker-field">
          <span className="picker-field__label">{t.datepicker.expiry}</span>
          <span className="picker-field__hint">{t.datepicker.expiryHint}</span>
          <HijriDatePicker key={`expiry-${lang}`} className="site-picker" name="expiry" lang={lang} theme="dark" required min={today} />
        </label>
        <label className="picker-field">
          <span className="picker-field__label">{t.datepicker.birth}</span>
          <span className="picker-field__hint">{t.datepicker.birthHint}</span>
          <HijriDatePicker key={`birth-${lang}`} className="site-picker" name="birth" lang={lang} theme="dark" valueFormat="hijri" max={today} />
        </label>
        <button className="btn btn--brass demo-form__submit" type="submit">{t.datepicker.submit}</button>
      </form>
      <div className="demo-form__out" aria-live="polite">
        <h3 className="demo-form__title">{t.datepicker.sentTitle}</h3>
        {invalid ? <p className="demo-form__invalid">{t.datepicker.invalid}</p> : null}
        {sent ? <pre dir="ltr" className="demo-form__json">{sent}</pre> : <p className="demo-form__empty">{t.datepicker.sentEmpty}</p>}
      </div>
    </div>
  );
}
