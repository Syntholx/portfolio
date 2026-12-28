import { useState } from "react";
import { type Language, translations } from "../i118n/translations";
import { Availability } from "./Availability";
import { Mail, ArrowRight, Copy } from "lucide-react";
import { SocialLinks } from "./SocialLinks";
import { Wave } from "./Wave";
import { ContactForm } from "./ContactForm";

const contactEmail = "contact@szymon-michalek.dev";
export function ContactSection(props: { language: Language }) {
  const texts = translations[props.language];
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const [isCopying, setIsCopying] = useState(false);

  async function copyEmail() {
    if (isCopying) return;
    setIsCopying(true);
    setCopyStatus("idle");
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    } finally {
      setIsCopying(false);
    }
  }
  return (
    <section
      id="kontakt"
      className="border-t border-border py-section"
      tabIndex={-1}
    >
      <div className="rounded-card border-border border relative overflow-hidden bg-surface p-6 md:p-10 bg-linear-to-br from-surface to-primary/10">
        <Wave className="-right-[10%] w-[70%] opacity-50 top-1/2 -translate-y-1/2" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative z-10 items-center">
            <h2 className="text-heading tracking-tight text-section font-bold">
              {texts.contactTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-muted max-w-2xl">
              {texts.contactDescription}
            </p>
            <Availability language={props.language} className="mt-6" />
            <p className="mt-4 break-words text-lg font-semibold select-all flex gap-2  items-center">
              <Mail size={20} className="shrink-0" /> {contactEmail}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex min-h-11 items-center justify-center rounded-button border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface hover:text-primary-hover gap-2"
              >
                {texts.emailLink} <ArrowRight size={16} />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                disabled={isCopying}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-button border border-border bg-surface px-5 py-3 text-sm font-semibold text-heading transition-colors hover:border-primary-hover disabled:cursor-wait disabled:opacity-60 gap-2"
              >
                <Copy size={16} /> {texts.copyEmail}
              </button>
            </div>
            <p
              role="status"
              className="mt-3 min-h-5 text-sm leading-relaxed text-muted"
            >
              {copyStatus === "copied"
                ? texts.emailCopied
                : copyStatus === "error"
                  ? texts.emailCopyError
                  : ""}
            </p>
            <SocialLinks language={props.language} className="mt-6" />
          </div>
          <ContactForm language={props.language} />
        </div>
      </div>
    </section>
  );
}
