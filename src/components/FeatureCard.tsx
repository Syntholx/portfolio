import type { LucideIcon } from "lucide-react";

export type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function FeatureCard(props: FeatureCardProps) {
  const Icon = props.icon;

  return (
    <div className="rounded-card border border-border shadow-card p-6 flex flex-col bg-surface gap-2">
      <Icon
        size={28}
        strokeWidth={1.5}
        className="text-primary"
        aria-hidden="true"
      />
      <h3 className="font-semibold text-lg">{props.title}</h3>
      <p className="leading-relaxed text-muted">{props.description}</p>
    </div>
  );
}
