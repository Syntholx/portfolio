import { technologies } from "../data/technologies";
import { type Language, translations } from "../i118n/translations";

export function TechnologyStrip(props: { language: Language }) {
  const texts = translations[props.language];
  return (
    <ul
      aria-label={texts.technologyStripLabel}
      className="grid grid-cols-2 md:grid-cols-4 border-border border-t gap-y-6 py-8"
    >
      {technologies.map((technology) => {
        const Icon = technology.icon;
        return (
          <li
            key={technology.name}
            className="flex items-center gap-2  text-muted hover:text-primary justify-center transition-colors duration-300 font-semibold"
          >
            <Icon size={28} aria-hidden="true" />
            {technology.name}
          </li>
        );
      })}
    </ul>
  );
}
