import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ChevronRight, MessageCircle, MapPin } from "lucide-react";
import { SEO, autoRepairSchema } from "../components/SEO";
import MarqueeBand from "../components/Marquee";
import BookingForm from "../components/BookingForm";
import { Reveal, SectionHeading, StarRow, EASE } from "../components/Reveal";
import { SERVICES } from "../data/services";
import { AREAS } from "../data/areas";
import { SITE, IMAGES, mapEmbedUrl } from "../data/site";

const heroLine = {
  hidden: { y: "115%" },
  show: (i) => ({ y: "0%", transition: { duration: 0.9, ease: EASE, delay: 0.12 + i * 0.13 } }),
};

const BentoCard = ({ service, index, className = "" }) => (
  <Link
    to={`/services/${service.slug}`}
    data-testid={`home-service-card-${service.slug}`}
    className={`card-glow group relative block overflow-hidden border border-white/10 bg-steel ${className}`}
  >
    <img
      src={IMAGES[service.image]}
      alt={`${service.name} at RevTech Autos`}
      className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 ease-out group-hover:scale-105"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
    <div className="relative flex h-full flex-col justify-end p-6 lg:p-7">
      <span className="text-[11px] font-black tracking-widest2 text-volt">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-1 text-xl font-black italic uppercase leading-tight sm:text-2xl">{service.name}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-silver/85">{service.short}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-electric">
        Explore service
        <ChevronRight size={14} className="transition-transform duration-150 group-hover:translate-x-1" />
      </span>
    </div>
  </Link>
);

