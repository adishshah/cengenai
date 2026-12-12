/* Metadata + structured data builders, shared by:
     - the React pages (client-side head updates on navigation), and
     - scripts/prerender.js (static <head> for every route at build time).
   Business facts come from src/config.js — never duplicated here. */
import { CONFIG } from "@/config";
import { PAGES, PAGE_BY_SLUG } from "@/seo/pages";

export const ORIGIN = CONFIG.SITE_URL; // https://cengenai.in (no trailing slash)
export const absUrl = (path) => `${ORIGIN}${path}`;

export const SOCIAL_IMAGE = {
  url: absUrl("/og.png"),
  width: 1200,
  height: 630,
  alt: "Cengen AI — AI agents, workflow automation and ERPNext",
};

const ORG_ID = `${ORIGIN}/#organization`;
const SITE_ID = `${ORIGIN}/#website`;
const TELEPHONE = `+${CONFIG.WHATSAPP_NUMBER}`; // E.164, derived from config

export const HOME_META = {
  path: "/",
  title: "AI Automation & AI Agents in Surat, Gujarat | Cengen AI",
  description:
    "Cengen AI builds AI agents, business automation workflows, AI voice agents and ERPNext solutions for businesses in Surat, Gujarat and across India.",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  ogTitle: "Cengen AI | AI Agents, Business Automation & ERPNext — Surat, India",
  ogDescription:
    "Practical AI agents, AI voice calling agents, business process automation, ERPNext and custom software that eliminate operational friction and help businesses move faster.",
};

export const NOT_FOUND_META = {
  path: "/",
  title: "Page not found | Cengen AI",
  description: "The page you were looking for could not be found.",
  robots: "noindex, follow",
  ogTitle: "Page not found | Cengen AI",
  ogDescription: "The page you were looking for could not be found.",
};

export const pageMeta = (page) => ({
  path: page.path,
  title: page.title,
  description: page.description,
  robots: HOME_META.robots,
  ogTitle: page.title,
  ogDescription: page.description,
});

/* ---------------- structured data ---------------- */

const organizationNode = () => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Cengen AI",
  url: `${ORIGIN}/`,
  logo: {
    "@type": "ImageObject",
    url: absUrl("/assets/brand/cengen-logo-full.png"),
    width: 922,
    height: 240,
  },
  image: SOCIAL_IMAGE.url,
  description:
    "Cengen AI is an AI automation company in Surat, Gujarat, India, building AI agents, AI voice calling agents, business workflow automation, ERPNext and Frappe solutions, and custom business software.",
  email: CONFIG.BUSINESS_EMAIL,
  telephone: TELEPHONE,
  founder: { "@type": "Person", name: CONFIG.FOUNDER_NAME, jobTitle: "Founder" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: CONFIG.BUSINESS_EMAIL,
    telephone: TELEPHONE,
    areaServed: "IN",
  },
  knowsAbout: [
    "AI agents",
    "AI customer support automation",
    "AI voice calling agents",
    "AI chatbots",
    "Business process automation",
    "ERPNext",
    "Frappe Framework",
    "Custom business software",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cengen AI services",
    itemListElement: PAGES.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", "@id": `${absUrl(p.path)}#service`, name: p.serviceType, url: absUrl(p.path) },
    })),
  },
});

const websiteNode = () => ({
  "@type": "WebSite",
  "@id": SITE_ID,
  url: `${ORIGIN}/`,
  name: "Cengen AI",
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
});

export const homeGraph = () => ({
  "@context": "https://schema.org",
  "@graph": [organizationNode(), websiteNode()],
});

export const serviceGraph = (page) => {
  const url = absUrl(page.path);
  const nodes = [
    organizationNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": SITE_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: SOCIAL_IMAGE.url },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: page.navLabel, item: url },
      ],
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.serviceType,
      serviceType: page.serviceType,
      description: page.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "India" },
    },
  ];
  if (page.faqs && page.faqs.length) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": nodes };
};

export const graphFor = (path) => {
  const page = PAGES.find((p) => p.path === path);
  return page ? serviceGraph(page) : homeGraph();
};

export { PAGE_BY_SLUG };
