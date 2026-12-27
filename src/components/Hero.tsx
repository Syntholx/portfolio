import { type Language, translations } from "../i118n/translations";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { HeroShowcase } from "./HeroShowcase";
import { Availability } from "./Availability";

export function Hero(prop: { language: Language }) {
  const texts = translations[prop.language];

  return (
    <section className="grid grid-cols-1 items-center gap-12 py-section lg:grid-cols-2">
      <div>
        <h1 className="text-hero text-heading font-extrabold leading-tight tracking-tight max-w-[800px]">
          {texts.heroTitle}
          <span className="block text-primary text-section mt-2">
            {texts.heroRole}
          </span>
        </h1>
        <Availability language={prop.language} className="mt-6" />

        <p className="mt-6 text-description max-w-[680px] text-muted leading-relaxed">
          {texts.heroDescription}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="/#projekty" variant="primary">
            {texts.viewProjects}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/#kontakt" variant="secondary">
            {texts.contactMe}
          </ButtonLink>
        </div>
      </div>
      <HeroShowcase language={prop.language} />
    </section>
  );
}
