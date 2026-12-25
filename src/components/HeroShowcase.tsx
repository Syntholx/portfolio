import { Language, translations } from "../i118n/translations";

export function HeroShowcase(prop: { language: Language }) {
  const texts = translations[prop.language];

  return (
    <div className="relative w-full aspect-[4/3]">
      <svg
        viewBox="0 0 600 450"
        aria-hidden="true"
        className="absolute -left-[5%] -top-[10%] z-0 h-[120%] w-[110%] text-primary lg:-left-[20%] lg:w-[140%]"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" x2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="30%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="70%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 12 }, (_, index) => (
          <path
            key={index}
            d={`M 0 ${300 + index * 6} C 150 ${100 + index * 8}, 450 ${400 - index * 8}, 575 ${100 + index * 7}`}
            stroke="url(#waveGradient)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
          />
        ))}
      </svg>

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
