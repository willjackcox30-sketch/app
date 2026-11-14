import { useEffect } from "react";
import { SITE } from "../data/site";

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export const SEO = ({ title, description, path = "/", ogType = "website", jsonLd }) => {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : "";
  useEffect(() => {
    const url = `${SITE.siteUrl}${path === "/" ? "" : path}`;
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", url);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertLink("canonical", url);
    let script;
    if (jsonLdKey) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-page-schema", "true");
      script.text = jsonLdKey;
      document.head.appendChild(script);
    }
    return () => {
      if (script) script.remove();
      document.querySelectorAll('script[data-page-schema="true"]').forEach((s) => s.remove());
    };
  }, [title, description, path, ogType, jsonLdKey]);
  return null;
};

export const autoRepairSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: SITE.name,
  description: SITE.description,
  url: SITE.siteUrl,
  telephone: "+447348442302",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Stonebridge Farm, Hewish",
    addressLocality: "Weston-super-Mare",
    addressRegion: "North Somerset",
    postalCode: "BS24 6SQ",
    addressCountry: "GB",
  },
  email: SITE.email,
  hasMap: "https://www.google.com/maps/place/Revtech+Autos,+Stonebridge+farm,+Hewish,+Weston-super-Mare+BS24+6SQ",
  areaServed: [...SITE.towns, "North Somerset"],
  knowsAbout: [
    "Car servicing",
    "Engine diagnostics",
    "Mechanical repairs",
    "Brake repairs",
    "Clutch and gearbox repairs",
    "Vehicle inspections",
    "Engine replacement",
    "Trade work",
  ],
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE.siteUrl}${item.path}`,
  })),
});
