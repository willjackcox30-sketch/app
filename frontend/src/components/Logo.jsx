const Logo = ({ className = "", imgClass = "h-11 sm:h-12" }) => (
  <img
    src="/logo.png"
    alt="RevTech Autos — Mechanical Repairs, Diagnostics, Servicing"
    className={`${imgClass} w-auto mix-blend-screen select-none ${className}`}
    draggable="false"
  />
);

export const LogoMark = ({ className = "h-9 w-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <g transform="skewX(-8) translate(20,0)">
      <path
        d="M14 12 h13.5 c6.8 0 11.5 4.1 11.5 10 0 4.6-2.7 7.7-7 8.9L42 52 h-9.4 L24 31.6 h-1.6 V52 H14 Z M22.4 24.4 h4.4 c2.7 0 4.3-1.2 4.3-3.2 0-2.1-1.6-3.3-4.3-3.3 h-4.4 Z"
        fill="url(#rt-grad)"
      />
    </g>
    <g fill="none" stroke="#0881F4" strokeWidth="3.4" strokeLinecap="square">
      <path d="M9 20 h10" />
      <path d="M6 28 h13" />
      <path d="M9 36 h10" />
    </g>
    <defs>
      <linearGradient id="rt-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#21B3FA" />
        <stop offset="1" stopColor="#0881F4" />
      </linearGradient>
    </defs>
  </svg>
);

export default Logo;
