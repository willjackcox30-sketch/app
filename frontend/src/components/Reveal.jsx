import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export const Reveal = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.7, ease: EASE, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, className = "" }) => (
  <p className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-widest2 text-electric ${className}`}>
    <span className="inline-block h-px w-8 bg-electric" />
    {children}
  </p>
);

export const SectionHeading = ({ eyebrow, title, sub, className = "" }) => (
  <div className={className}>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 className="text-3xl font-black italic uppercase leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl">
      {title}
    </h2>
    {sub && <p className="mt-5 max-w-2xl text-base leading-relaxed text-smoketext sm:text-lg">{sub}</p>}
  </div>
);

export const StarRow = ({ className = "" }) => (
  <div className={`flex gap-1 ${className}`} aria-label="5 star rating placeholder">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-electric" aria-hidden="true">
        <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
      </svg>
    ))}
  </div>
);
