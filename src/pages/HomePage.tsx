import { ProjectCard } from "../components/ProjectCard";
import { LumaProjectCard } from "../components/LumaProjectCard";
import { Language } from "../i118n/translations";
import { translations } from "../i118n/translations";
import { useState } from "react";

const contactEmail = "contact@szymon-michalek.dev";

export function HomePage(prop: { language: Language }) {
  const texts = translations[prop.language];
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
      <section className="py-section">
        <h1 className="text-hero text-heading font-extrabold leading-tight tracking-tight max-w-[800px]">
          {texts.heroTitle}
        </h1>
        <p className="mt-6 text-description max-w-[680px] text-muted leading-relaxed">
          {texts.heroDescription}
        </p>
        <a
          href="/#projekty"
          className="inline-flex mt-8 items-center justify-center min-h-11 px-5 py-3 rounded-button text-on-accent text-sm font-semibold bg-primary hover:bg-primary-hover"
        >
          {texts.viewProjects}
        </a>
      </section>
      <section
        id="projekty"
        className="border-t border-border py-section"
        tabIndex={-1}
      >
        <h2 className="mb-6 text-section text-heading font-bold tracking-tight">
          {texts.projects}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <ProjectCard language={prop.language} />
          <LumaProjectCard language={prop.language} />
        </div>
      </section>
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
