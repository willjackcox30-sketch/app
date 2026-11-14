# RevTech Autos — PRD

## Original problem statement
Build a premium automotive repair and servicing website for RevTech Autos, based in North Somerset, UK. Modern, sporty visual direction with black and electric blue palette, bold contemporary typography, crisp layouts, high-performance automotive imagery. Home page with strong booking CTA, service highlights, customer reviews, contact info; Services page covering general car servicing, engine diagnostics, mechanical repairs, brake repairs, clutch and gearbox repairs, vehicle inspections, engine replacement, trade work; About and Contact pages. Online appointment booking request form, general contact form, WhatsApp access, Google Maps section for North Somerset. Responsive, SEO-friendly, booking submissions structured to be received and managed.
User additions: both saved enquiries AND email alerts; realistic placeholders for contact details; placeholder map pin; standard booking fields; local SEO targeting Weston-super-Mare, Clevedon, Portishead, Nailsea + wider North Somerset with per-area landing pages and dedicated SEO service pages; natural local keywords, titles, meta descriptions, structured data, internal links, booking CTAs; black/silver/electric-blue branding; do NOT invent business addresses, phone numbers, opening hours or customer reviews.

## Architecture
- React 19 (CRA/craco) + Tailwind + framer-motion + lenis + sonner; FastAPI + Motor/MongoDB; Emergent managed Resend email proxy; JWT httpOnly-cookie admin auth (bcrypt, brute-force lockout).
- Backend: POST /api/booking, POST /api/contact, /api/admin/{login,refresh,logout,me,enquiries,PATCH status}; admin seeded from env on startup; enquiry email alerts to OWNER_EMAIL.
- Frontend: react-router pages — Home (kinetic hero + booking widget, marquee, bento, why-us, honest review placeholders, CTA band, map strip), Services index, 8 service detail pages (template), Areas index, 5 area landing pages (template), About, Contact (forms + WhatsApp + dark-styled Google Maps embed), Booking, Admin (login + enquiries dashboard), 404.
- SEO: per-page title/meta/canonical/OG + JSON-LD (AutoRepair, Service, FAQPage, BreadcrumbList), robots.txt, sitemap.xml, internal linking (footer + cross-links).

## Done (2026-11-14)
- All pages, forms, admin dashboard, auth, seeding, email integration (proxy verified deliverable; alerts parked on placeholder recipient), full API chain tested via curl; desktop + mobile screenshots verified.
- Custom domain wired: https://www.revtechautos.com in canonical, og:url, sitemap.xml, robots.txt (with explicit AI-crawler group), JSON-LD; llms.txt + og-image.jpg share card added.
- Rebrand to owner assets (2026-11-14): real REVTECH AUTOS logo (public/logo.png, mix-blend-screen on dark), palette resampled from logo (electric #0881F4, volt #21B3FA, deep hover #0053D8), brand-matched favicon, og share image.

## Backlog
- P0: Confirm final business phone (owner: "business number later date" - placeholder 07700 900123 stays) and email display address. Alert inbox live: revtechautos@hotmail.com (owner-confirmed, tested).
- Done (2026-11-14): real workshop address wired from owner's Google Maps place - Stonebridge Farm, Hewish, Weston-super-Mare, BS24 6SQ: map pin embed, contact/home/footer address, JSON-LD full PostalAddress + hasMap, llms.txt.
- Done (2026-11-14): Google Search Console verification tag wired via REACT_APP_GOOGLE_SITE_VERIFICATION (frontend env, CRA %VAR% interpolation in public/index.html) - owner submitted token via secrets card, auto-cleaned from full-tag paste; verified in served HTML. Owner verified domain in GSC and submitted sitemap.xml; live site confirmed serving tag on all paths (deployer RCA 2026-11-14). Opening hours: site links to the Google listing (Google blocks automated reads; owner points to Google) - no fabricated hours in schema.
- Done (2026-11-14): real phone 07348 442302 (owner-confirmed) wired into all CTAs, WhatsApp deep link and JSON-LD telephone; placeholder footer note replaced.
- Done (2026-11-14): booking diary added - admin month-view diary tab (day counts, click day to manage appointments, status inline), customer booking lookup on /booking (reference + vehicle reg -> live status), and availability hint in the booking form (new public GET /api/availability, GET /api/booking/lookup; bookings.vehicle_reg normalised + indexed; verified end to end with browser flows).
- Done (2026-11-14): booking lookup moved INTO the BookingForm component (collapsible "Already booked? Check your booking" toggle under the form and after success) so it appears on every page with a booking form - home hero, all 8 service pages, all 5 area pages and /booking; duplicate standalone panel removed from /booking.
- Done (2026-11-14): installable PWA - manifest.json, app icons 192/512 (logo on black), apple-touch-icon.png, service worker (static-asset cache, network-first pages, /api bypass), SW registration; admin dashboard mobile overflow fixed (header wraps, tabs wrap). Verified: no horizontal overflow at 390px, SW registered.
- P1: Real customer reviews section fill-in; opening hours once provided; Google Business Profile link; Facebook page URL for sameAs (page exists per owner posters).
- P2: Booking confirmation email to customer; admin enquiry notes; photo upload for damage.
