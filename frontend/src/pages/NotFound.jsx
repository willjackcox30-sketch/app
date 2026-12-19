import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found | RevTech Autos" description="The page you are looking for does not exist. Book a service or explore our car repair services across North Somerset." path="/404" />
      <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
        <p className="text-[clamp(5rem,16vw,10rem)] font-black italic leading-none tracking-tighter">
          <span className="text-stroke">404</span>
        </p>
        <h1 className="text-2xl font-black italic uppercase sm:text-3xl">Wrong turn.</h1>
        <p className="max-w-md text-sm leading-relaxed text-smoketext">
          That page does not exist - but your booking does. Head back and we will get your car looked after.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" data-testid="notfound-home-button" className="bg-electric px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:bg-[#3D6241]">
            Back to home
          </Link>
          <Link to="/booking" data-testid="notfound-booking-button" className="border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors duration-150 hover:border-volt hover:text-volt">
            Book a service
          </Link>
        </div>
      </section>
    </>
  );
}
