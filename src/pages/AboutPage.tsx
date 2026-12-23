import { type Language, translations } from "../i118n/translations";

export function AboutPage(props: { language: Language }) {
  const texts = translations[props.language];
  return (
    <section className="py-6 md:py-10">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
        {texts.about}
      </p>
      <h1 className="mt-4 max-w-[800px] border-l-4 border-primary pl-5 text-page text-heading font-bold leading-tight tracking-tight">
        {texts.aboutTitle}
      </h1>
      <p className="mt-6 max-w-[680px] text-description leading-relaxed text-muted">
        {texts.aboutIntro}
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <section className="min-w-0 rounded-card shadow-card bg-surface p-6 md:p-8">
          <h2 className="text-xl font-semibold">{texts.buildTitle}</h2>
          <p className="mt-3 leading-relaxed text-muted">
            {texts.buildDescription}
          </p>
          <ul aria-label={texts.areasLabel} className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-muted">
            {texts.areas.map((area) => <li key={area}>{area}</li>)}
          </ul>
        </section>

        <section className="min-w-0 rounded-card shadow-card bg-surface p-6 md:p-8">
          <h2 className="text-xl font-semibold">{texts.workTitle}</h2>
          <p className="mt-3 leading-relaxed text-muted">
            {texts.workDescription}
          </p>
        </section>
      </div>
      <a
        href="/#projekty"
        className="mt-8 inline-flex min-h-11 items-center justify-center rounded-button bg-primary px-5 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-primary-hover"
      >
        {texts.viewProjects}
      </a>
    </section>
  );
}
