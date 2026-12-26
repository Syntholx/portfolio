import { type Language, translations } from "../i118n/translations";
import { type FeatureCardProps } from "../components/FeatureCard";
import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  UserRound,
} from "lucide-react";
type LumaFeature = FeatureCardProps & {
  id: string;
};

export function getLumaFeatures(language: Language): LumaFeature[] {
  const texts = translations[language];
  return [
    {
      title: texts.lumaCatalogTitle,
      description: texts.lumaCatalogDescription,
      icon: ShoppingBag,
      id: "catalog",
    },
    {
      title: texts.lumaCheckoutTitle,
      description: texts.lumaCheckoutDescription,
      icon: ShoppingCart,
      id: "checkout",
    },
    {
      title: texts.lumaAccountTitle,
      description: texts.lumaAccountDescription,
      icon: UserRound,
      id: "account",
    },
    {
      title: texts.lumaAdminTitle,
      description: texts.lumaAdminDescription,
      icon: LayoutDashboard,
      id: "admin",
    },
  ];
}
