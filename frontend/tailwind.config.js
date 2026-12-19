/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        night: "#07110D",
        carbon: "#0F1B15",
        steel: "#19271F",
        edge: "#2D3C31",
        electric: "#497447",
        volt: "#C9E88A",
        silver: "#E7ECE6",
        smoketext: "#A8B3AA",
      },
      fontFamily: {
        display: ['"Exo 2"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' }
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
