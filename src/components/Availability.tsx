import { Language, translations } from "../i118n/translations";

export function Availability(props: {
  language: Language;
  className?: string;
}) {
  const texts = translations[props.language];
  return (
      <p className={`flex items-center gap-2 ${props.className ?? ""}`}>
        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-success" />
        {texts.openToWork}
      </p>

  );
}
