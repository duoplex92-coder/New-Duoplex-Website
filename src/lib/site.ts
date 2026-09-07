export const SITE_URL = "https://www.duoplex.pro";
export const SITE_NAME = "Duoplex";
export const SITE_TITLE = "Duoplex — Digitalize, Automate & Grow Your Business";
export const SITE_DESCRIPTION =
  "Duoplex builds high-converting websites, deploys AI voice agents and workflow automation, and grows your sales with AI search optimization (AEO) and full-service Amazon management.";
export const CONTACT_EMAIL = "team@duoplex.pro";

/** Public social profiles — used for Organization sameAs and link building. */
export const SOCIAL_PROFILES = [
  "https://x.com/Duoplex92",
  "https://www.instagram.com/duoplex92/",
  "https://www.linkedin.com/company/duoplex/",
  "https://www.facebook.com/profile.php?id=61558243211921",
];

/** Content freshness stamp surfaced in structured data. Update on meaningful edits. */
export const CONTENT_UPDATED = "2026-09-07";

/** Sitewide Organization + WebSite JSON-LD, rendered once in the root layout. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/black-logo.svg`,
      },
      description:
        "Duoplex is a digital product and growth studio offering AI voice agents (24/7 AI receptionists), AI workflow automation on n8n and Make, AI search optimization (AEO/GEO), UI/UX design, web development, and full-service Amazon growth management for businesses in the USA and worldwide.",
      email: CONTACT_EMAIL,
      sameAs: SOCIAL_PROFILES,
      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT_EMAIL,
        contactType: "sales",
        availableLanguage: ["English"],
      },
      knowsAbout: [
        "AI voice agents",
        "AI receptionists",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "AI workflow automation",
        "n8n and Make automation",
        "AI agents and LLM integration",
        "UI/UX design",
        "Next.js web development",
        "Amazon marketplace management",
        "Amazon PPC",
        "e-commerce growth",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

/** Serialize JSON-LD safely for a <script> tag (escapes `<` per Next.js guidance). */
export function jsonLdString(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
