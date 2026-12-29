import { type Language, translations } from "../i118n/translations";
import { getProjects } from "../data/projects";
import { NotFoundPage } from "./NotFoundPage";
import { TechnologyList } from "../components/TechnologyList";
import { ButtonLink } from "../components/ButtonLink";
import { Link } from "react-router";
import { ArrowLeft, FlaskConical, UserRoundShield } from "lucide-react";
import { getLumaFeatures } from "../data/lumaFeatures";
import { FeatureCard } from "../components/FeatureCard";
import { getLumaTechnicalDecisions } from "../data/lumaTechnicalDecision";
import { TechnicalDecision } from "../components/TechnicalDecision";

export function LumaProjectPage(prop: { language: Language }) {
  const texts = translations[prop.language];
  const projects = getProjects(prop.language);
  const technical = getLumaTechnicalDecisions(prop.language);
  const features = getLumaFeatures(prop.language);
  const luma = projects.find((project) => {
    return project.id === "luma-studio";
  });
  if (!luma) {
    return <NotFoundPage language={prop.language} />;
  }
  return (
    <section className="py-6 md:py-10">
      <Link
        to={"/#projekty"}
        className="mb-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-muted transition-colors hover:text-heading gap-2"
      >
        <ArrowLeft size={20} strokeWidth={1.5} aria-hidden="true" />
        {texts.backProjects}
      </Link>
      <h1 className="text-3xl md:text-5xl font-semibold break-words">
        {luma.name}
      </h1>
      <p className="mt-3 leading-relaxed text-muted max-w-[700px]">
        {luma.description}
      </p>

      <TechnologyList
        technologies={luma.technologies}
        language={prop.language}
      />

      <div className="mt-6 flex flex-wrap gap-3 mb-10">
        <ButtonLink
          href={luma.demoUrl}
          variant="primary"
          openInNewTab
          className="w-full sm:w-auto"
        >
          {texts.demoLink}
        </ButtonLink>
        <ButtonLink
          href={luma.githubUrl}
          variant="secondary"
          openInNewTab
          className="w-full sm:w-auto"
        >
          {texts.codeLink}
        </ButtonLink>
      </div>
      <section>
        <h2 className="text-2xl font-semibold break-words mt-3 mb-6">
          {texts.lumaFeaturesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            return (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            );
          })}
        </div>
      </section>
      <section className="mt-10 md:mt-16">
        <h2 className="text-2xl font-semibold break-words mt-3 mb-6">
          {texts.lumaTechnicalDecisionsTitle}
        </h2>
        <div className="grid grid-cols-1 gap-10">
          {technical.map((technicalDecision, index) => {
            return (
              <TechnicalDecision
                key={technicalDecision.id}
                title={technicalDecision.title}
                description={technicalDecision.description}
                reverse={index % 2 !== 0}
                image={technicalDecision.image}
                imageAlt={technicalDecision.imageAlt}
              />
            );
          })}
        </div>
      </section>
      <section className="mt-10 md:mt-16">
        <h2 className="text-2xl font-semibold break-words mb-6">
          {texts.lumaRealizationTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FeatureCard
            icon={FlaskConical}
            title={texts.lumaTestingTitle}
            description={texts.lumaTestingDescription}
          />

          <FeatureCard
            icon={UserRoundShield}
            title={texts.lumaContributionTitle}
            description={texts.lumaContributionDescription}
          />
        </div>
      </section>
    </section>
  );
}
