import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { type Language, translations } from "../i118n/translations";
import { NavigationLinks } from "./NavigationLinks";

export function Header(props: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const texts = translations[props.language];
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="border-b border-border bg-surface">
      <nav
        className="max-w-site mx-auto px-5 md:px-8"
        aria-label={texts.navigationLabel}
      >
        <div className="flex items-center justify-between gap-4 py-5">
          <a
            href="/"
            aria-label={texts.backHome}
            className="inline-flex min-h-11 items-center font-black tracking-tight text-3xl text-heading"
          >
            SM<span className="text-primary">.</span>
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? texts.closeMenu : texts.openMenu}
            className="flex items-center justify-center min-h-11 min-w-11 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={24} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
          <div className="hidden md:flex flex-wrap items-center gap-x-5 gap-y-2">
            <NavigationLinks
              language={props.language}
              onLanguageChange={props.onLanguageChange}
            />
          </div>
        </div>
        <div
          inert={!menuOpen}
          className={`grid md:hidden transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none ${
            menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`flex flex-col items-start gap-2 pb-5 transition duration-200 ease-in-out motion-reduce:transition-none ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
            >
              <NavigationLinks
                language={props.language}
                onLanguageChange={props.onLanguageChange}
                onCloseMenu={() => setMenuOpen(false)}
              />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
