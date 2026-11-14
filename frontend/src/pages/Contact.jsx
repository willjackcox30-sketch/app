import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, ChevronRight } from "lucide-react";
import { SEO, autoRepairSchema } from "../components/SEO";
import { Reveal, SectionHeading } from "../components/Reveal";
import ContactForm from "../components/ContactForm";
import { AREAS } from "../data/areas";
import { SITE, mapEmbedUrl } from "../data/site";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact RevTech Autos | Book a Repair in North Somerset"
        description="Call, WhatsApp, email or message RevTech Autos - premium car servicing and repairs in Weston-super-Mare, Clevedon, Portishead, Nailsea and North Somerset."
        path="/contact"
        jsonLd={autoRepairSchema}
      />

      <section className="grain relative overflow-hidden border-b border-white/10 bg-carbon">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
          <SectionHeading
            eyebrow="Contact"
            title={<>Talk to the<br />workshop directly.</>}
            sub="Booking, advice or a second opinion - reach us however suits you. Calls and WhatsApp messages reach the workshop, not a call centre."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Details" title={<>Every way in.</>} />
            <div className="mt-10 flex flex-col gap-8">
              <Reveal className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-steel">
                  <Phone size={18} className="text-electric" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-smoketext">Phone</p>
                  <a href={SITE.phoneHref} data-testid="contact-page-phone-link" className="mt-1 block text-xl font-black italic text-white transition-colors duration-150 hover:text-volt">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.05} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-steel">
                  <MessageCircle size={18} className="text-electric" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-smoketext">WhatsApp</p>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-page-whatsapp-link"
                    className="mt-1 block text-xl font-black italic text-white transition-colors duration-150 hover:text-volt"
                  >
                    Message us on WhatsApp
                  </a>
                  <p className="mt-1 text-xs text-zinc-500">Send photos of the fault or warning lights - it helps us diagnose faster.</p>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-steel">
                  <Mail size={18} className="text-electric" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-smoketext">Email</p>
                  <a href={`mailto:${SITE.email}`} data-testid="contact-page-email-link" className="mt-1 block text-xl font-black italic text-white transition-colors duration-150 hover:text-volt">
                    {SITE.email}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.15} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-steel">
                  <MapPin size={18} className="text-electric" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-smoketext">Workshop</p>
                  <p className="mt-1 text-sm leading-relaxed text-silver">
                    Stonebridge Farm, Hewish,
                    Weston-super-Mare, BS24 6SQ. We serve Weston-super-Mare, Clevedon,
                    Portishead, Nailsea and the whole of North Somerset from here.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="mt-12">
              <div className="border border-electric/40 bg-electric/10 p-6">
                <p className="text-sm leading-relaxed text-silver">
                  Ready to book rather than ask? Use the{" "}
                  <Link to="/booking" data-testid="contact-to-booking-link" className="font-bold text-volt underline underline-offset-4 hover:text-white">
                    online booking form
                  </Link>{" "}
                  and we will confirm your slot by phone or email.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <div className="border border-white/10 bg-steel p-7 sm:p-10" data-testid="contact-form-panel">
              <h2 className="text-2xl font-black italic uppercase">Send a message</h2>
              <p className="mt-2 text-sm text-smoketext">We aim to reply within one working day.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-carbon" data-testid="contact-map-section">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Find the workshop"
            title={<>Stonebridge Farm,<br />Hewish.</>}
            sub="The pin below is our workshop. Book online and we will confirm your visit - directions from Weston-super-Mare, Clevedon, Portishead and Nailsea are all easy runs from the A370."
          />
          <Reveal delay={0.06} className="mt-8">
            <div className="flex flex-wrap items-center gap-4 border border-white/10 bg-steel px-6 py-5" data-testid="contact-hours-block">
              <span className="text-xs font-bold uppercase tracking-widest2 text-electric">Opening hours</span>
              <p className="text-sm text-silver">
                Our up-to-date opening hours live on our Google listing - check today's times there, or message us and we'll confirm.
              </p>
              <a
                href={SITE.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-hours-google-link"
                className="ml-auto border border-electric px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-electric"
              >
                View hours on Google
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <div className="h-[420px] border border-white/10">
              <iframe
                title="RevTech Autos workshop map - Stonebridge Farm, Hewish, Weston-super-Mare BS24 6SQ"
                src={mapEmbedUrl(SITE.mapQuery)}
                className="map-dark h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="contact-map-embed"
              />
            </div>
            <a
              href={SITE.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-open-in-maps-link"
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-volt transition-colors duration-150 hover:text-white"
            >
              Open in Google Maps
              <MapPin size={13} />
            </a>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-2">
            {AREAS.map((a) => (
              <Link
                key={a.slug}
                to={`/areas/${a.slug}`}
                data-testid={`contact-area-chip-${a.slug}`}
                className="flex items-center gap-1.5 border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-silver transition-colors duration-150 hover:border-electric hover:text-white"
              >
                {a.name}
                <ChevronRight size={12} className="text-electric" />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
