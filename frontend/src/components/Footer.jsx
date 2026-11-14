import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "../data/site";
import { SERVICES } from "../data/services";
import { AREAS } from "../data/areas";

const FooterCol = ({ title, children }) => (
  <div>
    <p className="mb-4 text-xs font-bold uppercase tracking-widest2 text-electric">{title}</p>
    {children}
  </div>
);

const FooterLink = ({ to, children, testid }) => (
  <Link
    to={to}
    data-testid={testid}
    className="block py-1 text-sm text-smoketext transition-colors duration-150 hover:text-white"
  >
    {children}
  </Link>
);

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-carbon">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-smoketext">
              Premium car servicing, diagnostics and mechanical repairs for
              Weston-super-Mare, Clevedon, Portishead, Nailsea and the wider
              North Somerset area.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a
                href={SITE.phoneHref}
                data-testid="footer-phone-link"
                className="flex items-center gap-2.5 font-bold text-white transition-colors duration-150 hover:text-volt"
              >
                <Phone size={16} className="text-electric" /> {SITE.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                data-testid="footer-email-link"
                className="flex items-center gap-2.5 text-smoketext transition-colors duration-150 hover:text-white"
              >
                <Mail size={16} className="text-electric" /> {SITE.email}
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp-link"
                className="flex items-center gap-2.5 text-smoketext transition-colors duration-150 hover:text-white"
              >
                <MessageCircle size={16} className="text-electric" /> WhatsApp us
              </a>
              <span className="flex items-start gap-2.5 text-smoketext">
                <MapPin size={16} className="mt-0.5 text-electric" /> Stonebridge Farm, Hewish, Weston-super-Mare, BS24 6SQ
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <FooterCol title="Services">
              {SERVICES.map((s) => (
                <FooterLink key={s.slug} to={`/services/${s.slug}`} testid={`footer-service-${s.slug}`}>
                  {s.name}
                </FooterLink>
              ))}
            </FooterCol>
          </div>

          <div className="lg:col-span-3">
            <FooterCol title="Areas we serve">
              {AREAS.map((a) => (
                <FooterLink key={a.slug} to={`/areas/${a.slug}`} testid={`footer-area-${a.slug}`}>
                  Car repairs in {a.name}
                </FooterLink>
              ))}
            </FooterCol>
          </div>

          <div className="lg:col-span-2">
            <FooterCol title="Company">
              <FooterLink to="/" testid="footer-home-link">Home</FooterLink>
              <FooterLink to="/about" testid="footer-about-link">About us</FooterLink>
              <FooterLink to="/services" testid="footer-services-link">All services</FooterLink>
              <FooterLink to="/contact" testid="footer-contact-link">Contact</FooterLink>
              <FooterLink to="/booking" testid="footer-booking-link">Book online</FooterLink>
              <FooterLink to="/admin" testid="footer-admin-link">Staff login</FooterLink>
            </FooterCol>
          </div>
        </div>

        <div className="hairline mt-14" />
        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-smoketext sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} RevTech Autos. North Somerset, UK.</p>
          <p>Placeholder contact details shown - confirm final business details before launch.</p>
        </div>
      </div>
    </footer>
  );
}
