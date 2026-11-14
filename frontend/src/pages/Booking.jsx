import { Phone, MessageCircle, ClipboardList, CalendarCheck, Wrench } from "lucide-react";
import { SEO, autoRepairSchema } from "../components/SEO";
import { Reveal, SectionHeading } from "../components/Reveal";
import BookingForm from "../components/BookingForm";
import BookingLookup from "../components/BookingLookup";
import { SITE } from "../data/site";

const STEPS = [
  {
    icon: ClipboardList,
    title: "1. Send the request",
    body: "Fill in the form with your car, the service you need and when suits you. It takes under a minute.",
  },
  {
    icon: CalendarCheck,
    title: "2. We confirm the slot",
    body: "We confirm your exact appointment time by phone or email, and flag anything the car specifically needs.",
  },
  {
    icon: Wrench,
    title: "3. The work, done properly",
    body: "Bring the car in and we take it from there - with a clear quote before any work beyond the booking begins.",
  },
];

export default function Booking() {
  return (
    <>
      <SEO
        title="Book a Service Online | RevTech Autos North Somerset"
        description="Request your car service, repair or diagnostic appointment online with RevTech Autos. Serving Weston-super-Mare, Clevedon, Portishead, Nailsea and North Somerset."
        path="/booking"
        jsonLd={autoRepairSchema}
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-8 lg:pt-40" data-testid="booking-page">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Online booking"
              title={<>Book your<br />slot now.</>}
              sub="Send an appointment request and we will confirm your exact time by phone or email. Urgent? Call or WhatsApp the workshop directly."
            />

            <div className="mt-10 flex flex-col gap-4">
              <Reveal className="flex items-center gap-4">
                <a
                  href={SITE.phoneHref}
                  data-testid="booking-page-phone-button"
                  className="flex flex-1 items-center justify-center gap-2.5 bg-electric px-6 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#0053D8]"
                >
                  <Phone size={16} /> Call {SITE.phoneDisplay}
                </a>
              </Reveal>
              <Reveal delay={0.05} className="flex items-center gap-4">
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="booking-page-whatsapp-button"
                  className="flex flex-1 items-center justify-center gap-2.5 border border-white/20 px-6 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:border-volt hover:text-volt"
                >
                  <MessageCircle size={16} /> WhatsApp the workshop
                </a>
              </Reveal>
            </div>

            <div className="mt-14 flex flex-col gap-8">
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08} className="flex gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-steel">
                    <s.icon size={18} className="text-electric" />
                  </span>
                  <div>
                    <h3 className="font-bold uppercase tracking-wide">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-smoketext">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15} className="mt-12">
              <BookingLookup />
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <div className="border border-white/10 bg-steel p-6 sm:p-10" data-testid="booking-page-form-panel">
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
