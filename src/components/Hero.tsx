import { type Language, translations } from "../i118n/translations";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { HeroShowcase } from "./HeroShowcase";
import { Availability } from "./Availability";
import { motion, useReducedMotion } from "motion/react";

function fadeInUp(delay: number, reduce: boolean) {
  if (reduce) return {};

  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  };
}

export function Hero(prop: { language: Language }) {
  const texts = translations[prop.language];
  const shouldReduceMotion = useReducedMotion() ?? false;
  const showcaseAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 16 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.8, delay: 0.2 },
      };

  return (
    <section className="grid grid-cols-1 items-center gap-12 py-section lg:grid-cols-2">
      <div>
        <h1 className="text-hero text-heading font-extrabold leading-tight tracking-tight max-w-[800px]">
          <motion.span className="block" {...fadeInUp(0, shouldReduceMotion)}>
            {texts.heroTitle}
          </motion.span>
          <motion.span
            className="block text-primary text-section mt-2"
            {...fadeInUp(0.1, shouldReduceMotion)}
          >
            {texts.heroRole}
          </motion.span>
        </h1>
        <motion.div {...fadeInUp(0.2, shouldReduceMotion)}>
          <Availability language={prop.language} className="mt-6" />
        </motion.div>

        <motion.p
          className="mt-6 text-description max-w-[680px] text-muted leading-relaxed"
          {...fadeInUp(0.3, shouldReduceMotion)}
        >
          {texts.heroDescription}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap gap-4"
          {...fadeInUp(0.4, shouldReduceMotion)}
        >
          <ButtonLink href="/#projekty" variant="primary">
            {texts.viewProjects}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/#kontakt" variant="secondary">
            {texts.contactMe}
          </ButtonLink>
        </motion.div>
      </div>
      <motion.div {...showcaseAnimation}>
        <HeroShowcase language={prop.language} />
      </motion.div>
    </section>
  );
}
