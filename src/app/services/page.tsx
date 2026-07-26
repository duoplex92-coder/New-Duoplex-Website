import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { ServiceCardsGrid } from "@/components/services/ServiceCardsGrid";
import { ServiceShowcase } from "@/components/services/ServiceShowcase";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { allServices } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — Duoplex.pro",
  description:
    "Design, development, performance marketing, and Amazon growth services — engineered as one integrated growth engine. Explore every capability Duoplex offers.",
};

const accentGradients: Record<string, { from: string; to: string; text: string }> = {
  Design: { from: "#60a5fa", to: "#2563eb", text: "text-duoplex-blue" },
  Development: { from: "#34d399", to: "#059669", text: "text-duoplex-green" },
  "Marketing & Growth": { from: "#c4b5fd", to: "#7c3aed", text: "text-purple-500" },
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
      <Navbar />
      <main className="pt-20">
        <ServicePageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
          title="Services built for modern growth teams"
          description="Design, engineering, paid acquisition, and Amazon growth — fully integrated, so every click you pay for has a clear path to revenue."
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

        <ServiceProcess />

        <ServiceCTA />
      </main>
      <Footer />
    </>
  );
}
