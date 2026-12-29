import type { Language } from "../i118n/translations";
import { privacy } from "../i118n/privacy";
import { contactEmail } from "../data/contact";

const resources = [
  ["Cloudflare Turnstile", "https://www.cloudflare.com/turnstile-privacy-policy/"],
  ["Cloudflare DPA", "https://www.cloudflare.com/cloudflare-customer-dpa/"],
  ["Google", "https://policies.google.com/privacy/frameworks"],
  ["Autoriteit Persoonsgegevens", "https://autoriteitpersoonsgegevens.nl/"],
];

export function PrivacyPage({ language }: { language: Language }) {
  const notice = privacy[language];
  return (
    <article className="mx-auto max-w-3xl py-section text-muted leading-relaxed">
      <h1 className="text-heading text-3xl sm:text-page font-bold tracking-tight [overflow-wrap:anywhere]">
        {notice.title}
      </h1>
      <p className="mt-6">
        {notice.intro}{" "}
        <a className="text-primary underline underline-offset-4 break-all" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>.
      </p>
      {notice.sections.map(([title, body]) => (
        <section key={title} className="mt-8">
          <h2 className="text-heading text-xl font-semibold">{title}</h2>
          <p className="mt-2">{body}</p>
        </section>
      ))}
      <h2 className="mt-10 border-t border-border pt-6 text-heading text-xl font-semibold">
        {notice.resources}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
        {resources.map(([name, url]) => (
          <li key={url}>
            <a className="text-primary underline underline-offset-4" href={url}>{name}</a>
          </li>
        ))}
      </ul>
    </article>
  );
}
