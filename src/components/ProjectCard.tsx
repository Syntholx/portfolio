import { type Language, translations } from "../i118n/translations";
import { type Project } from "../data/projects";
import { ButtonLink } from "./ButtonLink";
import { TechnologyList } from "./TechnologyList";
import { motion, useReducedMotion } from "motion/react";

export type ProjectCardProps = {
  project: Project;
  language: Language;
  reverse: boolean;
};

export function ProjectCard(props: ProjectCardProps) {
  const texts = translations[props.language];
  const shouldReduceMotion = useReducedMotion() ?? false;
  const projectCardAnimation = shouldReduceMotion
    ? {}
    : {
        initial: {
          opacity: 0,
          y: 30,
        },
        whileInView: {
          opacity: 1,
          y: 0,
        },
        transition: {
          duration: 0.6,
        },
        viewport: {
          once: true,
          amount: 0.2,
        },
      };
  return (
    <motion.article
      className="min-w-0 rounded-card shadow-card transition-shadow duration-300 hover:shadow-card-hover border border-border bg-surface p-5 grid grid-cols-1 group md:grid-cols-2 gap-8 items-center md:p-7"
      {...projectCardAnimation}
    >
      <div
        className={`aspect-[4/3] overflow-hidden rounded-card border border-border ${
          props.reverse ? "md:order-last" : ""
        }`}
      >
        <img
          className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          src={props.project.image}
          alt={props.project.imageAlt}
        />
      </div>
      <div>
        <h3 className="text-2xl font-semibold break-words">
          {props.project.name}
        </h3>
        <p className="mt-3 leading-relaxed text-muted">
          {props.project.description}
        </p>
        <TechnologyList
          technologies={props.project.technologies}
          language={props.language}
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink
            href={props.project.demoUrl}
            variant="primary"
            openInNewTab
            className="w-full sm:w-auto"
          >
            {texts.demoLink}
          </ButtonLink>
          <ButtonLink
            href={props.project.githubUrl}
            variant="secondary"
            openInNewTab
            className="w-full sm:w-auto"
          >
            {texts.codeLink}
          </ButtonLink>
          {props.project.detailsUrl && (
            <ButtonLink
              href={props.project.detailsUrl}
              variant="secondary"
              className="w-full sm:w-auto"
            >
              {texts.projectLink}
            </ButtonLink>
          )}
        </div>
        {props.project.note && (
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {props.project.note}
          </p>
        )}
        {props.project.contribution && (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {props.project.contribution}
          </p>
        )}
      </div>
    </motion.article>
  );
}
