import { PrivacyPage } from "./pages/PrivacyPage";
import { privacy } from "./i118n/privacy";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { Routes, Route, useLocation } from "react-router";
import { TsmProjectPage } from "./pages/TsmProjectPage";
import { LumaProjectPage } from "./pages/LumaProjectPage";
import { AboutPage } from "./pages/AboutPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { useEffect, useState } from "react";
import { type Language, translations } from "./i118n/translations";
import { getProjects } from "./data/projects";

export function App() {
  const location = useLocation();
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem("portfolio-language");
    if (
      savedLanguage === "pl" ||
      savedLanguage === "nl" ||
      savedLanguage === "en"
    ) {
      return savedLanguage;
    }
    const browserLanguage = navigator.language.slice(0, 2).toLowerCase();
    return browserLanguage === "nl" || browserLanguage === "en"
      ? browserLanguage
      : "pl";
  });
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("portfolio-language", language);
  }, [language]);
  useEffect(() => {
    const texts = translations[language];
    const path = location.pathname.replace(/\/$/, "") || "/";
    if (path === "/privacy") {
      document.title = `${privacy[language].title} — Szymon Michałek`;
      document.querySelector('meta[name="description"]')?.setAttribute("content", privacy[language].summary);
      return;
    }
    const isHome = path === "/";
    const isAbout = path === "/o-mnie";
    const project = getProjects(language).find(
      (item) => item.detailsUrl?.replace(/\/$/, "") === path,
    );
    const title = isHome
      ? "Frontend Developer | React, TypeScript & Next.js"
      : isAbout
        ? texts.about
        : (project?.name ?? texts.notFoundTitle);
    document.title = isHome
      ? `Szymon Michałek — ${title}`
      : `${title} — Szymon Michałek`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      isHome
        ? texts.homeMeta
        : isAbout
          ? texts.aboutMeta
          : project?.id === "support-ticket-manager"
            ? texts.projectMeta
            : (project?.description ?? texts.notFoundDescription),
    );
  }, [language, location.pathname]);
  useEffect(() => {
    if (!location.hash) return;

    const frameId = requestAnimationFrame(() => {
      const element = document.getElementById(location.hash.slice(1));
      element?.scrollIntoView();
      element?.focus({
        preventScroll: true,
      });
    });
    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [location.hash]);
  return (
    <div className="flex flex-col min-h-screen">
      <Header language={language} onLanguageChange={setLanguage} />

      <main className="grow px-5 md:px-8 w-full max-w-site mx-auto overflow-x-clip">
        <Routes>
          <Route path="/" element={<HomePage language={language} />} />
          <Route
            path="/projekty/tsm/"
            element={<TsmProjectPage language={language} />}
          />
          <Route path="/o-mnie" element={<AboutPage language={language} />} />
          <Route
            path="/projekty/luma/"
            element={<LumaProjectPage language={language} />}
          />
          <Route path="/privacy" element={<PrivacyPage language={language} />} />
          <Route path="*" element={<NotFoundPage language={language} />} />
        </Routes>
      </main>
      <Footer language={language} />
    </div>
  );
}
