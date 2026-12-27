import { type IconType } from "react-icons";
import { type Language } from "../i118n/translations";
import { SiGithub } from "react-icons/si";
import { FaDownload, FaLinkedin } from "react-icons/fa";

export type SocialLink = {
  name: string;
  href: string;
  download?: boolean;
  icon: IconType;
};

export function getSocialLinks(language: Language): SocialLink[] {
  return [
    {
      name: "GitHub",
      href: "https://github.com/Syntholx",
      icon: SiGithub,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/szymon-micha%C5%82ek-19aa50213/",
      icon: FaLinkedin,
    },
    {
      name: language === "nl" ? "CV (NL)" : "CV (EN)",
      href: language === "nl" ? "/documents/cv-nl.pdf" : "/documents/cv-en.pdf",
      icon: FaDownload,
      download: true,
    },
  ];
}
