import { type Language, translations } from "../i118n/translations";

export function LumaProjectCard(props: { language: Language }) {
  const texts = translations[props.language];

  return (
    <article className="min-w-0 rounded-card shadow-card border border-border bg-surface p-5 md:p-7">
      <h3 className="text-2xl font-semibold break-words">Luma Studio</h3>
      <p className="mt-3 leading-relaxed text-muted">{texts.lumaDescription}</p>
      <ul
        aria-label={texts.technologiesLabel}
        className="mt-5 flex flex-wrap gap-2 [&>li]:rounded-full [&>li]:border [&>li]:border-border [&>li]:px-3 [&>li]:py-1 [&>li]:text-sm [&>li]:text-muted"
      >
        <li>React</li>
        <li>TypeScript</li>
        <li>Tailwind CSS</li>
        <li>Next.js</li>
        <li>Vitest</li>
        <li>Docker</li>
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="https://luma.szymon-michalek.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-button bg-primary px-5 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-primary-hover"
        >
          {texts.demoLink}
        </a>
        <a
          href="https://github.com/Syntholx/luma-studio"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-button border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          {texts.codeLink}
        </a>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {texts.lumaNote}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {texts.lumaContribution}
      </p>
    </article>
  );
}
