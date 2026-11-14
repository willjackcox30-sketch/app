import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Check, AlertTriangle, Phone } from "lucide-react";
import { SEO, breadcrumbSchema, autoRepairSchema } from "../components/SEO";
import { Reveal, SectionHeading, EASE } from "../components/Reveal";
import BookingForm from "../components/BookingForm";
import NotFound from "./NotFound";
import { SERVICES, serviceBySlug } from "../data/services";
import { SITE, IMAGES } from "../data/site";

export default function ServicePage() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  if (!service) return <NotFound />;

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 4);
  const path = `/services/${service.slug}`;
  const canonical = `${SITE.siteUrl}${path}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${service.name} - RevTech Autos`,
      serviceType: service.name,
      description: service.metaDesc,
      url: canonical,
      provider: { ...autoRepairSchema, "@type": "AutoRepair" },
      areaServed: [...SITE.towns, "North Somerset"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.name, path },
    ]),
  ];

  return (
    <>
      <SEO title={service.metaTitle} description={service.metaDesc} path={path} ogType="article" jsonLd={jsonLd} />

      {/* hero */}
      <section className="grain relative flex min-h-[70vh] items-end overflow-hidden">
        <img src={IMAGES[service.image]} alt={`${service.name} at RevTech Autos North Somerset`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-40 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-smoketext" aria-label="Breadcrumb" data-testid="service-breadcrumb">
            <Link to="/" className="transition-colors duration-150 hover:text-white">Home</Link>
            <ChevronRight size={12} className="text-electric" />
            <Link to="/services" className="transition-colors duration-150 hover:text-white">Services</Link>
            <ChevronRight size={12} className="text-electric" />
            <span className="text-volt">{service.name}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] font-black italic uppercase leading-[0.95] tracking-tighter"
            data-testid="service-page-title"
          >
            {service.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
            className="mt-5 max-w-2xl text-base text-silver sm:text-lg"
          >
            {service.tagline} - across Weston-super-Mare, Clevedon, Portishead, Nailsea and the wider North Somerset area.
          </motion.p>
        </div>
      </section>

      {/* overview + included */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Overview" title={<>What this covers.</>} />
            <Reveal className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-silver">
              <p>{service.intro}</p>
              <p>{service.intro2}</p>
            </Reveal>

            <Reveal className="mt-12" delay={0.05}>
              <h3 className="mb-6 text-xl font-black italic uppercase">Signs you need this</h3>
              <ul className="flex flex-col gap-3">
                {service.signs.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm leading-relaxed text-smoketext" data-testid="service-sign-item">
                    <AlertTriangle size={16} className="mt-0.5 shrink-0 text-volt" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="border border-white/10 bg-steel p-7 lg:p-8" data-testid="service-included-panel">
                <h3 className="text-xl font-black italic uppercase">What's included</h3>
                <ul className="mt-6 flex flex-col gap-4">
                  {service.included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-silver">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-electric/20">
                        <Check size={12} className="text-electric" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mt-6">
              <a
                href={SITE.phoneHref}
                data-testid="service-call-button"
                className="flex items-center justify-center gap-2.5 border border-white/20 px-6 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:border-volt hover:text-volt"
              >
                <Phone size={16} /> Prefer to call? {SITE.phoneDisplay}
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* booking */}
      <section className="border-y border-white/10 bg-carbon">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <SectionHeading
              eyebrow="Book this service"
              title={<>Get your car<br />booked in.</>}
              sub={`Request your ${service.name.toLowerCase()} appointment online - we confirm your exact slot by phone or email.`}
            />
            <Reveal delay={0.1} className="mt-10">
              <p className="text-xs font-bold uppercase tracking-widest text-volt">Other services</p>
              <div className="mt-4 flex flex-col">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    to={`/services/${o.slug}`}
                    data-testid={`service-other-link-${o.slug}`}
                    className="group flex items-center justify-between border-b border-white/10 py-4 text-sm font-bold uppercase tracking-wide text-smoketext transition-colors duration-150 hover:text-white"
                  >
                    {o.name}
                    <ChevronRight size={16} className="text-electric transition-transform duration-150 group-hover:translate-x-1" />
                  </Link>
                ))}
                <Link to="/services" className="mt-4 text-xs font-bold uppercase tracking-widest text-volt hover:text-white">
                  View all eight services
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="border border-white/10 bg-night p-6 sm:p-8" data-testid="service-booking-form-panel">
              <BookingForm defaultService={service.name} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20 lg:px-8 lg:py-28" data-testid="service-faq">
        <SectionHeading eyebrow="Common questions" title={<>Before you book.</>} />
        <div className="mt-12 flex flex-col">
          {service.faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <details className="group border-b border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-bold text-white transition-colors duration-150 hover:text-volt" data-testid={`service-faq-question-${i + 1}`}>
                  {f.q}
                  <ChevronRight size={18} className="shrink-0 text-electric transition-transform duration-200 group-open:rotate-90" />
                </summary>
                <p className="pb-6 text-sm leading-relaxed text-smoketext">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
