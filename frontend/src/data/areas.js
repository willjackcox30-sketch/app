import { mapEmbedUrl } from "./site";

export const AREAS = [
  {
    slug: "weston-super-mare",
    name: "Weston-super-Mare",
    shortDesc:
      "Car servicing, diagnostics and repairs for Weston-super-Mare drivers, from our North Somerset workshop.",
    metaTitle: "Car Servicing & Repairs Weston-super-Mare | RevTech Autos",
    metaDesc:
      "Trusted car servicing, brake repairs, engine diagnostics and clutch work for Weston-super-Mare drivers. Book online with RevTech Autos - North Somerset's premium workshop.",
    intro:
      "Weston-super-Mare drivers know that salt air and coastal roads are hard on cars - brakes, exhausts and underbodies take more punishment here than almost anywhere. RevTech Autos provides Weston-super-Mare motorists with premium servicing, honest diagnostics and expert mechanical repairs, with a booking process that takes less than a minute.",
    intro2:
      "Whether you commute along the M5, run a business van, or keep a weekend car you care about, we look after it like it is our own. Book online and we will confirm your appointment quickly.",
    mapQuery: "Weston-super-Mare, North Somerset, UK",
  },
  {
    slug: "clevedon",
    name: "Clevedon",
    shortDesc:
      "Premium car servicing and mechanical repairs for Clevedon motorists - book online in under a minute.",
    metaTitle: "Car Servicing & Repairs Clevedon | RevTech Autos",
    metaDesc:
      "Car servicing, engine diagnostics, brake and clutch repairs for Clevedon drivers. Expert workshop serving Clevedon and North Somerset. Book your appointment online today.",
    intro:
      "From the seafront to the hills, Clevedon's lanes put their own demands on a car - steep pulls, tight corners and stop-start town driving. Clevedon motorists trust RevTech Autos for servicing to manufacturer schedules, accurate diagnostics and repairs done right the first time.",
    intro2:
      "Our online booking means you can arrange everything from home, and our workshop is an easy drive from Clevedon with clear updates while your car is with us.",
    mapQuery: "Clevedon, North Somerset, UK",
  },
  {
    slug: "portishead",
    name: "Portishead",
    shortDesc:
      "Engine diagnostics, servicing and repairs for Portishead drivers - honest quotes, quality work.",
    metaTitle: "Car Servicing & Repairs Portishead | RevTech Autos",
    metaDesc:
      "Portishead car servicing, engine diagnostics, mechanical and brake repairs from RevTech Autos. Premium independent workshop serving Portishead and North Somerset. Book online.",
    intro:
      "Portishead drivers commute hard - marina to motorway, and back again. That is why Portishead customers choose RevTech Autos for manufacturer-schedule servicing, dealer-level diagnostics without dealer prices, and mechanical repairs backed by clear quotes before any work begins.",
    intro2:
      "Book online in under a minute, drop the car to us, and get straightforward updates on what we find. It is how garage work should be done.",
    mapQuery: "Portishead, North Somerset, UK",
  },
  {
    slug: "nailsea",
    name: "Nailsea",
    shortDesc:
      "Car servicing, brake repairs and diagnostics for Nailsea motorists, from RevTech Autos North Somerset.",
    metaTitle: "Car Servicing & Repairs Nailsea | RevTech Autos",
    metaDesc:
      "Nailsea car servicing, brake repairs, clutch work and engine diagnostics from RevTech Autos. Honest advice and expert workmanship for Nailsea and North Somerset drivers. Book online.",
    intro:
      "Nailsea families and commuters rely on their cars every day, and few things cost more than an unreliable one. Nailsea customers use RevTech Autos for regular servicing that prevents breakdowns, brake work they can trust, and diagnostics that find the real fault rather than the expensive one.",
    intro2:
      "We keep Nailsea drivers on the road with clear reporting, quality parts and a booking process that fits around your week.",
    mapQuery: "Nailsea, North Somerset, UK",
  },
  {
    slug: "north-somerset",
    name: "North Somerset",
    shortDesc:
      "Premium car servicing, diagnostics and repairs across the whole of North Somerset - one workshop, every make.",
    metaTitle: "Car Garage North Somerset | Servicing, Diagnostics & Repairs | RevTech Autos",
    metaDesc:
      "RevTech Autos serves Weston-super-Mare, Clevedon, Portishead, Nailsea and all of North Somerset with premium car servicing, engine diagnostics and mechanical repairs. Book online.",
    intro:
      "RevTech Autos is North Somerset's premium independent workshop. From Weston-super-Mare to Portishead, Clevedon to Nailsea and every village in between, drivers bring us their cars for servicing to manufacturer schedules, honest engine diagnostics, and mechanical work done to a standard we would accept on our own vehicles.",
    intro2:
      "Book online in under a minute, or call us to talk through what your car needs. We serve the whole of North Somerset from our base in the county.",
    mapQuery: "North Somerset, UK",
  },
];

export const areaBySlug = (slug) => AREAS.find((a) => a.slug === slug);

export const areaMapUrl = (area) => mapEmbedUrl(area.mapQuery);
