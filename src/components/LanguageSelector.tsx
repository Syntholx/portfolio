import { type Language, translations } from "../i118n/translations";

export function LanguageSelector(props: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const texts = translations[props.language];

  return (
    <div
      role="group"
      aria-label={texts.languageLabel}
      className="flex items-center gap-1"
    >
      {(["pl", "nl", "en"] as const).map((language) => (
        <button
          key={language}
          type="button"
          lang={language}
          aria-label={
            language === "pl"
              ? "Polski"
              : language === "nl"
                ? "Nederlands"
                : "English"
          }
          aria-pressed={props.language === language}
          onClick={() => props.onLanguageChange(language)}
          className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-border text-sm font-semibold transition-colors hover:bg-surface aria-pressed:bg-primary aria-pressed:text-on-accent"
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
