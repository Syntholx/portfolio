import {
  type Language,
  translations,
  type ContactTranslationKey,
} from "../i118n/translations";
import { type ChangeEvent, type SubmitEvent, useEffect, useRef, useState } from "react";
import { validateContactForm } from "../utils/validateContactForm";
import { FormError } from "./FormError";
import { SendIcon } from "lucide-react";
import {
  buttonBaseClasses,
  buttonPrimaryClasses,
} from "../styles/buttonStyles";
import { privacy } from "../i118n/privacy";
import { verifyVisitor } from "../services/turnstile";
import { sendContactMessage } from "../services/contact";

export type ContactFormData = {
  name: string;
  email: string;
  company?: string;
  message: string;
  topic: ContactTopic | "";
};
type ContactTopic = "job-offer" | "collaboration" | "feedback" | "other";

type SubmissionStatus = "idle" | "sending" | "error" | "success";

export type ContactFormErrors = Partial<
  Record<keyof ContactFormData, ContactTranslationKey>
>;
const inputClasses =
  "w-full bg-surface border border-border rounded-lg px-4 py-3 text-heading focus:border-primary aria-invalid:border-error transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30";
const labelClasses = "text-sm font-medium text-heading";
const initialFormData: ContactFormData = {
  name: "",
  message: "",
  company: "",
  email: "",
  topic: "",
};
export function ContactForm(props: { language: Language }) {
  const texts = translations[props.language];
  const notice = privacy[props.language];
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const challenge = useRef<HTMLDivElement>(null);
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: undefined });
    if (submissionStatus === "success" || submissionStatus === "error") {
      setSubmissionStatus("idle");
    }
  }
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || !challenge.current) return;
    const trimmedData = {
      ...formData,
      name: formData.name.trim(),
      company: formData.company?.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };
    const validateResult = validateContactForm(trimmedData);
    setErrors(validateResult);
    if (Object.keys(validateResult).length > 0) {
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    setSubmissionStatus("sending");
    try {
      const token = await verifyVisitor(
        challenge.current,
        props.language,
        AbortSignal.any([controller.signal, AbortSignal.timeout(120000)]),
      );
      controller.signal.throwIfAborted();
      await sendContactMessage(trimmedData, token);
      setFormData(initialFormData);
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    } finally {
      pending.current = null;
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        disabled={submissionStatus === "sending"}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClasses}>
            {texts.contactName}
          </label>
          <input
            className={inputClasses}
            name="name"
            required
            minLength={2}
            maxLength={100}
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
          />
          <FormError
            id="name-error"
            message={errors.name}
            language={props.language}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClasses}>
            {texts.contactEmail}
          </label>
          <input
            name="email"
            className={inputClasses}
            required
            maxLength={254}
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
          />
          <FormError
            id="email-error"
            message={errors.email}
            language={props.language}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className={labelClasses}>
            {texts.contactCompany}
          </label>
          <input
            name="company"
            id="company"
            type="text"
            className={inputClasses}
            maxLength={100}
            value={formData.company}
            onChange={handleChange}
            aria-describedby={errors.company ? "company-error" : undefined}
            aria-invalid={Boolean(errors.company)}
          />
          <FormError
            id="company-error"
            message={errors.company}
            language={props.language}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="topic" className={labelClasses}>
            {texts.contactTopic}
          </label>
          <select
            name="topic"
            id="topic"
            required
            className={inputClasses}
            value={formData.topic}
            onChange={handleChange}
            aria-describedby={errors.topic ? "topic-error" : undefined}
            aria-invalid={Boolean(errors.topic)}
          >
            <option value="">{texts.contactTopicPlaceholder}</option>
            <option value="job-offer">{texts.contactJobOffer}</option>
            <option value="collaboration">{texts.contactCollaboration}</option>
            <option value="feedback">{texts.contactFeedback}</option>
            <option value="other">{texts.contactOther}</option>
          </select>
          <FormError
            id="topic-error"
            message={errors.topic}
            language={props.language}
          />
        </div>
        <div className="sm:col-span-2 flex flex-col gap-2">
          <label htmlFor="message" className={labelClasses}>
            {texts.contactMessage}
          </label>
          <textarea
            className={`${inputClasses} resize-y`}
            name="message"
            id="message"
            rows={5}
            required
            onChange={handleChange}
            value={formData.message}
            minLength={10}
            maxLength={1000}
            aria-describedby={errors.message ? "message-error" : undefined}
            aria-invalid={Boolean(errors.message)}
          />
          <FormError
            id="message-error"
            message={errors.message}
            language={props.language}
          />
        </div>
        <div className="sm:col-span-2">
          <p className="mb-4 text-sm leading-relaxed text-muted">
            {notice.summary}{" "}
            <a href="/privacy" target="_blank" rel="noopener noreferrer"
              className="text-primary underline underline-offset-4">
              {notice.title}
              <span className="sr-only"> ({notice.newTab})</span>
            </a>
          </p>
          <button
            className={`${buttonBaseClasses} ${buttonPrimaryClasses} w-full sm:w-auto disabled:opacity-50 disabled:cursor-wait cursor-pointer`}
            type="submit"
          >
            <SendIcon size={20} strokeWidth={1.5} aria-hidden="true" />{" "}
            {submissionStatus === "sending"
              ? texts.contactSending
              : texts.contactSend}
          </button>
          {submissionStatus === "success" && (
            <p role="status" className="text-success mt-3 text-sm">
              {texts.contactSuccess}
            </p>
          )}
          {submissionStatus === "error" && (
            <p role="alert" className="text-error mt-3 text-sm">
              {texts.contactSendError}
            </p>
          )}
        </div>
      </fieldset>
      <div ref={challenge} className="mt-3 empty:hidden" />
    </form>
  );
}
