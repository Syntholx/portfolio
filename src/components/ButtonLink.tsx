import type { ReactNode } from "react";

export type ButtonLinkProps = {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
  openInNewTab?: boolean;
  className?: string;
};

export function ButtonLink(props: ButtonLinkProps) {
  const baseClasses =
    "inline-flex items-center justify-center min-h-11 px-5 py-3 rounded-button text-sm font-semibold gap-2 border transition-colors";
  const variantClasses =
    props.variant === "primary"
      ? "bg-primary text-on-accent border-transparent hover:bg-primary-hover"
      : "border-primary text-heading hover:bg-primary-hover hover:text-on-accent";
  return (
    <a
      className={`${baseClasses} ${variantClasses} ${props.className ?? ""}`}
      href={props.href}
      target={props.openInNewTab ? "_blank" : undefined}
      rel={props.openInNewTab ? "noopener noreferrer" : undefined}
    >
      {props.children}
    </a>
  );
}
