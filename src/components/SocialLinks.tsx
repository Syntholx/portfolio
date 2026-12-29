import { getSocialLinks } from "../data/socialLink";
import { type Language, translations } from "../i118n/translations";

export function SocialLinks(props: {
  language: Language;
  className?: string;
  showCV?: boolean;
}) {
  const texts = translations[props.language];
  const links = getSocialLinks(props.language);
  const showCV = props.showCV ?? true;
  const filteredLinks = links.filter((link) => {
    return showCV || !link.download;
  });
  return (
    <ul
      className={`flex flex-wrap gap-4 ${props.className ?? ""}`}
      aria-label={texts.socialLinksLabel}
    >
      {filteredLinks.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.name}>
            <a
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary transition-colors duration-300 min-h-11"
              href={link.href}
              download={link.download}
              target={link.download ? undefined : "_blank"}
              rel={link.download ? undefined : "noopener noreferrer"}
            >
              <Icon size={20} aria-hidden="true" /> {link.name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
