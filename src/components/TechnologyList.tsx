import { Language, translations } from "../i118n/translations";

export function TechnologyList(prop: {
  technologies: string[];
  language: Language;
}) {
  const texts = translations[prop.language];
  return (
    <ul
      aria-label={texts.technologiesLabel}
      className="mt-5 flex flex-wrap gap-2 [&>li]:rounded-full [&>li]:border [&>li]:border-border [&>li]:px-3 [&>li]:py-1 [&>li]:text-sm [&>li]:text-muted"
    >
      {prop.technologies.map((technology) => {
        return <li key={technology}>{technology}</li>;
      })}
    </ul>
  );
}
