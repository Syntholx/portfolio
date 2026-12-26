export type TechnicalDecisionProps = {
  title: string;
  description: string;
  reverse: boolean;
  image: string;
  imageAlt: string;
};

export function TechnicalDecision(props: TechnicalDecisionProps) {
  return (
    <article className="min-w-0 rounded-card shadow-card transition-shadow duration-300 hover:shadow-card-hover border border-border bg-surface p-5 grid grid-cols-1 group md:grid-cols-2 gap-8 items-center md:p-7">
      <div
        className={`aspect-[4/3] overflow-hidden rounded-card border border-border ${props.reverse ? "md:order-last" : ""}`}
      >
        <img
          src={props.image}
          alt={props.imageAlt}
          className="w-full h-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
        />
      </div>
      <div>
        <h3 className="text-xl font-semibold break-words">{props.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{props.description}</p>
      </div>
    </article>
  );
}
