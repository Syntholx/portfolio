import { type Language, translations } from "../i118n/translations";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";

type NavigationLinksProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  onCloseMenu?: () => void;
};

const linkClass = "inline-flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-primary";

export function NavigationLinks(props: NavigationLinksProps) {
  const texts = translations[props.language];

  return (
    <>
      <a href="/#projekty" className={linkClass} onClick={props.onCloseMenu}>
        {texts.projects}
      </a>
      <a href="/o-mnie" className={linkClass} onClick={props.onCloseMenu}>
        {texts.about}
      </a>
      <a href="/#kontakt" className={linkClass} onClick={props.onCloseMenu}>
        {texts.contact}
      </a>
      <LanguageSelector
        language={props.language}
        onLanguageChange={props.onLanguageChange}
      />
      <ThemeToggle language={props.language} />
    </>
  );
}
