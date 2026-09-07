import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { ServiceCardsGrid } from "@/components/services/ServiceCardsGrid";
import { ServiceShowcase } from "@/components/services/ServiceShowcase";
import { ServiceLiquidGlassSection } from "@/components/services/ServiceLiquidGlassSection";
import { ServiceVideoCarouselSection } from "@/components/services/ServiceVideoCarouselSection";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { allServices } from "@/data/services";
import { SITE_URL, jsonLdString } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Duoplex.pro",
  description:
    "AI voice agents, workflow automation, AI search optimization (AEO), design, and Amazon growth — engineered as one integrated growth engine. Explore every capability Duoplex offers.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Services — Duoplex",
    description:
      "AI voice agents, workflow automation, AI search optimization (AEO), design, and Amazon growth — engineered as one integrated growth engine.",
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Duoplex Services",
  itemListElement: allServices.map((service, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: service.title,
    description: service.summary,
    url: `${SITE_URL}/services/${service.slug}`,
  })),
};

const accentGradients: Record<string, { from: string; to: string; text: string }> = {
  Design: { from: "#60a5fa", to: "#2563eb", text: "text-duoplex-blue" },
  "AI & Development": { from: "#34d399", to: "#059669", text: "text-duoplex-green" },
  "AI Search & Growth": { from: "#c4b5fd", to: "#7c3aed", text: "text-purple-500" },
  "Amazon Growth": { from: "#fdba74", to: "#ea580c", text: "text-orange-500" },
};

export default function ServicesIndexPage() {
  const cards = allServices.map((service) => {
    const accent = accentGradients[service.category] ?? accentGradients.Design;
    return {
      title: service.title,
      description: service.tagline,
      href: `/services/${service.slug}`,
      iconName: service.slug,
      accentText: accent.text,
      gradientFrom: accent.from,
      gradientTo: accent.to,
    };
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(servicesJsonLd) }}
      />
      <Navbar />
      <main className="pt-20">
        <ServicePageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
          title="Services built for the AI-first growth era"
          description="AI voice agents, workflow automation, AI search visibility, design, and Amazon growth — fully integrated, so every lead has a clear path to revenue."
          iconName="design"
          ctaLabel="Get Started"
          ctaHref="/start-project"
          secondaryLabel="View work"
          secondaryHref="/#work"
        />

        <ServiceCardsGrid
          eyebrow="What we offer"
          title="See all our services"
          items={cards}
        />

        <ServiceShowcase />

        <ServiceLiquidGlassSection />

        <ServiceProcess />

        <ServiceCTA />

        <ServiceVideoCarouselSection />
      </main>
      <Footer />
    </>
  );
}
