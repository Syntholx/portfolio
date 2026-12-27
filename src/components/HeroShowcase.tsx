import { Language, translations } from "../i118n/translations";
import { Wave } from "./Wave";

export function HeroShowcase(prop: { language: Language }) {
  const texts = translations[prop.language];

  return (
    <div className="relative w-full aspect-[4/3]">
      <Wave className="-left-[5%] -top-[10%] h-[120%] w-[110%] lg:-left-[20%] lg:w-[140%]" />

      <img
        className="rounded-card shadow-card z-10 absolute top-0 right-0 w-[90%]"
        src="/images/hero/luma-store.webp"
        alt={texts.lumaStoreAlt}
      />
      <img
        className="rounded-card shadow-card z-20 absolute  bottom-0 left-0 w-[75%]"
        src="/images/hero/luma-admin.webp"
        alt={texts.lumaAdminAlt}
      />
      <img
        className="rounded-card shadow-card z-30 absolute right-0 w-[42%] bottom-[20%]"
        src="/images/hero/luma-order.webp"
        alt={texts.lumaOrderAlt}
      />
    </div>
  );
}
