import { type FeatureCardProps } from "../components/FeatureCard";
import { type Language, translations } from "../i118n/translations";
import { Monitor, Server, FlaskConical, Wrench } from "lucide-react";

type Skill = FeatureCardProps & {
  id: string;
  technologies: string[];
  projectId: string;
};

export function getSkills(language: Language): Skill[] {
  const texts = translations[language];

  return [
    {
      id: "frontend",
      projectId: "luma-studio",
      title: texts.skillsFrontendTitle,
      description: texts.skillsFrontendDescription,
      icon: Monitor,
      technologies: ["React", "Tailwind CSS", "Next.js", "TypeScript"],
    },
    {
      id: "backend",
      projectId: "support-ticket-manager",
      title: texts.skillsBackendTitle,
      description: texts.skillsBackendDescription,
      icon: Server,
      technologies: ["ASP.NET Core", "EF Core", "SQL Server", "REST API"],
    },
    {
      id: "testing",
      projectId: "luma-studio",
      title: texts.skillsTestingTitle,
      description: texts.skillsTestingDescription,
      icon: FlaskConical,
      technologies: ["Vitest", "React Testing Library"],
    },
    {
      id: "tools",
      projectId: "luma-studio",
      title: texts.skillsToolsTitle,
      description: texts.skillsToolsDescription,
      icon: Wrench,
      technologies: ["Docker", "VPS", "GitHub", "Git"],
    },
  ];
}
