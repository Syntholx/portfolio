import {
  type ContactTranslationKey,
  type Language,
  translations,
} from "../i118n/translations";

export function FormError(props: {
  id: string;
  message?: ContactTranslationKey;
  language: Language;
}) {
  const texts = translations[props.language];
  if (!props.message) return null;
  return (
    <p role="alert" id={props.id} className="text-sm text-error">
      {texts[props.message]}
    </p>
  );
}
