import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "../data/site";

const NAV_LINKS = [
  { to: "/services", label: "Services" },
  { to: "/areas", label: "Areas" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const linkCls = ({ isActive }) =>
  `relative px-1 py-2 text-sm font-semibold uppercase tracking-wider transition-colors duration-150 ${
    isActive ? "text-white" : "text-smoketext hover:text-white"
  }`;

const Underline = ({ active }) => (
  <span
    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-electric transition-transform duration-200 ease-out ${
      active ? "scale-x-100" : "scale-x-0"
    }`}
  />
);

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" data-testid="nav-logo-link" aria-label="RevTech Autos home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" data-testid="nav-desktop-links">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls} data-testid={`nav-link-${l.label.toLowerCase()}`}>
              {({ isActive }) => (
                <>
                  {l.label}
                  <Underline active={isActive} />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phoneHref}
            data-testid="nav-phone-link"
            className="flex items-center gap-2 text-sm font-bold text-silver transition-colors duration-150 hover:text-volt"
          >
            <Phone size={16} className="text-electric" />
            {SITE.phoneDisplay}
          </a>
          <Link
            to="/booking"
            data-testid="nav-book-now-button"
            className="group relative overflow-hidden bg-electric px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-[#0053D8]"
          >
            Book now
          </Link>
        </div>

        <button
          className="p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          data-testid="nav-mobile-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-night lg:hidden"
            data-testid="nav-mobile-menu"
          >
            <nav className="flex flex-col gap-1 px-5 py-6">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                >
                  <NavLink
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-2xl font-black italic uppercase tracking-tight text-white"
                    data-testid={`nav-mobile-link-${l.label.toLowerCase()}`}
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                <Link
                  to="/booking"
                  onClick={() => setOpen(false)}
                  data-testid="nav-mobile-book-button"
                  className="bg-electric px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-white"
                >
                  Book your slot
                </Link>
                <a
                  href={SITE.phoneHref}
                  data-testid="nav-mobile-phone-link"
                  className="border border-white/20 px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-white"
                >
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