const WHY_POINTS = [
  {
    title: "Dealer-level diagnostics, indie honesty",
    body: "We invest in the diagnostic equipment main dealers use, then tell you the truth about what your car actually needs - before you spend anything.",
  },
  {
    title: "Fixed quotes before work begins",
    body: "No surprise invoices. We inspect, diagnose, quote clearly and only proceed once you have approved the work.",
  },
  {
    title: "Quality parts, correct procedures",
    body: "OEM or equivalent-quality parts, manufacturer service schedules and repair procedures followed to the letter.",
  },
  {
    title: "North Somerset, covered end to end",
    body: "From Weston-super-Mare to Portishead, Clevedon to Nailsea - one premium workshop for every make and model.",
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);

  return (
    <>
      <SEO
        title="RevTech Autos | Car Servicing & Repairs in North Somerset"
        description="Premium car servicing, engine diagnostics, brake repairs and mechanical work in Weston-super-Mare, Clevedon, Portishead, Nailsea and across North Somerset. Book online in under a minute."
        path="/"
        jsonLd={autoRepairSchema}
      />

      {/* ---------- HERO ---------- */}
      <section ref={heroRef} className="grain relative flex min-h-screen items-center overflow-hidden" data-testid="home-hero">
        <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
          <img
            src={IMAGES.hero}
            alt="High-performance engine bay being serviced at RevTech Autos"
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/60 to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-32 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-widest2 text-volt"
            >
              <span className="inline-block h-px w-10 bg-volt" />
              Automotive repair & servicing - North Somerset
            </motion.p>

            <h1 className="text-[clamp(3.2rem,8.5vw,7rem)] font-black italic uppercase leading-[0.92] tracking-tighter">
              {["Precision", "in every", "repair."].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    custom={i}
                    variants={heroLine}
                    initial="hidden"
                    animate="show"
                    className={`block ${i === 0 ? "text-white" : i === 1 ? "text-stroke" : "text-electric"}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
            >
              Premium servicing, dealer-level diagnostics and expert mechanical
              repairs for drivers in Weston-super-Mare, Clevedon, Portishead,
              Nailsea and across North Somerset.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#book"
                data-testid="hero-book-button"
                onClick={(e) => {
                  e.preventDefault();
                  window.__lenis ? window.__lenis.scrollTo("#book") : document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-electric px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#0053D8]"
              >
                Book your slot
              </a>
              <a
                href={SITE.phoneHref}
                data-testid="hero-call-button"
                className="flex items-center gap-2.5 border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:border-volt hover:text-volt"
              >
                <Phone size={16} /> {SITE.phoneDisplay}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
            className="lg:col-span-5"
            id="book"
          >
            <div className="border border-white/15 bg-black/70 p-6 backdrop-blur-md sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-volt">Online booking</p>
              <h2 className="mt-2 text-2xl font-black italic uppercase">Book in under a minute</h2>
              <div className="mt-6">
                <BookingForm />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <MarqueeBand />

      {/* ---------- SERVICE BENTO ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32" data-testid="home-services-bento">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={<>Eight specialties.<br />One standard.</>}
          />
          <Reveal delay={0.1}>
            <Link
              to="/services"
              data-testid="home-all-services-link"
              className="group inline-flex items-center gap-2 border-b-2 border-electric pb-1 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:text-volt"
            >
              All services
              <ChevronRight size={16} className="transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[230px]">
          <BentoCard service={SERVICES[0]} index={0} className="sm:col-span-2 lg:row-span-2 min-h-[280px] lg:min-h-0" />
          <BentoCard service={SERVICES[1]} index={1} className="lg:col-span-2 min-h-[230px] lg:min-h-0" />
          <BentoCard service={SERVICES[3]} index={2} className="min-h-[230px] lg:min-h-0" />
          <BentoCard service={SERVICES[4]} index={3} className="min-h-[230px] lg:min-h-0" />
          <BentoCard service={SERVICES[2]} index={4} className="min-h-[230px] lg:min-h-0" />
          <BentoCard service={SERVICES[5]} index={5} className="min-h-[230px] lg:min-h-0" />
          <BentoCard service={SERVICES[6]} index={6} className="lg:col-span-2 min-h-[230px] lg:min-h-0" />
          <BentoCard service={SERVICES[7]} index={7} className="lg:col-span-2 min-h-[230px] lg:min-h-0" />
          <Reveal delay={0.1} className="lg:col-span-2">
            <Link
              to="/booking"
              data-testid="home-bento-cta"
              className="card-glow group flex h-full min-h-[230px] flex-col justify-between bg-electric p-7 lg:min-h-0"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest2 text-black/60">Not sure what you need?</p>
              <div>
                <h3 className="text-2xl font-black italic uppercase text-black sm:text-3xl">
                  Tell us the symptoms.<br />We'll find the fault.
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-black">
                  Book a diagnostic visit
                  <ChevronRight size={16} className="transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- WHY US ---------- */}
      <section className="border-y border-white/10 bg-carbon">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-24 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-32">
          <Reveal>
            <div className="relative">
              <img
                src={IMAGES.mechanical}
                alt="RevTech Autos technician carrying out mechanical repairs"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-5 -right-3 hidden border border-electric bg-night px-6 py-4 sm:block lg:-right-5">
                <p className="text-xs font-bold uppercase tracking-widest text-volt">Every make. Every model.</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why RevTech" title={<>A workshop built on<br />straight answers.</>} />
            <div className="mt-10 flex flex-col">
              {WHY_POINTS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="flex gap-6 border-b border-white/10 py-6 first:pt-0">
                    <span className="font-black italic text-electric">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-bold uppercase tracking-wide">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-smoketext">{p.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- REVIEWS ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32" data-testid="home-reviews">
        <SectionHeading
          eyebrow="Word of mouth"
          title={<>Reviews, the honest way.</>}
          sub="We would rather show you nothing than invented praise. Genuine customer reviews will be published here as our North Somerset customers share them - not a single word before that."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="card-glow relative flex h-full flex-col justify-between border border-white/10 bg-steel p-7" data-testid={`review-placeholder-card-${i + 1}`}>
                <svg viewBox="0 0 24 24" className="absolute right-5 top-5 h-10 w-10 fill-white/5" aria-hidden="true">
                  <path d="M9.5 8C7 8 5 10 5 12.5S7 17 9.5 17c.4 0 .8-.05 1.2-.15C10 18.5 8.8 19.5 7.5 20l1 1.5c3.2-1.3 5.5-4.5 5.5-8.5C14 10 12 8 9.5 8zm9 0C16 8 14 10 14 12.5S16 17 18.5 17c.4 0 .8-.05 1.2-.15-.7 1.65-1.9 2.65-3.2 3.15l1 1.5c3.2-1.3 5.5-4.5 5.5-8.5C23 10 21 8 18.5 8z" />
                </svg>
                <div>
                  <StarRow />
                  <p className="mt-5 text-sm italic leading-relaxed text-smoketext">
                    Reserved for a real RevTech Autos customer. When genuine reviews come in,
                    they will appear here word for word.
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="inline-block h-8 w-8 bg-electric/20" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-silver">Awaiting first review</p>
                    <p className="text-xs text-zinc-500">Verified customer - North Somerset</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CTA BAND ---------- */}
      <section className="diagonal-cut bg-electric text-black">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-24 lg:flex-row lg:items-center lg:px-8">
          <Reveal>
            <h2 className="max-w-2xl text-4xl font-black italic uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              Ready to book<br />your car in?
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4 sm:flex-row">
            <Link
              to="/booking"
              data-testid="home-cta-book-button"
              className="bg-night px-8 py-4 text-center text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#1a1a1a]"
            >
              Book online
            </Link>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="home-cta-whatsapp-button"
              className="flex items-center justify-center gap-2 border-2 border-black px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-colors duration-150 hover:bg-black hover:text-white"
            >
              <MessageCircle size={16} /> WhatsApp us
            </a>
          </Reveal>
        </div>
      </section>

      {/* ---------- CONTACT / MAP STRIP ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32" data-testid="home-contact-strip">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Find us" title={<>Serving all of<br />North Somerset.</>} />
            <div className="mt-10 flex flex-col gap-6 text-sm">
              <Reveal className="flex items-start gap-4">
                <MapPin size={20} className="mt-0.5 shrink-0 text-electric" />
                <div>
                  <p className="font-bold uppercase tracking-wide text-white">Workshop</p>
                  <p className="mt-1 text-smoketext">North Somerset, United Kingdom. Exact workshop address is confirmed with every booking.</p>
                </div>
              </Reveal>
              <Reveal delay={0.05} className="flex items-start gap-4">
                <Phone size={20} className="mt-0.5 shrink-0 text-electric" />
                <div>
                  <p className="font-bold uppercase tracking-wide text-white">Call or WhatsApp</p>
                  <a href={SITE.phoneHref} data-testid="home-strip-phone-link" className="mt-1 block text-smoketext transition-colors duration-150 hover:text-white">{SITE.phoneDisplay}</a>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="flex items-start gap-4">
                <MessageCircle size={20} className="mt-0.5 shrink-0 text-electric" />
                <div>
                  <p className="font-bold uppercase tracking-wide text-white">Email</p>
                  <a href={`mailto:${SITE.email}`} data-testid="home-strip-email-link" className="mt-1 block text-smoketext transition-colors duration-150 hover:text-white">{SITE.email}</a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <Link
                  key={a.slug}
                  to={`/areas/${a.slug}`}
                  data-testid={`home-area-chip-${a.slug}`}
                  className="border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-silver transition-colors duration-150 hover:border-electric hover:text-white"
                >
                  {a.name}
                </Link>
              ))}
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="h-[380px] border border-white/10 lg:h-full lg:min-h-[460px]">
              <iframe
                title="RevTech Autos service area map - North Somerset"
                src={mapEmbedUrl("North Somerset, UK")}
                className="map-dark h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="home-map-embed"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
