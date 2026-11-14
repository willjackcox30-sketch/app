import { Link } from "react-router-dom";
import { ChevronRight, MapPin } from "lucide-react";
import { SEO, autoRepairSchema } from "../components/SEO";
import { Reveal, SectionHeading } from "../components/Reveal";
import { AREAS } from "../data/areas";
import { mapEmbedUrl } from "../data/site";

export default function AreasIndex() {
  return (
    <>
      <SEO
        title="Areas We Serve | Car Repairs Across North Somerset | RevTech Autos"
        description="RevTech Autos serves Weston-super-Mare, Clevedon, Portishead, Nailsea and the whole of North Somerset with premium car servicing, diagnostics and repairs."
        path="/areas"
        jsonLd={autoRepairSchema}
      />

      <section className="grain relative overflow-hidden border-b border-white/10 bg-carbon">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
          <SectionHeading
            eyebrow="Coverage"
            title={<>One workshop,<br />all of North Somerset.</>}
            sub="Drivers travel to us from across the county for servicing and repairs done properly. Choose your area below."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08}>
              <Link
                to={`/areas/${a.slug}`}
                data-testid={`area-card-${a.slug}`}
                className="card-glow group flex h-full flex-col justify-between border border-white/10 bg-steel p-8"
              >
                <div>
                  <MapPin size={22} className="text-electric" />
                  <h2 className="mt-5 text-2xl font-black italic uppercase">Car servicing &amp; repairs in {a.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-smoketext">{a.shortDesc}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-electric">
                  Local info
                  <ChevronRight size={14} className="transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <div className="h-full min-h-[200px] border border-white/10">
              <iframe
                title="Map of North Somerset service area"
                src={mapEmbedUrl("North Somerset, UK")}
                className="map-dark h-full min-h-[200px] w-full border-0"
                loading="lazy"
                data-testid="areas-index-map-embed"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
