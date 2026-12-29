import { type Language, translations } from "../i118n/translations";
import { Monogram } from "../components/Monogram";
import { Wave } from "../components/Wave";
import { Availability } from "../components/Availability";
import { RouteIcon, CodeXml } from "lucide-react";
import { FeatureCard } from "../components/FeatureCard";
import { ButtonLink } from "../components/ButtonLink";
import { SocialLinks } from "../components/SocialLinks";

export function AboutPage(props: { language: Language }) {
  const texts = translations[props.language];

  return (
    <section className="py-6 md:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
            {texts.about}
          </p>
          <h1 className="mt-4 max-w-[800px] border-l-4 border-primary pl-5 text-page text-heading font-bold leading-tight tracking-tight">
            {texts.aboutTitle}
          </h1>
          <p className="mt-6 max-w-[680px] text-description leading-relaxed text-muted">
            {texts.aboutIntro}
          </p>
          <Availability language={props.language} className="mt-6" />
        </div>
        <div className="relative overflow-hidden flex items-center justify-center aspect-[4/3] z-10">
          <Wave className="top-1/2 -translate-y-1/2" />
          <Monogram className="text-[80px] md:text-[120px] lg:text-[160px] relative z-10" />
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <FeatureCard
          icon={RouteIcon}
          title={texts.journeyTitle}
          description={texts.journeyDescription}
          heading="h2"
        />
        <FeatureCard
          icon={CodeXml}
          title={texts.workTitle}
          description={texts.workDescription}
          heading="h2"
        />
      </div>
      <div className="flex flex-wrap gap-4 mt-8">
        <ButtonLink href={"/#projekty"} variant="primary">
          {texts.viewProjects}
        </ButtonLink>
        <ButtonLink href={"/#kontakt"} variant={"secondary"}>
          {texts.contactMe}
        </ButtonLink>
      </div>
      <SocialLinks language={props.language} className="mt-10 items-center" />
    </section>
  );
}
