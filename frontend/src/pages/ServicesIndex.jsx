import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { SEO, autoRepairSchema } from "../components/SEO";
import { Reveal, SectionHeading } from "../components/Reveal";
import { SERVICES } from "../data/services";
import { IMAGES } from "../data/site";

export default function ServicesIndex() {
  return (
    <>
      <SEO
        title="Our Services | Car Servicing, Diagnostics & Repairs North Somerset"
        description="Explore RevTech Autos services: general car servicing, engine diagnostics, mechanical repairs, brake repairs, clutch and gearbox repairs, vehicle inspections, engine replacement and trade work across North Somerset."
        path="/services"
        jsonLd={autoRepairSchema}
      />

      <section className="grain relative overflow-hidden border-b border-white/10 bg-carbon">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
          <SectionHeading
            eyebrow="Services"
            title={<>Every job done<br />to one standard.</>}
            sub="From a routine oil service to a complete engine replacement, the standard never changes: correct procedures, quality parts, honest quotes."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08}>
              <Link
                to={`/services/${s.slug}`}
                data-testid={`service-card-${s.slug}`}
                className="card-glow group flex h-full flex-col overflow-hidden border border-white/10 bg-steel sm:flex-row"
              >
                <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-auto sm:w-2/5">
                  <img
                    src={IMAGES[s.image]}
                    alt={`${s.name} - RevTech Autos`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 bg-black/80 px-2.5 py-1 text-[10px] font-black tracking-widest2 text-volt">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">
                  <div>
                    <h2 className="text-xl font-black italic uppercase sm:text-2xl">{s.name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-smoketext">{s.short}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-electric">
                    View service
                    <ChevronRight size={14} className="transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
