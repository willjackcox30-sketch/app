import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { SITE } from "@/data/site";
import Home from "@/pages/Home";
import ServicesIndex from "@/pages/ServicesIndex";
import ServicePage from "@/pages/ServicePage";
import AreasIndex from "@/pages/AreasIndex";
import AreaPage from "@/pages/AreaPage";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Booking from "@/pages/Booking";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/NotFound";

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);
  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-night p-8 text-center">
          <p className="font-display text-2xl font-black italic uppercase">Something went wrong</p>
          <p className="text-smoketext">Please refresh the page. If the problem persists, contact us on {SITE.phoneDisplay}.</p>
          <button
            data-testid="error-reload-button"
            onClick={() => window.location.reload()}
            className="bg-electric px-6 py-3 text-sm font-bold uppercase tracking-wider text-white"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function SiteLayout() {
  return (
    <div className="min-h-screen bg-night font-display text-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function App() {
  const basename =
    process.env.NODE_ENV === "production" && process.env.PUBLIC_URL
      ? new URL(process.env.PUBLIC_URL, window.location.origin).pathname.replace(/\/$/, "")
      : undefined;

  return (
    <ErrorBoundary>
      <BrowserRouter basename={basename}>
        <SmoothScroll />
        <ScrollToTop />
        <Routes>
          <Route path="/admin" element={<Admin />} />
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesIndex />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/areas" element={<AreasIndex />} />
            <Route path="/areas/:slug" element={<AreaPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        <Toaster theme="dark" position="bottom-left" richColors />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
