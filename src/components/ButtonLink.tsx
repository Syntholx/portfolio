import type { ReactNode } from "react";
import {
  buttonBaseClasses,
  buttonPrimaryClasses,
  buttonSecondaryClasses,
} from "../styles/buttonStyles";

export type ButtonLinkProps = {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
  openInNewTab?: boolean;
  className?: string;
};

export function ButtonLink(props: ButtonLinkProps) {
  const variantClasses =
    props.variant === "primary" ? buttonPrimaryClasses : buttonSecondaryClasses;
  return (
    <a
      className={`${buttonBaseClasses} ${variantClasses} ${props.className ?? ""}`}
      href={props.href}
      target={props.openInNewTab ? "_blank" : undefined}
      rel={props.openInNewTab ? "noopener noreferrer" : undefined}
    >
      {props.children}
    </a>
  );
}
