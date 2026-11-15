import { type Language, translations } from "../i118n/translations";

export function LumaProjectCard(props: { language: Language }) {
  const texts = translations[props.language];

  return (
    <article className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-7">
      <h3 className="text-2xl font-semibold break-words">Luma Studio</h3>
      <p className="mt-3 leading-relaxed text-[var(--text-muted)]">
        {texts.lumaDescription}
      </p>
      <ul
        aria-label={texts.technologiesLabel}
        className="mt-5 flex flex-wrap gap-2 [&>li]:rounded-full [&>li]:border [&>li]:border-[var(--border)] [&>li]:px-3 [&>li]:py-1 [&>li]:text-sm [&>li]:text-[var(--text-muted)]"
      >
        <li>React</li>
        <li>TypeScript</li>
        <li>Tailwind CSS</li>
        <li>ASP.NET Core</li>
        <li>Vitest</li>
        <li>Docker</li>
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="https://luma.szymon-michalek.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          {texts.demoLink}
        </a>
        <a
          href="https://github.com/Syntholx/luma-studio"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
        >
          {texts.codeLink}
        </a>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
        {texts.lumaNote}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
        {texts.lumaContribution}
      </p>
    </article>
  );
}
