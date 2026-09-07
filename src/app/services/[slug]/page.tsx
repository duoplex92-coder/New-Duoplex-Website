import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { ServiceCardsGrid } from "@/components/services/ServiceCardsGrid";
import { ServiceShowcase } from "@/components/services/ServiceShowcase";
import { ServiceProcess } from "@/components/services/ServiceProcess";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceLiquidGlassSection } from "@/components/services/ServiceLiquidGlassSection";
import { ServiceVideoCarouselSection } from "@/components/services/ServiceVideoCarouselSection";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  allServices,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import { SITE_URL, SITE_NAME, CONTENT_UPDATED, jsonLdString } from "@/lib/site";

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service not found — Duoplex.pro" };
  }
  const url = `/services/${service.slug}`;
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${service.title} — ${SITE_NAME}`,
      description: service.summary,
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} — ${SITE_NAME}`,
      description: service.summary,
    },
  };
}

function parseOutcomeValue(raw: string): {
  numeric: number | null;
  prefix: string;
  suffix: string;
  decimals: number;
} {
  const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return { numeric: null, prefix: "", suffix: raw, decimals: 0 };
  }
  const num = match[2];
  return {
    numeric: Number(num),
    prefix: match[1] ?? "",
    suffix: match[3] ?? "",
    decimals: num.includes(".") ? num.split(".")[1].length : 0,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(slug);
  const { accent } = service;

  const categoryGradients: Record<string, { from: string; to: string }> = {
    development: { from: "#34d399", to: "#059669" },
    "marketing-growth": { from: "#c4b5fd", to: "#7c3aed" },
    "amazon-growth": { from: "#fdba74", to: "#ea580c" },
  };
  const { from: gradientFrom, to: gradientTo } = categoryGradients[
    service.categorySlug
  ] ?? { from: "#60a5fa", to: "#2563eb" };

  const capabilityCards = service.capabilities.map((cap) => ({
    title: cap.title,
    description: cap.description,
    href: `/start-project?service=${service.slug}`,
    iconName: service.slug,
    accentText: accent.text,
    gradientFrom,
    gradientTo,
  }));

  const processIcons = ["compass", "clipboard", "rocket"] as const;
  const processSteps = service.process.map((step, i) => ({
    iconName: processIcons[i] ?? service.slug,
    title: step.title,
    description: step.description,
  }));

  const pageUrl = `${SITE_URL}/services/${service.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}/#webpage`,
        url: pageUrl,
        name: `${service.title} — ${SITE_NAME}`,
        description: service.summary,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        dateModified: CONTENT_UPDATED,
        inLanguage: "en",
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}/#service`,
        name: service.title,
        description: service.overview
          ? service.overview.body.join(" ")
          : service.summary,
        serviceType: service.title,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ["United States", "Worldwide"],
        url: pageUrl,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title} capabilities`,
          itemListElement: service.capabilities.map((cap) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: cap.title,
              description: cap.description,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
        ],
      },
      ...(service.faqs && service.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}/#faq`,
              mainEntity: service.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Navbar />
      <main className="pt-20">
        <ServicePageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
          title={service.title}
          description={service.summary}
          iconName={service.slug}
          accentText={accent.text}
          ctaLabel="Get Started"
          ctaHref={`/start-project?service=${service.slug}`}
          secondaryLabel="All services"
          secondaryHref="/services"
        />

        {/* Outcomes strip */}
        <section className="border-y border-charcoal-border bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px bg-charcoal-border sm:grid-cols-3">
            {service.outcomes.map((outcome) => {
              const parsed = parseOutcomeValue(outcome.value);
              return (
                <div
                  key={outcome.label}
                  className="bg-white px-6 py-10 text-center"
                >
                  <p className={`text-3xl font-bold tracking-tight ${accent.text}`}>
                    {parsed.numeric !== null ? (
                      <>
                        {parsed.prefix}
                        <NumberTicker
                          value={parsed.numeric}
                          decimalPlaces={parsed.decimals}
                          className={accent.text}
                        />
                        {parsed.suffix}
                      </>
                    ) : (
                      outcome.value
                    )}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{outcome.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        {service.overview && (
          <section className="bg-[#f7f8fc] py-16 lg:py-20">
            <div className="mx-auto max-w-3xl px-6 lg:px-8">
              <BlurFade delay={0.05} inView>
                <p
                  className={`text-xs font-medium uppercase tracking-widest ${accent.text}`}
                >
                  Overview
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {service.overview.heading}
                </h2>
                <div className="mt-8 space-y-5">
                  {service.overview.body.map((paragraph, i) => (
                    <p key={i} className="text-lg leading-relaxed text-gray-600">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </BlurFade>
            </div>
          </section>
        )}

        <ServiceLiquidGlassSection accentText={accent.text} />

        <ServiceCardsGrid
          eyebrow="Capabilities"
          title="What's included"
          items={capabilityCards}
        />

        {/* Deliverables */}
        <section className="border-y border-charcoal-border bg-[#f7f8fc] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <BlurFade delay={0.05} inView>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p
                    className={`text-xs font-medium uppercase tracking-widest ${accent.text}`}
                  >
                    Deliverables
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    What you walk away with
                  </h2>
                  <p className="mt-3 max-w-xl text-base text-gray-600">
                    Every engagement ships with concrete, usable assets — not
                    just advice.
                  </p>
                </div>
                <p className="shrink-0 text-sm font-medium text-gray-500">
                  {service.deliverables.length} deliverables included
                </p>
              </div>
            </BlurFade>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {service.deliverables.map((item, i) => (
                <BlurFade key={item} delay={0.08 + i * 0.05} inView className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-charcoal-border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/10">
                    <div
                      className="absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(90deg, ${gradientFrom}, ${gradientTo})`,
                      }}
                    />
                    <div className="flex items-start justify-between">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accent.soft} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                      >
                        <Check className={`h-4.5 w-4.5 ${accent.text}`} strokeWidth={2.5} />
                      </span>
                      <span
                        aria-hidden
                        className="text-3xl font-bold tracking-tight text-slate-900/[0.07] transition-colors duration-300 group-hover:text-slate-900/[0.14]"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-semibold leading-snug text-slate-900">
                      {item}
                    </p>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        <ServiceVideoCarouselSection accentText={accent.text} />

        <ServiceProcess
          title="Proven process for this service"
          steps={processSteps}
          accentText={accent.text}
          accentSoft={accent.soft}
          gradientFrom={gradientFrom}
          gradientTo={gradientTo}
        />

        <ServiceShowcase
          title={`Results from ${service.category.toLowerCase()}`}
          description={service.tagline}
        />

        {service.faqs && service.faqs.length > 0 && (
          <section className="bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-3xl px-6 lg:px-8">
              <BlurFade delay={0.05} inView>
                <p
                  className={`text-xs font-medium uppercase tracking-widest ${accent.text}`}
                >
                  FAQ
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Common questions
                </h2>
              </BlurFade>
              <div className="mt-10 overflow-hidden rounded-2xl border border-charcoal-border bg-white shadow-sm">
                {service.faqs.map((faq, i) => (
                  <div
                    key={faq.q}
                    className={`p-6 ${i > 0 ? "border-t border-charcoal-border" : ""}`}
                  >
                    <h3 className="text-base font-semibold text-slate-900">
                      {faq.q}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <ServiceCardsGrid
            eyebrow={`More in ${service.category}`}
            title="Related services"
            items={related.map((item) => ({
              title: item.title,
              description: item.tagline,
              href: `/services/${item.slug}`,
              iconName: item.slug,
              accentText: accent.text,
              gradientFrom,
              gradientTo,
            }))}
          />
        )}

        <ServiceCTA
          title={`Ready to start with ${service.title}?`}
          description="Share your goals — we'll outline scope, timeline, and the clearest path to results."
          ctaHref={`/start-project?service=${service.slug}`}
        />
      </main>
      <Footer />
    </>
  );
}
