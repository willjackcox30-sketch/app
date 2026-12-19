import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, MapPin, Phone } from "lucide-react";
import { SEO, breadcrumbSchema, autoRepairSchema } from "../components/SEO";
import { Reveal, SectionHeading, EASE } from "../components/Reveal";
import BookingForm from "../components/BookingForm";
import NotFound from "./NotFound";
import { AREAS, areaBySlug } from "../data/areas";
import { SERVICES } from "../data/services";
import { SITE, mapEmbedUrl } from "../data/site";

export default function AreaPage() {
  const { slug } = useParams();
  const area = areaBySlug(slug);
  if (!area) return <NotFound />;

  const otherAreas = AREAS.filter((a) => a.slug !== slug);
  const path = `/areas/${area.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: area.metaTitle,
      description: area.metaDesc,
      url: `${SITE.siteUrl}${path}`,
      about: { ...autoRepairSchema, "@type": "AutoRepair" },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Areas", path: "/areas" },
      { name: area.name, path },
    ]),
  ];

  return (
    <>
      <SEO title={area.metaTitle} description={area.metaDesc} path={path} jsonLd={jsonLd} />

      <section className="grain relative overflow-hidden border-b border-white/10 bg-carbon">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
          <nav className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-smoketext" aria-label="Breadcrumb" data-testid="area-breadcrumb">
            <Link to="/" className="transition-colors duration-150 hover:text-white">Home</Link>
            <ChevronRight size={12} className="text-electric" />
            <Link to="/areas" className="transition-colors duration-150 hover:text-white">Areas</Link>
            <ChevronRight size={12} className="text-electric" />
            <span className="text-volt">{area.name}</span>
          </nav>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-widest2 text-volt"
          >
            <MapPin size={14} /> Serving {area.name}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
            className="max-w-4xl text-[clamp(2.4rem,6vw,4.5rem)] font-black italic uppercase leading-[0.95] tracking-tighter"
            data-testid="area-page-title"
          >
            Car servicing &amp; repairs in {area.name}
          </motion.h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal className="flex flex-col gap-5 text-base leading-relaxed text-silver">
              <p>{area.intro}</p>
              <p>{area.intro2}</p>
            </Reveal>
            <Reveal delay={0.08} className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/booking"
                data-testid={`area-book-button-${area.slug}`}
                className="bg-electric px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#3D6241]"
              >
                Book online
              </Link>
              <a
                href={SITE.phoneHref}
                data-testid={`area-call-button-${area.slug}`}
                className="flex items-center gap-2.5 border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:border-volt hover:text-volt"
              >
                <Phone size={16} /> {SITE.phoneDisplay}
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <div className="h-[340px] border border-white/10 lg:h-full lg:min-h-[380px]">
              <iframe
                title={`RevTech Autos service area map - ${area.name}`}
                src={mapEmbedUrl(area.mapQuery)}
                className="map-dark h-full w-full border-0"
                loading="lazy"
                data-testid={`area-map-embed-${area.slug}`}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-carbon">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <SectionHeading eyebrow={`Services in ${area.name}`} title={<>What we can<br />help with.</>} />
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 0.06}>
                <Link
                  to={`/services/${s.slug}`}
                  data-testid={`area-service-link-${area.slug}-${s.slug}`}
                  className="group flex items-center justify-between border border-white/10 bg-steel px-6 py-5 transition-colors duration-150 hover:border-electric"
                >
                  <span className="text-sm font-bold uppercase tracking-wide text-silver group-hover:text-white">{s.name}</span>
                  <ChevronRight size={16} className="text-electric transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-12">
            <p className="text-xs font-bold uppercase tracking-widest text-volt">Also serving</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherAreas.map((a) => (
                <Link
                  key={a.slug}
                  to={`/areas/${a.slug}`}
                  data-testid={`area-cross-link-${a.slug}`}
                  className="border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-silver transition-colors duration-150 hover:border-electric hover:text-white"
                >
                  {a.name}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 pt-4 lg:px-8">
        <Reveal>
          <div className="border border-electric/40 bg-electric/10 p-8 lg:p-12" data-testid={`area-booking-panel-${area.slug}`}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-black italic uppercase sm:text-4xl">
                  {area.name} drivers:<br />book in seconds.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-silver">
                  Send a booking request and we will confirm your appointment by phone or email.
                  Prefer to talk? Call {SITE.phoneDisplay} or WhatsApp us.
                </p>
              </div>
              <div className="border border-white/10 bg-night p-6 sm:p-8">
                <BookingForm defaultService="" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
