import { ProjectCard } from "../components/ProjectCard";
import { Language } from "../i118n/translations";
import { translations } from "../i118n/translations";
import { useState } from "react";
import { Hero } from "../components/Hero";
import { getProjects } from "../data/projects";
import { TechnologyStrip } from "../components/TechnologyStrip";
import { SkillsSection } from "../components/SkillsSection";

const contactEmail = "contact@szymon-michalek.dev";

export function HomePage(prop: { language: Language }) {
  const texts = translations[prop.language];
  const projects = getProjects(prop.language);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const [isCopying, setIsCopying] = useState(false);

  async function copyEmail() {
    if (isCopying) return;
    setIsCopying(true);
    setCopyStatus("idle");
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    } finally {
      setIsCopying(false);
    }
  }
  return (
    <>
      <Hero language={prop.language} />
      <TechnologyStrip language={prop.language} />

      <section
        id="projekty"
        className="border-t border-border py-section"
        tabIndex={-1}
      >
        <h2 className="mb-6 text-section text-heading font-bold tracking-tight">
          {texts.projects}
        </h2>
        <div className="grid gap-10">
          {projects.map((project, index) => {
            return (
              <ProjectCard
                key={project.id}
                project={project}
                language={prop.language}
                reverse={index % 2 !== 0}
              />
            );
          })}
        </div>
      </section>
      <SkillsSection language={prop.language} />
      <section
        id="kontakt"
        className="border-t border-border py-section"
        tabIndex={-1}
      >
        <h2 className="text-heading tracking-tight text-section font-bold">
          {texts.contact}
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          {texts.contactDescription}
        </p>
        <p className="mt-4 break-words text-lg font-semibold select-all">
          {contactEmail}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex min-h-11 items-center justify-center rounded-button border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface hover:text-primary-hover"
          >
            {texts.emailLink}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            disabled={isCopying}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-button border border-border bg-surface px-5 py-3 text-sm font-semibold text-heading transition-colors hover:border-primary-hover disabled:cursor-wait disabled:opacity-60"
          >
            {texts.copyEmail}
          </button>
        </div>
        <p
          role="status"
          className="mt-3 min-h-5 text-sm leading-relaxed text-muted"
        >
          {copyStatus === "copied"
            ? texts.emailCopied
            : copyStatus === "error"
              ? texts.emailCopyError
              : ""}
        </p>
      </section>
    </>
  );
}
