import { ThemeToggle } from "./ThemeToggle";
import { type Language, translations } from "../i118n/translations";
export function Header(prop: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const texts = translations[prop.language];
  return (
    <header className="border-b border-border bg-surface">
      <nav
        className="max-w-site mx-auto px-5 md:px-8 py-5 flex flex-col md:flex-row md:justify-between md:items-center gap-4"
        aria-label={texts.navigationLabel}
      >
        <a
          href="/"
          className="inline-flex min-h-11 items-center self-start text-description font-semibold"
        >
          Szymon Michałek
        </a>
        <div className="flex flex-wrap gap-x-5 gap-y-2 [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center [&>a]:transition-colors [&>a:hover]:text-primary">
          <a href="/#projekty" className="text-sm font-semibold">
            {texts.projects}
          </a>
          <a href="/o-mnie" className="text-sm font-semibold">
            {texts.about}
          </a>
          <a href="/#kontakt" className="text-sm font-semibold">
            {texts.contact}
          </a>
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
                aria-pressed={prop.language === language}
                onClick={() => prop.onLanguageChange(language)}
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-border text-sm font-semibold transition-colors hover:bg-surface aria-pressed:bg-primary aria-pressed:text-on-accent"
              >
                {language.toUpperCase()}
              </button>
            ))}
          </div>
          <ThemeToggle language={prop.language} />
        </div>
      </nav>
    </header>
  );
}
