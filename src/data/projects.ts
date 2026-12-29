import { type Language, translations } from "../i118n/translations";

export type Project = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  technologies: string[];
  demoUrl: string;
  githubUrl: string;
  detailsUrl?: string;
  note?: string;
  contribution?: string;
};
export function getProjects(language: Language): Project[] {
  const texts = translations[language];
  return [
    {
      id: "luma-studio",
      name: "Luma Studio",
      image: "/images/hero/luma-store.webp",
      imageAlt: texts.lumaStoreAlt,
      description: texts.lumaDescription,
      note: texts.lumaNote,
      contribution: texts.lumaContribution,
      demoUrl: "https://luma.szymon-michalek.dev",
      githubUrl: "https://github.com/Syntholx/luma-studio",
      detailsUrl: "/projekty/luma/",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Next.js",
        "Vitest",
        "Docker",
      ],
    },
    {
      id: "support-ticket-manager",
      name: "Support Ticket Manager",
      image: "/images/projects/tsm-dashboard.webp",
      imageAlt: texts.tsmDashboardAlt,
      description: texts.projectDescription,
      note: texts.projectNote,
      detailsUrl: "/projekty/tsm/",
      demoUrl: "https://tsm.szymon-michalek.dev",
      githubUrl: "https://github.com/Syntholx/support-ticket-manager",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "ASP.NET Core",
        "SQL Server",
      ],
    },
  ];
}
