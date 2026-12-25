import { type Language, translations } from "../i118n/translations";

export function NotFoundPage(props: { language: Language }) {
  const texts = translations[props.language];
  return (
    <section className="py-section">
      <h1 className="text-page text-heading font-bold leading-tight tracking-tight">{texts.notFoundTitle}</h1>
      <p className="mt-4 text-description leading-relaxed text-muted">{texts.notFoundDescription}</p>
      <a href="/" className="mt-6 inline-flex min-h-11 items-center rounded-button bg-primary px-5 py-3 text-sm font-semibold text-on-accent transition-colors hover:bg-primary-hover">{texts.backHome}</a>
    </section>
  );
}
