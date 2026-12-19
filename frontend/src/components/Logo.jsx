const Logo = ({ className = "", imgClass = "h-14 sm:h-16" }) => (
  <img
    src={`${process.env.PUBLIC_URL}/logo.svg`}
    alt="RevTech Autos — Mechanical Repairs, Diagnostics, Servicing"
    className={`${imgClass} w-auto select-none ${className}`}
    draggable="false"
  />
);

export const LogoMark = ({ className = "h-9 w-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M32 2 58 16v32L32 62 6 48V16L32 2Z" fill="#C9E88A" />
    <path d="m15 38 4-13q1-4 5-4h16q4 0 5 4l4 13v10h-7v-5H22v5h-7V38Z" fill="#07110D" />
    <path d="M23 26h18l3 8H20l3-8Z" fill="#C9E88A" />
    <path d="M22 40h2m16 0h2" stroke="#C9E88A" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export default Logo;
