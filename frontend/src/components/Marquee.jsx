import { SERVICES } from "../data/services";

const MarqueeBand = () => {
  const items = SERVICES.map((s) => s.navName.toUpperCase());
  return (
    <section aria-label="Our services" className="overflow-hidden border-y border-white/10 bg-carbon py-7">
      <div className="marquee-track" data-testid="services-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {items.map((t, i) => (
              <span key={`${t}-${dup}`} className="flex items-center">
                <span
                  className={`mx-8 whitespace-nowrap text-3xl font-black italic uppercase tracking-tight sm:text-4xl ${
                    i % 2 === 0 ? "text-stroke" : "text-white"
                  }`}
                >
                  {t}
                </span>
                <svg viewBox="0 0 8 12" className="h-3 w-2 fill-electric" aria-hidden="true">
                  <path d="M0 0l8 6-8 6V0z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarqueeBand;
