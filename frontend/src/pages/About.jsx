import { Link } from "react-router-dom";
import { Check, ChevronRight, Gauge, Handshake, ShieldCheck, Wrench } from "lucide-react";
import { SEO, autoRepairSchema } from "../components/SEO";
import { Reveal, SectionHeading } from "../components/Reveal";
import { IMAGES } from "../data/site";

const VALUES = [
  {
    icon: Gauge,
    title: "Precision first",
    body: "Measured, tested and torqued to specification - never guessed. The car leaves the workshop the way its maker intended.",
  },
  {
    icon: Handshake,
    title: "Honest advice",
    body: "If your car does not need the work, we will tell you. If it needs something else entirely, we will show you why.",
  },
  {
    icon: ShieldCheck,
    title: "Quality without shortcuts",
    body: "OEM or equivalent-quality parts and manufacturer repair procedures on every job, however small.",
  },
  {
    icon: Wrench,
    title: "Proper diagnostics",
    body: "Equipment and experience together - we trace faults to their root cause instead of swapping parts at your expense.",
  },
];

const STANDARDS = [
  "Clear written quotes before any work is approved",
  "Removed parts available for inspection on request",
  "Service schedules followed to manufacturer specification",
  "Plain-English explanations of every finding",
  "Updates while your car is with us - you are never left guessing",
];

export default function About() {
  return (
    <>
      <SEO
        title="About RevTech Autos | Independent Car Workshop in North Somerset"
        description="RevTech Autos is a premium independent workshop serving Weston-super-Mare, Clevedon, Portishead and Nailsea with honest servicing, diagnostics and repairs. Meet the standard we work to."
        path="/about"
        jsonLd={autoRepairSchema}
      />

      <section className="grain relative overflow-hidden border-b border-white/10 bg-carbon">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
          <SectionHeading
            eyebrow="About us"
            title={<>RevTech Autos,<br />built on straight answers.</>}
            sub="A premium independent workshop for drivers across North Somerset who want main-dealer standards without main-dealer theatre."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <img
                src={IMAGES.about}
                alt="The RevTech Autos approach to car care"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-5 -right-3 hidden border border-electric bg-night px-6 py-4 sm:block lg:-right-5">
                <p className="text-xs font-bold uppercase tracking-widest text-volt">North Somerset, UK</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="The workshop" title={<>The standard we<br />work to.</>} />
            <Reveal className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-silver">
              <p>
                RevTech Autos exists for one reason: North Somerset drivers deserved a workshop
                that treats their cars - and them - with more respect. Too many garages hide
                behind jargon, inflate bills and hand back cars with the same fault they went in with.
              </p>
              <p>
                We do the opposite. Correct diagnostic equipment, manufacturer procedures,
                quality parts and a conversation you can actually follow. Whether it is a routine
                service on a family hatchback or a complete engine replacement on a performance car,
                the same discipline applies.
              </p>
              <p>
                From our base in North Somerset we look after drivers in Weston-super-Mare,
                Clevedon, Portishead, Nailsea and everywhere between - all makes, all models,
                all welcome.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <ul className="flex flex-col gap-3">
                {STANDARDS.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm leading-relaxed text-silver">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-electric/20">
                      <Check size={12} className="text-electric" strokeWidth={3} />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-carbon">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <SectionHeading eyebrow="What we stand for" title={<>Four rules,<br />no exceptions.</>} />
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card-glow h-full border border-white/10 bg-steel p-8" data-testid={`about-value-card-${i + 1}`}>
                  <v.icon size={26} className="text-electric" />
                  <h3 className="mt-6 text-lg font-black italic uppercase">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-smoketext">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-16">
            <Link
              to="/booking"
              data-testid="about-cta-button"
              className="group inline-flex items-center gap-2 bg-electric px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#3D6241]"
            >
              Book your car in
              <ChevronRight size={16} className="transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
