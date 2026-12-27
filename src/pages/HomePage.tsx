import { ProjectCard } from "../components/ProjectCard";
import { Language } from "../i118n/translations";
import { translations } from "../i118n/translations";
import { Hero } from "../components/Hero";
import { getProjects } from "../data/projects";
import { TechnologyStrip } from "../components/TechnologyStrip";
import { SkillsSection } from "../components/SkillsSection";
import { ContactSection } from "../components/ContactSection";

export function HomePage(prop: { language: Language }) {
  const texts = translations[prop.language];
  const projects = getProjects(prop.language);
  return (
    <>
      <Hero language={prop.language} />
      <TechnologyStrip language={prop.language} />

      <section
        id="projekty"
        className="border-t border-border py-section"
        tabIndex={-1}
      >
        <h2 className="mb-6 text-section text-heading font-bold tracking-tight">
          {texts.projects}
        </h2>
        <div className="grid gap-10">
          {projects.map((project, index) => {
            return (
              <ProjectCard
                key={project.id}
                project={project}
                language={prop.language}
                reverse={index % 2 !== 0}
              />
            );
          })}
        </div>
      </section>
      <SkillsSection language={prop.language} />
      <ContactSection language={prop.language} />
    </>
  );
}
