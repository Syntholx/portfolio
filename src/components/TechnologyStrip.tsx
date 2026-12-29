import { technologies } from "../data/technologies";
import { type Language, translations } from "../i118n/translations";
import { useState } from "react";
import { Pause, Play } from "lucide-react";

export function TechnologyStrip(props: { language: Language }) {
  const texts = translations[props.language];
  const [isPaused, setIsPaused] = useState(false);
  return (
    <div className="overflow-hidden border-border border-t py-8 relative">
      <button
        type="button"
        className="motion-reduce:hidden absolute right-0 top-1/2 -translate-y-1/2 size-10 rounded-full flex items-center justify-center bg-surface border border-border hover:text-primary transition-colors z-10"
        aria-label={
          isPaused ? texts.resumeTechnologyStrip : texts.pauseTechnologyStrip
        }
        onClick={() => setIsPaused((prev) => !prev)}
      >
        {isPaused ? (
          <Play size={13} aria-hidden="true" />
        ) : (
          <Pause size={13} aria-hidden="true" />
        )}
      </button>
      <div
        className={`flex w-max min-w-[200%] motion-reduce:max-w-full animate-technology-scroll motion-reduce:animate-none motion-reduce:min-w-full hover:[animation-play-state:paused] ${isPaused ? "[animation-play-state:paused]" : ""}`}
      >
        {Array.from({ length: 2 }, (_, index) => {
          return (
            <ul
              key={index}
              aria-hidden={index === 1}
              aria-label={texts.technologyStripLabel}
              className={`flex shrink-0 justify-around items-center w-1/2 gap-12 px-6 motion-reduce:grid motion-reduce:grid-cols-2 motion-reduce:md:grid-cols-4 motion-reduce:gap-4 motion-reduce:px-0 motion-reduce:w-full ${index === 1 ? "motion-reduce:hidden" : ""}`}
            >
              {technologies.map((technology) => {
                const Icon = technology.icon;
                return (
                  <li
                    key={technology.name}
                    className="flex items-center gap-2  text-muted hover:text-primary justify-center transition-colors duration-300 font-semibold whitespace-nowrap motion-reduce:text-sm motion-reduce:md:text-base"
                  >
                    <Icon
                      className="size-7 shrink-0 motion-reduce:size-5 motion-reduce:md:size-7"
                      aria-hidden="true"
                    />
                    {technology.name}
                  </li>
                );
              })}
            </ul>
          );
        })}
      </div>
    </div>
  );
}
