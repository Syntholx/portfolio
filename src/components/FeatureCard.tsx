import type { LucideIcon } from "lucide-react";
import { type Language } from "../i118n/translations";
import { TechnologyList } from "./TechnologyList";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  technologies?: string[];
  language?: Language;
  linkAddress?: string;
  linkText?: string;
  projectName?: string;
  heading?: "h2" | "h3";
};

export function FeatureCard(props: FeatureCardProps) {
  const Icon = props.icon;
  const Heading = props.heading ?? "h3";
  return (
    <div className="rounded-card border border-border shadow-card p-6 flex flex-col bg-surface gap-2">
      <Icon
        size={28}
        strokeWidth={1.5}
        className="text-primary"
        aria-hidden="true"
      />
      <Heading className="font-semibold text-lg">{props.title}</Heading>
      <p className="leading-relaxed text-muted">{props.description}</p>
      {props.technologies && props.language && (
        <TechnologyList
          technologies={props.technologies}
          language={props.language}
        />
      )}
      {props.linkAddress && props.linkText && (
        <Link
          to={props.linkAddress}
          className="flex items-center gap-2 hover:underline mt-auto text-primary font-semibold text-sm underline-offset-4 pt-4"
          aria-label={
            props.projectName
              ? `${props.linkText} ${props.projectName}`
              : undefined
          }
        >
          {props.linkText}
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
