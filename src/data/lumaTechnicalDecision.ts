import { type TechnicalDecisionProps } from "../components/TechnicalDecision";
import { type Language, translations } from "../i118n/translations";

type LumaTechnicalDecision = Omit<TechnicalDecisionProps, "reverse"> & {
  id: string;
};

export function getLumaTechnicalDecisions(
  language: Language,
): LumaTechnicalDecision[] {
  const texts = translations[language];
  return [
    {
      id: "url-state",
      description: texts.lumaUrlStateDescription,
      title: texts.lumaUrlStateTitle,
      imageAlt: texts.lumaUrlStateAlt,
      image: "/images/projects/luma/url-state.webp",
    },
    {
      id: "shared-order-details",
      description: texts.lumaSharedLogicDescription,
      title: texts.lumaSharedLogicTitle,
      imageAlt: texts.lumaSharedLogicAlt,
      image: "/images/projects/luma/shared-order-details.webp",
    },
    {
      id: "error-handling",
      description: texts.lumaErrorHandlingDescription,
      title: texts.lumaErrorHandlingTitle,
      imageAlt: texts.lumaErrorHandlingAlt,
      image: "/images/projects/luma/error-handling.webp",
    },
  ];
}
