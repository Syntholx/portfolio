import { privacy } from "../i118n/privacy";
import { type Language } from "../i118n/translations";
import { SocialLinks } from "./SocialLinks";

export function Footer(props: { language: Language }) {
  return (
    <footer className="border-t border-border text-muted">
      <div className="max-w-site mx-auto text-sm px-5 md:px-8 py-6 flex flex-col md:flex-row md:justify-between md:items-center gap-3">
        <p className="m-0">© {new Date().getFullYear()} Szymon Michałek</p>
        <a href="/privacy" className="underline underline-offset-4 hover:text-primary">
          {privacy[props.language].title}
        </a>
        <SocialLinks language={props.language} showCV={false} />
      </div>
    </footer>
  );
}
