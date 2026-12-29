import { Language, translations } from "../i118n/translations";
import { getProjects } from "../data/projects";
import { getSkills } from "../data/skills";
import { FeatureCard } from "./FeatureCard";

export function SkillsSection(props: { language: Language }) {
  const texts = translations[props.language];
  const projects = getProjects(props.language);
  const skills = getSkills(props.language);
  return (
    <section className="py-section">
      <h2 className="mb-6 text-section text-heading font-bold tracking-tight">
        {texts.skillsTitle}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill) => {
          const project = projects.find((project) => {
            return project.id === skill.projectId;
          });
          return (
            <FeatureCard
              icon={skill.icon}
              title={skill.title}
              technologies={skill.technologies}
              description={skill.description}
              key={skill.id}
              language={props.language}
              projectName={project?.name}
              linkAddress={project?.detailsUrl}
              linkText={texts.projectLink}
            />
          );
        })}
      </div>
    </section>
  );
}
