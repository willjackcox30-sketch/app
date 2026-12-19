export const SITE = {
  name: "RevTech Autos",
  legalName: "RevTech Autos",
  siteUrl: "https://www.revtechautos.com",
  tagline: "Precision care for performance cars",
  description:
    "Premium car servicing, engine diagnostics and mechanical repairs across Weston-super-Mare, Clevedon, Portishead, Nailsea and the wider North Somerset area.",
  phoneDisplay: "+44 7824 638172",
  phoneE164: "+447824638172",
  phoneHref: "tel:+447824638172",
  whatsapp: "https://wa.me/447824638172?text=Hi%20RevTech%20Autos%2C%20I%27d%20like%20to%20book%20my%20car%20in.",
  email: "bookings@revtechautos.com",
  addressLine1: "Stonebridge Farm, Hewish",
  addressLine2: "Weston-super-Mare, BS24 6SQ",
  addressFull: "Stonebridge Farm, Hewish, Weston-super-Mare, BS24 6SQ",
  mapsLink: "https://www.google.com/maps/place/Revtech+Autos,+Stonebridge+farm,+Hewish,+Weston-super-Mare+BS24+6SQ",
  mapQuery: "Revtech Autos, Stonebridge Farm, Hewish, Weston-super-Mare BS24 6SQ",
  location: "Stonebridge Farm, Hewish, Weston-super-Mare, BS24 6SQ",
  towns: ["Weston-super-Mare", "Clevedon", "Portishead", "Nailsea"],
};

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1788178398600-ec5e5261a280?q=80&w=2000&auto=format&fit=crop",
  servicing: "https://images.unsplash.com/photo-1539799139339-50c5fe1e2b1b?q=80&w=1600&auto=format&fit=crop",
  diagnostics: "https://images.unsplash.com/photo-1771491237225-01931a752f58?q=80&w=1600&auto=format&fit=crop",
  mechanical: "https://images.unsplash.com/photo-1619642737579-a7474bee1044?q=80&w=1600&auto=format&fit=crop",
  brakes: "https://images.unsplash.com/photo-1696494561430-de087dd0bd69?q=80&w=1600&auto=format&fit=crop",
  clutch: "https://images.unsplash.com/photo-1711199694531-e982a79ea381?q=80&w=1600&auto=format&fit=crop",
  inspections: "https://images.unsplash.com/photo-1618312980096-873bd19759a0?q=80&w=1600&auto=format&fit=crop",
  engine: "https://images.unsplash.com/photo-1702146713870-8cdd7ab983fb?q=80&w=1600&auto=format&fit=crop",
  trade: "https://images.unsplash.com/photo-1723099971299-3789db53604c?q=80&w=1600&auto=format&fit=crop",
  about: "https://images.unsplash.com/photo-1793193490408-fdfe32034991?q=80&w=1600&auto=format&fit=crop",
  contact: "https://images.unsplash.com/photo-1613214150132-9606e332d68e?q=80&w=1600&auto=format&fit=crop",
};

export const mapEmbedUrl = (query) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
